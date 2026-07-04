from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.general.response import internal_response

class ReporteComponent:

    # ADM-R10: Reporte de docentes, estudiantes y tutorías
    @staticmethod
    def getReporteDocentes():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT doc_id, doc_cedula, doc_nombres, doc_apellidos, doc_correo,
                       count(tut_id) AS total_tutorias
                FROM dawa.tb_docente
                LEFT JOIN dawa.tb_tutoria ON tut_docente_id = doc_id AND tut_state = true
                WHERE doc_state = true
                GROUP BY doc_id, doc_cedula, doc_nombres, doc_apellidos, doc_correo
                ORDER BY total_tutorias DESC;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener reporte de docentes: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener reporte de docentes: " + str(err))
            message = "Error al obtener reporte de docentes: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getReporteEstudiantes():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT est_id, est_cedula, est_nombres, est_apellidos, car_name,
                       count(tut_id) AS total_tutorias
                FROM dawa.tb_estudiante
                INNER JOIN dawa.tb_carrera ON est_carrera_id = car_id
                LEFT JOIN dawa.tb_tutoria ON tut_estudiante_id = est_id AND tut_state = true
                WHERE est_state = true
                GROUP BY est_id, est_cedula, est_nombres, est_apellidos, car_name
                ORDER BY total_tutorias DESC;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener reporte de estudiantes: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener reporte de estudiantes: " + str(err))
            message = "Error al obtener reporte de estudiantes: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getReporteTutorias():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT tut_id, est_nombres || ' ' || est_apellidos AS estudiante,
                       doc_nombres || ' ' || doc_apellidos AS docente,
                       asi_name AS asignatura, tut_tema, tut_estado,
                       TO_CHAR(tut_fecha, 'YYYY-MM-DD') tut_fecha,
                       TO_CHAR(tut_hora_inicio, 'HH24:MI') tut_hora_inicio
                FROM dawa.tb_tutoria
                INNER JOIN dawa.tb_estudiante ON tut_estudiante_id = est_id
                INNER JOIN dawa.tb_docente ON tut_docente_id = doc_id
                INNER JOIN dawa.tb_asignatura ON tut_asignatura_id = asi_id
                WHERE tut_state = true
                ORDER BY tut_fecha DESC, tut_hora_inicio DESC;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener reporte de tutorías: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener reporte de tutorías: " + str(err))
            message = "Error al obtener reporte de tutorías: " + str(err)

        return internal_response(result, data, message)
