from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class NotificacionComponent:

    # TUT-R12: Notificaciones internas sobre cambios de estado
    @staticmethod
    def crearNotificacion(p_user_id, p_titulo, p_mensaje):
        result = False
        data = None
        message = None

        try:
            sql = """
                INSERT INTO dawa.tb_notificacion (not_user_id, not_titulo, not_mensaje)
                VALUES (%s, %s, %s);
            """
            record = (p_user_id, p_titulo, p_mensaje)
            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear la notificación: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear la notificación: " + str(err))
            message = "Error al crear la notificación: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getNotificacionesByUser(p_user_id):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT not_id, not_titulo, not_mensaje, not_leida,
                       TO_CHAR(not_fecha, 'YYYY-MM-DD HH24:MI') not_fecha
                FROM dawa.tb_notificacion
                WHERE not_user_id = %s
                AND not_state = true
                ORDER BY not_fecha DESC
                LIMIT 50;
            """
            record = (p_user_id,)
            result_query = DataBaseHandle.getRecords(sql, 0, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener notificaciones: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener notificaciones: " + str(err))
            message = "Error al obtener notificaciones: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def marcarLeida(p_not_id):
        result = False
        data = None
        message = None

        try:
            sql = """
                UPDATE dawa.tb_notificacion
                SET not_leida = true
                WHERE not_id = %s;
            """
            record = (p_not_id,)
            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al marcar la notificación: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al marcar la notificación: " + str(err))
            message = "Error al marcar la notificación: " + str(err)

        return internal_response(result, data, message)
