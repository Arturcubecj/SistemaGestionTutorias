from ws_academico.src.utils.database.connection_db import DataBaseHandle
from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.general.response import internal_response

class DashboardComponent:

    # ADM-R09: Dashboard administrativo
    @staticmethod
    def getResumen():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT
                    (SELECT count(*) FROM dawa.tb_estudiante WHERE est_state = true) AS total_estudiantes,
                    (SELECT count(*) FROM dawa.tb_docente WHERE doc_state = true) AS total_docentes,
                    (SELECT count(*) FROM dawa.tb_carrera WHERE car_state = true) AS total_carreras,
                    (SELECT count(*) FROM dawa.tb_asignatura WHERE asi_state = true) AS total_asignaturas,
                    (SELECT count(*) FROM dawa.tb_tutoria WHERE tut_state = true) AS total_solicitudes,
                    (SELECT count(*) FROM dawa.tb_tutoria WHERE tut_state = true AND tut_estado = 'CONFIRMADA') AS tutorias_confirmadas,
                    (SELECT count(*) FROM dawa.tb_tutoria WHERE tut_state = true AND tut_estado = 'ATENDIDA') AS tutorias_atendidas,
                    (SELECT count(*) FROM dawa.tb_tutoria WHERE tut_state = true AND tut_estado IN ('SOLICITADA','PENDIENTE')) AS tutorias_pendientes;
            """
            result_query = DataBaseHandle.getRecords(sql, 1)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener el resumen: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener el resumen: " + str(err))
            message = "Error al obtener el resumen: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getTutoriasPorEstado():
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT tut_estado, count(*) AS total
                FROM dawa.tb_tutoria
                WHERE tut_state = true
                GROUP BY tut_estado
                ORDER BY total DESC;
            """
            result_query = DataBaseHandle.getRecords(sql, 0)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener tutorías por estado: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener tutorías por estado: " + str(err))
            message = "Error al obtener tutorías por estado: " + str(err)

        return internal_response(result, data, message)
