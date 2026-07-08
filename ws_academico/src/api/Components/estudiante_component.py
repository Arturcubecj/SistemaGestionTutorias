from src.utils.general.logs import HandleLogs
from src.utils.database.connection_db import DataBaseHandle
from src.utils.general.response import internal_response
from datetime import datetime

class EstudianteComponent:
    @staticmethod
    def getAllEstudiantes():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT est_id, est_user_id, est_cedula, est_nombres, est_apellidos, est_correo, est_telefono,
                         est_carrera_id, car_name, est_nivel,
                         est_created_by, TO_CHAR(est_created_date, 'YYYY-MM-DD HH24:MI:SS') est_created_date
                  FROM dawa.tb_estudiante INNER JOIN dawa.tb_carrera ON est_carrera_id = car_id
                  WHERE est_state = true
                  ORDER BY est_apellidos;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de estudiantes: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de estudiantes: " + str(err))
            message = "Error al obtener la lista de estudiantes: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getEstudianteById(p_est_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT est_id, est_user_id, est_cedula, est_nombres, est_apellidos, est_correo, est_telefono,
                         est_carrera_id, car_name, est_nivel,
                         est_created_by, TO_CHAR(est_created_date, 'YYYY-MM-DD HH24:MI:SS') est_created_date
                  FROM dawa.tb_estudiante INNER JOIN dawa.tb_carrera ON est_carrera_id = car_id
                  WHERE est_id = %s
                    AND est_state = true;
                  """
            #Construimos los parametros
            record = (p_est_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener estudiante por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener estudiante: " + str(err))
            message = "Error al obtener estudiante: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createEstudiante(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_estudiante (est_user_id, est_cedula, est_nombres, est_apellidos, est_correo, est_telefono, est_carrera_id, est_nivel, est_created_by)
                  VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (
    None,  # est_user_id SIEMPRE NULL al crear
    p_data['est_cedula'],
    p_data['est_nombres'],
    p_data['est_apellidos'],
    p_data['est_correo'],
    p_data.get('est_telefono'),
    p_data['est_carrera_id'],
    p_data.get('est_nivel'),
    p_data['est_created_by']
)

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear estudiante: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear estudiante: " + str(err))
            message = "Error al crear estudiante: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def linkEstudianteUsuario(est_id, usr_id, modified_by):
        sql = """
            UPDATE dawa.tb_estudiante
            SET est_user_id = %s,
                est_modified_by = %s,
                est_modified_date = %s
            WHERE est_id = %s;
        """

        record = (usr_id, modified_by, datetime.now(), est_id)
        return DataBaseHandle.ExecuteNonQuery(sql, record)
    @staticmethod
    def updateEstudiante(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_estudiante
                  SET est_user_id = %s, est_cedula = %s, est_nombres = %s, est_apellidos = %s, est_correo = %s, est_telefono = %s, est_carrera_id = %s, est_nivel = %s, est_modified_by = %s, est_modified_date = %s
                  WHERE est_id = %s;
                  """
            # Construimos los parametros
            record = (p_data.get('est_user_id'), p_data['est_cedula'], p_data['est_nombres'], p_data['est_apellidos'], p_data['est_correo'], p_data.get('est_telefono'), p_data['est_carrera_id'], p_data.get('est_nivel'), p_data['est_modified_by'], datetime.now(), p_data['est_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar estudiante: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar estudiante: " + str(err))
            message = "Error al actualizar estudiante: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteEstudiante(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_estudiante
                  SET est_state = false,
                      est_deleted_by = %s,
                      est_deleted_date = %s
                  WHERE est_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['est_deleted_by'], datetime.now(), p_data['est_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar estudiante: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar estudiante: " + str(err))
            message = "Error al eliminar estudiante: " + str(err)

        return internal_response(result, data, message)

    