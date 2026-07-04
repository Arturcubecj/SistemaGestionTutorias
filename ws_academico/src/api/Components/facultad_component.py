from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.response import internal_response
from datetime import datetime

class FacultadComponent:
    @staticmethod
    def getAllFacultades():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT fac_id,
                         fac_name,
                         fac_description,
                         fac_created_by,
                         TO_CHAR(fac_created_date, 'YYYY-MM-DD HH24:MI:SS') fac_created_date
                  FROM dawa.tb_facultad
                  WHERE fac_state = true
                  ORDER BY fac_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de facultades: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de facultades: " + str(err))
            message = "Error al obtener la lista de facultades: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getFacultadById(p_fac_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT fac_id,
                         fac_name,
                         fac_description,
                         fac_created_by,
                         TO_CHAR(fac_created_date, 'YYYY-MM-DD HH24:MI:SS') fac_created_date
                  FROM dawa.tb_facultad
                  WHERE fac_id = %s
                    AND fac_state = true;
                  """
            #Construimos los parametros
            record = (p_fac_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener facultad por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener facultad: " + str(err))
            message = "Error al obtener facultad: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createFacultad(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_facultad (fac_name, fac_description, fac_created_by)
                  VALUES (%s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['fac_name'], p_data['fac_description'], p_data['fac_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear facultad: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear facultad: " + str(err))
            message = "Error al crear facultad: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateFacultad(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_facultad
                  SET fac_name = %s, fac_description = %s, fac_modified_by = %s, fac_modified_date = %s
                  WHERE fac_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['fac_name'], p_data['fac_description'], p_data['fac_modified_by'], datetime.now(), p_data['fac_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar facultad: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar facultad: " + str(err))
            message = "Error al actualizar facultad: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteFacultad(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_facultad
                  SET fac_state = false,
                      fac_deleted_by = %s,
                      fac_deleted_date = %s
                  WHERE fac_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['fac_deleted_by'], datetime.now(), p_data['fac_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar facultad: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar facultad: " + str(err))
            message = "Error al eliminar facultad: " + str(err)

        return internal_response(result, data, message)
