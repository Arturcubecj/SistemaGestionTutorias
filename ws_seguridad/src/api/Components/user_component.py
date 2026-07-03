from ...utils.general.logs import HandleLogs
from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.response import internal_response
from datetime import datetime

class UserComponent:
    @staticmethod
    def getAllUsers():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT usr_id, usr_login, usr_name, usr_mail, usr_created_by, TO_CHAR(usr_created_date, 'YYYY-MM-DD HH24:MI:SS') usr_created_date
                  FROM dawa.tb_user
                  WHERE usr_state = true
                  ORDER BY usr_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de users: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de users: " + str(err))
            message = "Error al obtener la lista de users: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getUserById(p_usr_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT usr_id, usr_login, usr_name, usr_mail, usr_created_by, TO_CHAR(usr_created_date, 'YYYY-MM-DD HH24:MI:SS') usr_created_date
                  FROM dawa.tb_user
                  WHERE usr_id = %s
                    AND usr_state = true;
                  """
            #Construimos los parametros
            record = (p_usr_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener user por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener user: " + str(err))
            message = "Error al obtener user: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createUser(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_user (usr_login, usr_name, usr_mail, usr_password, usr_created_by)
                  VALUES (%s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['usr_login'], p_data['usr_name'], p_data['usr_mail'], p_data['usr_password'], p_data['usr_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear user: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear user: " + str(err))
            message = "Error al crear user: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateUser(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_user
                  SET usr_login = %s, usr_name = %s, usr_mail = %s, usr_password = %s, usr_modified_by = %s, usr_modified_date = %s
                  WHERE usr_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['usr_login'], p_data['usr_name'], p_data['usr_mail'], p_data['usr_password'], p_data['usr_modified_by'], datetime.now(), p_data['usr_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar user: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar user: " + str(err))
            message = "Error al actualizar user: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteUser(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_user
                  SET usr_state = false,
                      usr_deleted_by = %s,
                      usr_deleted_date = %s
                  WHERE usr_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['usr_deleted_by'], datetime.now(), p_data['usr_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar user: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar user: " + str(err))
            message = "Error al eliminar user: " + str(err)

        return internal_response(result, data, message)
