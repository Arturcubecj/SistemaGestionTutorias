from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class SeguimientoComponent:

    # TUT-R08: Seguimiento de casos académicos
    @staticmethod
    def crearSeguimiento(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                INSERT INTO dawa.tb_seguimiento (seg_estudiante_id, seg_tutoria_id, seg_motivo,
                                                 seg_acciones, seg_estado, seg_created_by)
                VALUES (%s, %s, %s, %s, %s, %s);
            """
            record = (p_data['seg_estudiante_id'], p_data.get('seg_tutoria_id'),
                      p_data['seg_motivo'], p_data.get('seg_acciones'),
                      p_data.get('seg_estado', 'ABIERTO'), p_data['seg_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear el seguimiento: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear el seguimiento: " + str(err))
            message = "Error al crear el seguimiento: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getSeguimientos(p_estudiante_id=None):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT seg_id, seg_estudiante_id, est_nombres || ' ' || est_apellidos AS estudiante,
                       seg_tutoria_id, seg_motivo, seg_acciones, seg_estado,
                       TO_CHAR(seg_created_date, 'YYYY-MM-DD HH24:MI') seg_created_date
                FROM dawa.tb_seguimiento
                INNER JOIN dawa.tb_estudiante ON seg_estudiante_id = est_id
                WHERE seg_state = true
            """
            record = []
            if p_estudiante_id:
                sql += " AND seg_estudiante_id = %s"
                record.append(p_estudiante_id)
            sql += " ORDER BY seg_created_date DESC;"

            result_query = DataBaseHandle.getRecords(sql, 0, tuple(record))

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener seguimientos: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener seguimientos: " + str(err))
            message = "Error al obtener seguimientos: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def actualizarSeguimiento(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                UPDATE dawa.tb_seguimiento
                SET seg_acciones = %s,
                    seg_estado = %s,
                    seg_modified_by = %s,
                    seg_modified_date = NOW()
                WHERE seg_id = %s;
            """
            record = (p_data['seg_acciones'], p_data['seg_estado'],
                      p_data['seg_modified_by'], p_data['seg_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar el seguimiento: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar el seguimiento: " + str(err))
            message = "Error al actualizar el seguimiento: " + str(err)

        return internal_response(result, data, message)
