from src.utils.general.logs import HandleLogs
from src.utils.database.connection_db import DataBaseHandle
from src.utils.general.response import internal_response
from datetime import datetime

class DocenteComponent:
    @staticmethod
    def getAllDocentes():

        result = False
        data = None
        message = None

        try:
            #Construir el SQL
            sql = """
                  SELECT doc_id,
                         doc_user_id,
                         doc_cedula,
                         doc_nombres,
                         doc_apellidos,
                         doc_correo,
                         doc_telefono,
                         doc_created_by,
                         TO_CHAR(doc_created_date, 'YYYY-MM-DD HH24:MI:SS') doc_created_date
                  FROM dawa.tb_docente
                  WHERE doc_state = true
                  ORDER BY doc_user_id;
            """

            result_query = DataBaseHandle.getRecords(sql, 0)
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de docentes: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de docentes: " + str(err))
            message = "Error al obtener la lista de docentes: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getDocenteById(p_doc_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT doc_id,
                         doc_user_id,
                         doc_cedula,
                         doc_nombres,
                         doc_apellidos,
                         doc_correo,
                         doc_telefono,
                         doc_created_by,
                         TO_CHAR(doc_created_date, 'YYYY-MM-DD HH24:MI:SS') doc_created_date
                  FROM dawa.tb_docente
                  WHERE doc_id = %s
                    AND doc_state = true;
                  """
            #Construimos los parametros
            record = (p_doc_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener docente por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener docente: " + str(err))
            message = "Error al obtener docente: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createDocente(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_docente (doc_user_id, doc_cedula, doc_nombres, doc_apellidos, doc_correo, doc_telefono, doc_created_by)
                  VALUES (%s, %s, %s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data.get('doc_user_id'), p_data['doc_cedula'], p_data['doc_nombres'], p_data['doc_apellidos'], p_data['doc_correo'], p_data.get('doc_telefono'), p_data['doc_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear docente: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear docente: " + str(err))
            message = "Error al crear docente: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateDocente(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_docente
                  SET doc_user_id = %s, doc_cedula = %s, doc_nombres = %s, doc_apellidos = %s, doc_correo = %s, doc_telefono = %s, doc_modified_by = %s, doc_modified_date = %s
                  WHERE doc_id = %s;
                  """
            # Construimos los parametros
            record = (p_data.get('doc_user_id'), p_data['doc_cedula'], p_data['doc_nombres'], p_data['doc_apellidos'], p_data['doc_correo'], p_data.get('doc_telefono'), p_data['doc_modified_by'], datetime.now(), p_data['doc_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar docente: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar docente: " + str(err))
            message = "Error al actualizar docente: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteDocente(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_docente
                  SET doc_state = false,
                      doc_deleted_by = %s,
                      doc_deleted_date = %s
                  WHERE doc_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['doc_deleted_by'], datetime.now(), p_data['doc_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar docente: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar docente: " + str(err))
            message = "Error al eliminar docente: " + str(err)

        return internal_response(result, data, message)
    


    @staticmethod
    def getDocentesByAsignatura(nombre_asignatura):

        result = False
        data = None
        message = None

        try:

            sql = """
                SELECT DISTINCT
                    d.doc_id,
                    CONCAT(d.doc_nombres, ' ', d.doc_apellidos) AS docente
                FROM dawa.tb_docente d
                INNER JOIN dawa.tb_paralelo p
                    ON p.par_docente_id = d.doc_id
                INNER JOIN dawa.tb_asignatura a
                    ON a.asi_id = p.par_asignatura_id
                WHERE LOWER(a.asi_name) LIKE LOWER(%s)
                AND d.doc_state = TRUE
                AND a.asi_state = TRUE
                ORDER BY docente;
            """

            record = ('%' + nombre_asignatura + '%',)

            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query["result"]:

                result = True

                data = result_query["data"]

                # Asegurar que siempre sea lista
                if isinstance(data, dict):
                    data = [data]

        except Exception as err:
            HandleLogs.write_error(str(err))
            message = str(err)

        return internal_response(result, data, message)