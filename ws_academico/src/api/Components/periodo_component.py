from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.response import internal_response
from datetime import datetime

class PeriodoComponent:
    @staticmethod
    def getAllPeriodos():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT prd_id, prd_name, TO_CHAR(prd_fecha_inicio, 'YYYY-MM-DD') prd_fecha_inicio,
                         TO_CHAR(prd_fecha_fin, 'YYYY-MM-DD') prd_fecha_fin, prd_activo,
                         prd_created_by, TO_CHAR(prd_created_date, 'YYYY-MM-DD HH24:MI:SS') prd_created_date
                  FROM dawa.tb_periodo
                  WHERE prd_state = true
                  ORDER BY prd_fecha_inicio DESC;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de periodos: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de periodos: " + str(err))
            message = "Error al obtener la lista de periodos: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getPeriodoById(p_prd_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT prd_id, prd_name, TO_CHAR(prd_fecha_inicio, 'YYYY-MM-DD') prd_fecha_inicio,
                         TO_CHAR(prd_fecha_fin, 'YYYY-MM-DD') prd_fecha_fin, prd_activo,
                         prd_created_by, TO_CHAR(prd_created_date, 'YYYY-MM-DD HH24:MI:SS') prd_created_date
                  FROM dawa.tb_periodo
                  WHERE prd_id = %s
                    AND prd_state = true;
                  """
            #Construimos los parametros
            record = (p_prd_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener periodo por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener periodo: " + str(err))
            message = "Error al obtener periodo: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createPeriodo(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_periodo (prd_name, prd_fecha_inicio, prd_fecha_fin, prd_activo, prd_created_by)
                  VALUES (%s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['prd_name'], p_data['prd_fecha_inicio'], p_data['prd_fecha_fin'], p_data['prd_activo'], p_data['prd_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear periodo: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear periodo: " + str(err))
            message = "Error al crear periodo: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updatePeriodo(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_periodo
                  SET prd_name = %s, prd_fecha_inicio = %s, prd_fecha_fin = %s, prd_activo = %s, prd_modified_by = %s, prd_modified_date = %s
                  WHERE prd_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['prd_name'], p_data['prd_fecha_inicio'], p_data['prd_fecha_fin'], p_data['prd_activo'], p_data['prd_modified_by'], datetime.now(), p_data['prd_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar periodo: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar periodo: " + str(err))
            message = "Error al actualizar periodo: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deletePeriodo(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_periodo
                  SET prd_state = false,
                      prd_deleted_by = %s,
                      prd_deleted_date = %s
                  WHERE prd_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['prd_deleted_by'], datetime.now(), p_data['prd_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar periodo: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar periodo: " + str(err))
            message = "Error al eliminar periodo: " + str(err)

        return internal_response(result, data, message)
