from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.response import internal_response
from datetime import datetime

class AsignaturaComponent:
    @staticmethod
    def getAllAsignaturas():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT asi_id, asi_carrera_id, car_name, asi_codigo, asi_name, asi_nivel,
                         asi_created_by, TO_CHAR(asi_created_date, 'YYYY-MM-DD HH24:MI:SS') asi_created_date
                  FROM dawa.tb_asignatura INNER JOIN dawa.tb_carrera ON asi_carrera_id = car_id
                  WHERE asi_state = true
                  ORDER BY asi_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de asignaturas: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de asignaturas: " + str(err))
            message = "Error al obtener la lista de asignaturas: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getAsignaturaById(p_asi_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT asi_id, asi_carrera_id, car_name, asi_codigo, asi_name, asi_nivel,
                         asi_created_by, TO_CHAR(asi_created_date, 'YYYY-MM-DD HH24:MI:SS') asi_created_date
                  FROM dawa.tb_asignatura INNER JOIN dawa.tb_carrera ON asi_carrera_id = car_id
                  WHERE asi_id = %s
                    AND asi_state = true;
                  """
            #Construimos los parametros
            record = (p_asi_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener asignatura por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener asignatura: " + str(err))
            message = "Error al obtener asignatura: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createAsignatura(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_asignatura (asi_carrera_id, asi_codigo, asi_name, asi_nivel, asi_created_by)
                  VALUES (%s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['asi_carrera_id'], p_data['asi_codigo'], p_data['asi_name'], p_data['asi_nivel'], p_data['asi_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear asignatura: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear asignatura: " + str(err))
            message = "Error al crear asignatura: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateAsignatura(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_asignatura
                  SET asi_carrera_id = %s, asi_codigo = %s, asi_name = %s, asi_nivel = %s, asi_modified_by = %s, asi_modified_date = %s
                  WHERE asi_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['asi_carrera_id'], p_data['asi_codigo'], p_data['asi_name'], p_data['asi_nivel'], p_data['asi_modified_by'], datetime.now(), p_data['asi_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar asignatura: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar asignatura: " + str(err))
            message = "Error al actualizar asignatura: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteAsignatura(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_asignatura
                  SET asi_state = false,
                      asi_deleted_by = %s,
                      asi_deleted_date = %s
                  WHERE asi_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['asi_deleted_by'], datetime.now(), p_data['asi_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar asignatura: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar asignatura: " + str(err))
            message = "Error al eliminar asignatura: " + str(err)

        return internal_response(result, data, message)
