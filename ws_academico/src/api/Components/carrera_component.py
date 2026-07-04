from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.response import internal_response
from datetime import datetime

class CarreraComponent:
    @staticmethod
    def getAllCarreras():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT car_id, car_facultad_id, fac_name, car_name, car_description,
                         car_created_by, TO_CHAR(car_created_date, 'YYYY-MM-DD HH24:MI:SS') car_created_date
                  FROM dawa.tb_carrera INNER JOIN dawa.tb_facultad ON car_facultad_id = fac_id
                  WHERE car_state = true
                  ORDER BY car_name;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de carreras: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de carreras: " + str(err))
            message = "Error al obtener la lista de carreras: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getCarreraById(p_car_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT car_id, car_facultad_id, fac_name, car_name, car_description,
                         car_created_by, TO_CHAR(car_created_date, 'YYYY-MM-DD HH24:MI:SS') car_created_date
                  FROM dawa.tb_carrera INNER JOIN dawa.tb_facultad ON car_facultad_id = fac_id
                  WHERE car_id = %s
                    AND car_state = true;
                  """
            #Construimos los parametros
            record = (p_car_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener carrera por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener carrera: " + str(err))
            message = "Error al obtener carrera: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createCarrera(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_carrera (car_facultad_id, car_name, car_description, car_created_by)
                  VALUES (%s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['car_facultad_id'], p_data['car_name'], p_data['car_description'], p_data['car_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear carrera: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear carrera: " + str(err))
            message = "Error al crear carrera: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateCarrera(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_carrera
                  SET car_facultad_id = %s, car_name = %s, car_description = %s, car_modified_by = %s, car_modified_date = %s
                  WHERE car_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['car_facultad_id'], p_data['car_name'], p_data['car_description'], p_data['car_modified_by'], datetime.now(), p_data['car_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar carrera: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar carrera: " + str(err))
            message = "Error al actualizar carrera: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteCarrera(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_carrera
                  SET car_state = false,
                      car_deleted_by = %s,
                      car_deleted_date = %s
                  WHERE car_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['car_deleted_by'], datetime.now(), p_data['car_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar carrera: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar carrera: " + str(err))
            message = "Error al eliminar carrera: " + str(err)

        return internal_response(result, data, message)
