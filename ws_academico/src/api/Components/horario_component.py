from src.utils.general.logs import HandleLogs
from src.utils.database.connection_db import DataBaseHandle
from src.utils.general.response import internal_response
from datetime import datetime

class HorarioComponent:
    @staticmethod
    def getAllHorarios(p_filtros=None):

        result = False
        data = None
        message = None

        try:
            # Filtros opcionales: docente, asignatura (materia), y solo disponibles
            p_filtros = p_filtros or {}
            sql = """
                  SELECT hor_id, hor_docente_id, doc_nombres, doc_apellidos,
                         (doc_nombres || ' ' || doc_apellidos) AS docente,
                         hor_periodo_id, hor_dia_semana,
                         hor_asignatura_id, asi_name, asi_codigo,
                         TO_CHAR(hor_fecha, 'YYYY-MM-DD') hor_fecha, hor_ocupado,
                         TO_CHAR(hor_hora_inicio, 'HH24:MI') hor_hora_inicio, TO_CHAR(hor_hora_fin, 'HH24:MI') hor_hora_fin,
                         hor_modalidad, hor_created_by, TO_CHAR(hor_created_date, 'YYYY-MM-DD HH24:MI:SS') hor_created_date
                  FROM dawa.tb_horario
                       INNER JOIN dawa.tb_docente ON hor_docente_id = doc_id
                       LEFT JOIN dawa.tb_asignatura ON hor_asignatura_id = asi_id
                  WHERE hor_state = true
            """
            record = []
            if p_filtros.get('hor_docente_id'):
                sql += " AND hor_docente_id = %s"
                record.append(p_filtros['hor_docente_id'])
            if p_filtros.get('hor_asignatura_id'):
                sql += " AND hor_asignatura_id = %s"
                record.append(p_filtros['hor_asignatura_id'])
            if p_filtros.get('disponibles'):
                # Solo horarios de tutoria libres y a futuro
                sql += " AND hor_ocupado = false AND hor_fecha IS NOT NULL AND hor_fecha >= CURRENT_DATE"
            sql += " ORDER BY hor_fecha NULLS LAST, hor_dia_semana, hor_hora_inicio;"

            result_query = DataBaseHandle.getRecords(sql, 0, tuple(record))
            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la lista de horarios: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la lista de horarios: " + str(err))
            message = "Error al obtener la lista de horarios: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getHorarioById(p_hor_id):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  SELECT hor_id, hor_docente_id, doc_nombres, doc_apellidos, hor_periodo_id, hor_dia_semana,
                         TO_CHAR(hor_hora_inicio, 'HH24:MI') hor_hora_inicio, TO_CHAR(hor_hora_fin, 'HH24:MI') hor_hora_fin,
                         hor_modalidad, hor_created_by, TO_CHAR(hor_created_date, 'YYYY-MM-DD HH24:MI:SS') hor_created_date
                  FROM dawa.tb_horario INNER JOIN dawa.tb_docente ON hor_docente_id = doc_id
                  WHERE hor_id = %s
                    AND hor_state = true;
                  """
            #Construimos los parametros
            record = (p_hor_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener horario por ID: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener horario: " + str(err))
            message = "Error al obtener horario: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def createHorario(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  INSERT INTO dawa.tb_horario (hor_docente_id, hor_periodo_id, hor_dia_semana, hor_asignatura_id, hor_fecha, hor_hora_inicio, hor_hora_fin, hor_modalidad, hor_created_by)
                  VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s);
                  """
            #Construimos los parametros
            record = (p_data['hor_docente_id'], p_data.get('hor_periodo_id'), p_data.get('hor_dia_semana'), p_data.get('hor_asignatura_id'), p_data.get('hor_fecha'), p_data['hor_hora_inicio'], p_data['hor_hora_fin'], p_data.get('hor_modalidad', 'PRESENCIAL'), p_data['hor_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al crear horario: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al crear horario: " + str(err))
            message = "Error al crear horario: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def updateHorario(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL
            sql = """
                  UPDATE dawa.tb_horario
                  SET hor_docente_id = %s, hor_periodo_id = %s, hor_dia_semana = %s, hor_hora_inicio = %s, hor_hora_fin = %s, hor_modalidad = %s, hor_modified_by = %s, hor_modified_date = %s
                  WHERE hor_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['hor_docente_id'], p_data['hor_periodo_id'], p_data['hor_dia_semana'], p_data['hor_hora_inicio'], p_data['hor_hora_fin'], p_data['hor_modalidad'], p_data['hor_modified_by'], datetime.now(), p_data['hor_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al actualizar horario: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al actualizar horario: " + str(err))
            message = "Error al actualizar horario: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def deleteHorario(p_data):

        result = False
        data = None
        message = None

        try:
            # Construir el SQL (eliminado lógico)
            sql = """
                  UPDATE dawa.tb_horario
                  SET hor_state = false,
                      hor_deleted_by = %s,
                      hor_deleted_date = %s
                  WHERE hor_id = %s;
                  """
            # Construimos los parametros
            record = (p_data['hor_deleted_by'], datetime.now(), p_data['hor_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al eliminar horario: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al eliminar horario: " + str(err))
            message = "Error al eliminar horario: " + str(err)

        return internal_response(result, data, message)




    @staticmethod
    def getHorariosByDocente(nombre_docente):

        result = False
        data = None
        message = None

        try:

            sql = """
                SELECT
                    d.doc_nombres || ' ' || d.doc_apellidos AS docente,
                    a.asi_name AS asignatura,
                    h.hor_dia_semana,
                    h.hor_hora_inicio,
                    h.hor_hora_fin,
                    h.hor_modalidad

                FROM dawa.tb_horario h

                INNER JOIN dawa.tb_docente d
                    ON h.hor_docente_id = d.doc_id

                INNER JOIN dawa.tb_asignatura a
                    ON h.hor_asignatura_id = a.asi_id

                WHERE LOWER(
                    d.doc_nombres || ' ' || d.doc_apellidos
                )
                LIKE LOWER(%s)

                AND h.hor_state = TRUE
                AND d.doc_state = TRUE
                AND a.asi_state = TRUE

                ORDER BY 
                    h.hor_dia_semana,
                    h.hor_hora_inicio;
            """


            record = (
                "%" + nombre_docente + "%",
            )


            result_query = DataBaseHandle.getRecords(
                sql,
                1,
                record
            )


            if result_query["result"]:

                result = True
                data = result_query["data"]

            else:

                message = result_query["message"]


        except Exception as err:

            HandleLogs.write_error(
                "Error al consultar horario docente: "
                + str(err)
            )

            message = str(err)


        return internal_response(
            result,
            data,
            message
        )