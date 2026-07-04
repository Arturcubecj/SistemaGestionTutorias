from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.response import internal_response
from datetime import datetime

class ParaleloComponent:
    @staticmethod
    def getAllParalelos():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT par_id, par_asignatura_id, asi_name, par_periodo_id, prd_name, par_docente_id,
                         doc_nombres, doc_apellidos, par_name,
                         par_created_by, TO_CHAR(par_created_date, 'YYYY-MM-DD HH24:MI:SS') par_created_date
                  FROM dawa.tb_paralelo
                       INNER JOIN dawa.tb_asignatura ON par_asignatura_id = asi_id
                       INNER JOIN dawa.tb_periodo ON par_periodo_id = prd_id
                       INNER JOIN dawa.tb_docente ON par_docente_id = doc_id
                  WHERE par_state = true
                  ORDER BY asi_name, par_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de paralelos: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de paralelos: " + str(err))
            message = "Error al obtener la lista de paralelos: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getParaleloById(p_par_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT par_id, par_asignatura_id, asi_name, par_periodo_id, prd_name, par_docente_id,
                         doc_nombres, doc_apellidos, par_name,
                         par_created_by, TO_CHAR(par_created_date, 'YYYY-MM-DD HH24:MI:SS') par_created_date
                  FROM dawa.tb_paralelo
                       INNER JOIN dawa.tb_asignatura ON par_asignatura_id = asi_id
                       INNER JOIN dawa.tb_periodo ON par_periodo_id = prd_id
                       INNER JOIN dawa.tb_docente ON par_docente_id = doc_id
                  WHERE par_id = %s
                    AND par_state = true;
                  """
            #Construimos los parametros
            record = (p_par_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener paralelo por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener paralelo: " + str(err))
            message = "Error al obtener paralelo: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createParalelo(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_paralelo (par_asignatura_id, par_periodo_id, par_docente_id, par_name, par_created_by)
                  VALUES (%s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['par_asignatura_id'], p_data['par_periodo_id'], p_data['par_docente_id'], p_data['par_name'], p_data['par_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear paralelo: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear paralelo: " + str(err))
            message = "Error al crear paralelo: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateParalelo(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_paralelo
                  SET par_asignatura_id = %s, par_periodo_id = %s, par_docente_id = %s, par_name = %s, par_modified_by = %s, par_modified_date = %s
                  WHERE par_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['par_asignatura_id'], p_data['par_periodo_id'], p_data['par_docente_id'], p_data['par_name'], p_data['par_modified_by'], datetime.now(), p_data['par_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar paralelo: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar paralelo: " + str(err))
            message = "Error al actualizar paralelo: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteParalelo(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_paralelo
                  SET par_state = false,
                      par_deleted_by = %s,
                      par_deleted_date = %s
                  WHERE par_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['par_deleted_by'], datetime.now(), p_data['par_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar paralelo: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar paralelo: " + str(err))
            message = "Error al eliminar paralelo: " + str(err)

        return internal_response(result, data, message)
