from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class UserRolComponent:

    # SEG-R03: Asignación de roles a usuarios
    @staticmethod
    def getAllUserRol():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT uro_id, uro_user_id, usr_login, uro_rol_id, rol_name
                FROM dawa.tb_user_rol
                INNER JOIN dawa.tb_user ON uro_user_id = usr_id
                INNER JOIN dawa.tb_rol ON uro_rol_id = rol_id
                WHERE uro_state = true;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener roles de usuarios: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener roles de usuarios: " + str(err))
            message = "Error al obtener roles de usuarios: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getRolesByUser(p_user_id):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT uro_id, uro_user_id, usr_login, uro_rol_id, rol_name
                FROM dawa.tb_user_rol
                INNER JOIN dawa.tb_user ON uro_user_id = usr_id
                INNER JOIN dawa.tb_rol ON uro_rol_id = rol_id
                WHERE uro_user_id = %s
                AND uro_state = true;
            """
            record = (p_user_id,)
            result_query = DataBaseHandle.getRecords(sql, 0, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener roles del usuario: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener roles del usuario: " + str(err))
            message = "Error al obtener roles del usuario: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def asignarRol(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                INSERT INTO dawa.tb_user_rol (uro_user_id, uro_rol_id, uro_created_by)
                VALUES (%s, %s, %s);
            """
            record = (p_data['uro_user_id'], p_data['uro_rol_id'], p_data['uro_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al asignar el rol: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al asignar el rol: " + str(err))
            message = "Error al asignar el rol: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def quitarRol(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                UPDATE dawa.tb_user_rol
                SET uro_state = false,
                    uro_deleted_by = %s,
                    uro_deleted_date = NOW()
                WHERE uro_id = %s;
            """
            record = (p_data['uro_deleted_by'], p_data['uro_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al quitar el rol: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al quitar el rol: " + str(err))
            message = "Error al quitar el rol: " + str(err)

        return internal_response(result, data, message)
