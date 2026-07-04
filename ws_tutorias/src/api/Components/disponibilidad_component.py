from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class DisponibilidadComponent:

    # TUT-R02: Validación de disponibilidad docente
    # Regla de negocio: una tutoría no podrá confirmarse si el docente no tiene
    # disponibilidad en el horario seleccionado, y un docente no podrá tener
    # dos tutorías confirmadas en la misma fecha y hora.
    @staticmethod
    def validarDisponibilidad(p_docente_id, p_fecha, p_hora_inicio, p_hora_fin):
        result = False
        data = None
        message = None

        try:
            # 1. Validar que el docente atiende ese día de la semana en ese rango
            sql_horario = """
                SELECT count(*) as valor
                FROM dawa.tb_horario
                WHERE hor_docente_id = %s
                AND hor_state = true
                AND hor_dia_semana = TRIM(TO_CHAR(TO_DATE(%s,'YYYY-MM-DD'), 'TMDay'))
                AND hor_hora_inicio <= %s::time
                AND hor_hora_fin >= %s::time;
            """
            record = (p_docente_id, p_fecha, p_hora_inicio, p_hora_fin)
            result_horario = DataBaseHandle.getRecords(sql_horario, 1, record)

            if not result_horario['result']:
                message = "Error al validar el horario del docente: " + str(result_horario['message'])
                return internal_response(result, data, message)

            if result_horario['data']['valor'] == 0:
                data = {'disponible': False, 'motivo': 'El docente no tiene horario de atención en ese día y hora'}
                result = True
                return internal_response(result, data, message)

            # 2. Validar que no exista otra tutoría confirmada que se cruce
            sql_choque = """
                SELECT count(*) as valor
                FROM dawa.tb_tutoria
                WHERE tut_docente_id = %s
                AND tut_state = true
                AND tut_estado = 'CONFIRMADA'
                AND tut_fecha = %s::date
                AND tut_hora_inicio < %s::time
                AND tut_hora_fin > %s::time;
            """
            record = (p_docente_id, p_fecha, p_hora_fin, p_hora_inicio)
            result_choque = DataBaseHandle.getRecords(sql_choque, 1, record)

            if not result_choque['result']:
                message = "Error al validar cruces de tutorías: " + str(result_choque['message'])
                return internal_response(result, data, message)

            if result_choque['data']['valor'] > 0:
                data = {'disponible': False, 'motivo': 'El docente ya tiene una tutoría confirmada en ese horario'}
            else:
                data = {'disponible': True, 'motivo': 'Horario disponible'}

            result = True

        except Exception as err:
            HandleLogs.write_error("Error al validar disponibilidad: " + str(err))
            message = "Error al validar disponibilidad: " + str(err)

        return internal_response(result, data, message)

    # Listar horarios de atención disponibles de los docentes (para el estudiante)
    @staticmethod
    def getHorariosDocentes(p_docente_id=None):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT hor_id, hor_docente_id, doc_nombres || ' ' || doc_apellidos AS docente,
                       hor_dia_semana, TO_CHAR(hor_hora_inicio, 'HH24:MI') hor_hora_inicio,
                       TO_CHAR(hor_hora_fin, 'HH24:MI') hor_hora_fin, hor_modalidad
                FROM dawa.tb_horario
                INNER JOIN dawa.tb_docente ON hor_docente_id = doc_id
                WHERE hor_state = true AND doc_state = true
            """
            record = ()
            if p_docente_id:
                sql += " AND hor_docente_id = %s"
                record = (p_docente_id,)
            sql += " ORDER BY docente, hor_dia_semana, hor_hora_inicio;"

            result_query = DataBaseHandle.getRecords(sql, 0, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener horarios: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener horarios: " + str(err))
            message = "Error al obtener horarios: " + str(err)

        return internal_response(result, data, message)
