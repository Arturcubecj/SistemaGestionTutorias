from ...utils.general.logs import HandleLogs
from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.response import internal_response
from datetime import datetime

class PermisoComponent:
    @staticmethod
    def getAllPermisos():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT per_id,
                         per_name,
                         per_description,
                         per_modulo,
                         per_created_by,
                         TO_CHAR(per_created_date, 'YYYY-MM-DD HH24:MI:SS') per_created_date
                  FROM dawa.tb_permiso
                  WHERE per_state = true
                  ORDER BY per_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de permisos: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de permisos: " + str(err))
            message = "Error al obtener la lista de permisos: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getPermisoById(p_per_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT per_id,
                         per_name,
                         per_description,
                         per_modulo,
                         per_created_by,
                         TO_CHAR(per_created_date, 'YYYY-MM-DD HH24:MI:SS') per_created_date
                  FROM dawa.tb_permiso
                  WHERE per_id = %s
                    AND per_state = true;
                  """
            #Construimos los parametros
            record = (p_per_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener permiso por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener permiso: " + str(err))
            message = "Error al obtener permiso: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createPermiso(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_permiso (per_name, per_description, per_modulo, per_created_by)
                  VALUES (%s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['per_name'], p_data['per_description'], p_data['per_modulo'], p_data['per_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear permiso: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear permiso: " + str(err))
            message = "Error al crear permiso: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updatePermiso(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_permiso
                  SET per_name = %s, per_description = %s, per_modulo = %s, per_modified_by = %s, per_modified_date = %s
                  WHERE per_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['per_name'], p_data['per_description'], p_data['per_modulo'], p_data['per_modified_by'], datetime.now(), p_data['per_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar permiso: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar permiso: " + str(err))
            message = "Error al actualizar permiso: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deletePermiso(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_permiso
                  SET per_state = false,
                      per_deleted_by = %s,
                      per_deleted_date = %s
                  WHERE per_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['per_deleted_by'], datetime.now(), p_data['per_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar permiso: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar permiso: " + str(err))
            message = "Error al eliminar permiso: " + str(err)

        return internal_response(result, data, message)
