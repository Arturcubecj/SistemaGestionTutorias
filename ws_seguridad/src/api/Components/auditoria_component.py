from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class AuditoriaComponent:

    # SEG-R08: Auditoria de accesos al sistema
    @staticmethod
    def registrarAcceso(p_user, p_accion, p_exitoso, p_detalle):
        result = False
        data = None
        message = None

        try:
            sql = """
                INSERT INTO dawa.tb_auditoria_acceso (aud_usuario, aud_accion, aud_exitoso, aud_detalle)
                VALUES (%s, %s, %s, %s);
            """
            record = (p_user, p_accion, p_exitoso, p_detalle)

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al registrar auditoría: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al registrar auditoría: " + str(err))
            message = "Error al registrar auditoría: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getAuditoria():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT aud_id, aud_usuario, aud_accion, aud_exitoso, aud_detalle,
                       TO_CHAR(aud_fecha, 'YYYY-MM-DD HH24:MI:SS') aud_fecha
                FROM dawa.tb_auditoria_acceso
                ORDER BY aud_fecha DESC
                LIMIT 200;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener auditoría: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener auditoría: " + str(err))
            message = "Error al obtener auditoría: " + str(err)

        return internal_response(result, data, message)
