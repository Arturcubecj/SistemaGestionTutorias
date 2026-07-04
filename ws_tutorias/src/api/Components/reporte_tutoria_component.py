from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class ReporteTutoriaComponent:

    # TUT-R09: Reporte de tutorías por docente
    @staticmethod
    def getTutoriasPorDocente():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT doc_id, doc_nombres || ' ' || doc_apellidos AS docente,
                       count(tut_id) AS total,
                       count(tut_id) FILTER (WHERE tut_estado = 'ATENDIDA') AS atendidas,
                       count(tut_id) FILTER (WHERE tut_estado = 'CONFIRMADA') AS confirmadas,
                       count(tut_id) FILTER (WHERE tut_estado = 'CANCELADA') AS canceladas,
                       count(tut_id) FILTER (WHERE tut_estado = 'NO_ASISTIDA') AS no_asistidas
                FROM dawa.tb_docente
                LEFT JOIN dawa.tb_tutoria ON tut_docente_id = doc_id AND tut_state = true
                WHERE doc_state = true
                GROUP BY doc_id, docente
                ORDER BY total DESC;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error en reporte por docente: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error en reporte por docente: " + str(err))
            message = "Error en reporte por docente: " + str(err)

        return internal_response(result, data, message)

    # TUT-R10: Reporte de estudiantes atendidos
    @staticmethod
    def getEstudiantesAtendidos():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT est_id, est_nombres || ' ' || est_apellidos AS estudiante,
                       car_name AS carrera,
                       count(tut_id) AS tutorias_atendidas
                FROM dawa.tb_estudiante
                INNER JOIN dawa.tb_carrera ON est_carrera_id = car_id
                INNER JOIN dawa.tb_tutoria ON tut_estudiante_id = est_id
                WHERE tut_estado = 'ATENDIDA'
                AND tut_state = true
                GROUP BY est_id, estudiante, car_name
                ORDER BY tutorias_atendidas DESC;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error en reporte de estudiantes atendidos: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error en reporte de estudiantes atendidos: " + str(err))
            message = "Error en reporte de estudiantes atendidos: " + str(err)

        return internal_response(result, data, message)

    # TUT-R11: Reporte de temas académicos recurrentes
    @staticmethod
    def getTemasRecurrentes():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT asi_name AS asignatura, tut_tema, count(*) AS total
                FROM dawa.tb_tutoria
                INNER JOIN dawa.tb_asignatura ON tut_asignatura_id = asi_id
                WHERE tut_state = true
                GROUP BY asi_name, tut_tema
                ORDER BY total DESC
                LIMIT 30;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error en reporte de temas recurrentes: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error en reporte de temas recurrentes: " + str(err))
            message = "Error en reporte de temas recurrentes: " + str(err)

        return internal_response(result, data, message)
