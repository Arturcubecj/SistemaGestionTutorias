from ...utils.general.logs import HandleLogs
from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.response import internal_response
from datetime import datetime

class RolComponent:
    @staticmethod
    def getAllRoles():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT rol_id,
                         rol_name,
                         rol_description,
                         rol_created_by,
                         TO_CHAR(rol_created_date, 'YYYY-MM-DD HH24:MI:SS') rol_created_date
                  FROM dawa.tb_rol
                  WHERE rol_state = true
                  ORDER BY rol_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de roles: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de roles: " + str(err))
            message = "Error al obtener la lista de roles: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getRolById(p_rol_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT rol_id,
                         rol_name,
                         rol_description,
                         rol_created_by,
                         TO_CHAR(rol_created_date, 'YYYY-MM-DD HH24:MI:SS') rol_created_date
                  FROM dawa.tb_rol
                  WHERE rol_id = %s
                    AND rol_state = true;
                  """
            #Construimos los parametros
            record = (p_rol_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener rol por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener rol: " + str(err))
            message = "Error al obtener rol: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createRol(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_rol (rol_name, rol_description, rol_created_by)
                  VALUES (%s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['rol_name'], p_data['rol_description'], p_data['rol_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear rol: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear rol: " + str(err))
            message = "Error al crear rol: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateRol(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_rol
                  SET rol_name = %s, rol_description = %s, rol_modified_by = %s, rol_modified_date = %s
                  WHERE rol_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['rol_name'], p_data['rol_description'], p_data['rol_modified_by'], datetime.now(), p_data['rol_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar rol: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar rol: " + str(err))
            message = "Error al actualizar rol: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteRol(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_rol
                  SET rol_state = false,
                      rol_deleted_by = %s,
                      rol_deleted_date = %s
                  WHERE rol_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['rol_deleted_by'], datetime.now(), p_data['rol_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar rol: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar rol: " + str(err))
            message = "Error al eliminar rol: " + str(err)

        return internal_response(result, data, message)
