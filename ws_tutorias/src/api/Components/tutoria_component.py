from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response
from ..Components.disponibilidad_component import DisponibilidadComponent
from ..Components.notificacion_component import NotificacionComponent

# Estados válidos de una tutoría (regla de negocio)
ESTADOS_TUTORIA = ['SOLICITADA', 'PENDIENTE', 'CONFIRMADA', 'ATENDIDA', 'CANCELADA', 'NO_ASISTIDA']

class TutoriaComponent:

    # TUT-R01: Registro de solicitudes de tutoría (estado inicial SOLICITADA)
    @staticmethod
    def crearSolicitud(p_data):
        result = False
        data = None
        message = None

        try:
            horario_id = p_data.get('tut_horario_id')

            # Si la solicitud reserva un horario publicado, validar que siga libre
            if horario_id:
                sql_check = """
                    SELECT hor_ocupado FROM dawa.tb_horario
                    WHERE hor_id = %s AND hor_state = true;
                """
                check = DataBaseHandle.getRecords(sql_check, 1, (horario_id,))
                if not check['result'] or check['data'] is None:
                    return internal_response(False, None, "El horario seleccionado no existe.")
                if check['data']['hor_ocupado']:
                    return internal_response(False, None, "Ese horario ya fue reservado por otro estudiante. Elige otro.")

            sql = """
                INSERT INTO dawa.tb_tutoria
                    (tut_estudiante_id, tut_asignatura_id, tut_horario_id, tut_docente_id,
                     tut_tema, tut_descripcion,
                     tut_fecha, tut_hora_inicio, tut_hora_fin, tut_modalidad,
                     tut_estado, tut_created_by)
                VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, 'SOLICITADA', %s);
            """
            record = (p_data['tut_estudiante_id'], p_data['tut_asignatura_id'],
                      horario_id, p_data.get('tut_docente_id'),
                      p_data['tut_tema'], p_data.get('tut_descripcion'),
                      p_data['tut_fecha'], p_data['tut_hora_inicio'], p_data['tut_hora_fin'],
                      p_data.get('tut_modalidad', 'PRESENCIAL'), p_data['tut_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            # Al reservar, el horario queda ocupado
            if result_query['result'] and horario_id:
                DataBaseHandle.ExecuteNonQuery(
                    "UPDATE dawa.tb_horario SET hor_ocupado = true WHERE hor_id = %s;",
                    (horario_id,))

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al registrar la solicitud: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al registrar la solicitud: " + str(err))
            message = "Error al registrar la solicitud: " + str(err)

        return internal_response(result, data, message)

    # Listado de tutorías con filtros (estudiante, docente, estado)
    @staticmethod
    def getTutorias(p_estudiante_id=None, p_docente_id=None, p_estado=None):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT tut_id, tut_estudiante_id, est_nombres || ' ' || est_apellidos AS estudiante,
                       tut_docente_id, doc_nombres || ' ' || doc_apellidos AS docente,
                       tut_asignatura_id, asi_name AS asignatura,
                       tut_tema, tut_descripcion,
                       TO_CHAR(tut_fecha, 'YYYY-MM-DD') tut_fecha,
                       TO_CHAR(tut_hora_inicio, 'HH24:MI') tut_hora_inicio,
                       TO_CHAR(tut_hora_fin, 'HH24:MI') tut_hora_fin,
                       tut_modalidad, tut_estado, tut_asistencia,
                       TO_CHAR(tut_created_date, 'YYYY-MM-DD HH24:MI') tut_created_date
                FROM dawa.tb_tutoria
                INNER JOIN dawa.tb_estudiante ON tut_estudiante_id = est_id
                LEFT JOIN dawa.tb_docente ON tut_docente_id = doc_id
                INNER JOIN dawa.tb_asignatura ON tut_asignatura_id = asi_id
                WHERE tut_state = true
            """
            record = []
            if p_estudiante_id:
                sql += " AND tut_estudiante_id = %s"
                record.append(p_estudiante_id)
            if p_docente_id:
                sql += " AND tut_docente_id = %s"
                record.append(p_docente_id)
            if p_estado:
                sql += " AND tut_estado = %s"
                record.append(p_estado)
            sql += " ORDER BY tut_fecha DESC, tut_hora_inicio DESC;"

            result_query = DataBaseHandle.getRecords(sql, 0, tuple(record))

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener tutorías: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener tutorías: " + str(err))
            message = "Error al obtener tutorías: " + str(err)

        return internal_response(result, data, message)

    # TUT-R03: Asignación de tutorías a docentes (valida disponibilidad TUT-R02)
    @staticmethod
    def asignarDocente(p_data):
        result = False
        data = None
        message = None

        try:
            tutoria = TutoriaComponent.getTutoriaById(p_data['tut_id'])
            if not tutoria['result'] or tutoria['data'] is None:
                message = "La tutoría no existe"
                return internal_response(result, data, message)

            t = tutoria['data']

            # Validar disponibilidad del docente
            if t.get('tut_horario_id') is None:
                disp = DisponibilidadComponent.validarDisponibilidad(
                    p_data['tut_docente_id'], t['tut_fecha'], t['tut_hora_inicio'], t['tut_hora_fin'])

                if not disp['result']:
                    message = disp['message']
                    return internal_response(result, data, message)

                if not disp['data']['disponible']:
                    message = disp['data']['motivo']
                    return internal_response(result, data, message)

            sql = """
                UPDATE dawa.tb_tutoria
                SET tut_docente_id = %s,
                    tut_estado = 'PENDIENTE',
                    tut_modified_by = %s,
                    tut_modified_date = NOW()
                WHERE tut_id = %s
                AND tut_estado IN ('SOLICITADA', 'PENDIENTE');
            """
            record = (p_data['tut_docente_id'], p_data['tut_modified_by'], p_data['tut_id'])
            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                if result_query['data'] == 0:
                    message = "Solo se puede asignar/reasignar docente a tutorías en estado Solicitada o Pendiente"
                else:
                    data = result_query['data']
                    result = True
                    TutoriaComponent.notificarCambio(p_data['tut_id'], 'PENDIENTE')
            else:
                message = "Error al asignar el docente: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al asignar el docente: " + str(err))
            message = "Error al asignar el docente: " + str(err)

        return internal_response(result, data, message)

    # TUT-R04 / TUT-R07: Confirmación, cancelación y gestión de estados
    @staticmethod
    def cambiarEstado(p_data):
        result = False
        data = None
        message = None

        try:
            nuevo_estado = p_data['tut_estado']
            if nuevo_estado not in ESTADOS_TUTORIA:
                message = "Estado no válido. Estados permitidos: " + ", ".join(ESTADOS_TUTORIA)
                return internal_response(result, data, message)

            tutoria = TutoriaComponent.getTutoriaById(p_data['tut_id'])
            if not tutoria['result'] or tutoria['data'] is None:
                message = "La tutoría no existe"
                return internal_response(result, data, message)

            t = tutoria['data']

            # Regla: la confirmación exige docente asignado y disponibilidad vigente
            if nuevo_estado == 'CONFIRMADA':
                if t['tut_docente_id'] is None:
                    message = "No se puede confirmar una tutoría sin docente asignado"
                    message = "No se puede confirmar una tutoría sin docente asignado"
                    return internal_response(result, data, message)
                if t.get('tut_horario_id') is None:
                    disp = DisponibilidadComponent.validarDisponibilidad(
                        t['tut_docente_id'], t['tut_fecha'], t['tut_hora_inicio'], t['tut_hora_fin'])
                    if disp['result'] and not disp['data']['disponible']:
                        message = disp['data']['motivo']
                        return internal_response(result, data, message)

            # Regla: el estudiante puede cancelar antes del tiempo límite parametrizado
            if nuevo_estado == 'CANCELADA':
                sql_limite = """
                    SELECT count(*) as valor
                    FROM dawa.tb_tutoria, dawa.tb_parametro
                    WHERE tut_id = %s
                    AND prm_codigo = 'HORAS_LIMITE_CANCELACION'
                    AND (tut_fecha + tut_hora_inicio) - NOW() >= (prm_valor || ' hours')::interval;
                """
                result_limite = DataBaseHandle.getRecords(sql_limite, 1, (p_data['tut_id'],))
                if result_limite['result'] and result_limite['data']['valor'] == 0 \
                        and t['tut_estado'] in ('CONFIRMADA', 'PENDIENTE'):
                    message = "No se puede cancelar: el tiempo límite de cancelación ya venció"
                    return internal_response(result, data, message)

            sql = """
                UPDATE dawa.tb_tutoria
                SET tut_estado = %s,
                    tut_modified_by = %s,
                    tut_modified_date = NOW()
                WHERE tut_id = %s;
            """
            record = (nuevo_estado, p_data['tut_modified_by'], p_data['tut_id'])
            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
                # Si la tutoría reservó un horario y se cancela, el horario se libera
                if nuevo_estado == 'CANCELADA':
                    DataBaseHandle.ExecuteNonQuery(
                        """UPDATE dawa.tb_horario SET hor_ocupado = false
                           WHERE hor_id = (SELECT tut_horario_id FROM dawa.tb_tutoria WHERE tut_id = %s)
                             AND hor_id IS NOT NULL;""",
                        (p_data['tut_id'],))
                TutoriaComponent.notificarCambio(p_data['tut_id'], nuevo_estado)
            else:
                message = "Error al cambiar el estado: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al cambiar el estado: " + str(err))
            message = "Error al cambiar el estado: " + str(err)

        return internal_response(result, data, message)

    # TUT-R05: Registro de asistencia del estudiante
    @staticmethod
    def registrarAsistencia(p_data):
        result = False
        data = None
        message = None

        try:
            asistio = bool(p_data['tut_asistencia'])
            nuevo_estado = 'ATENDIDA' if asistio else 'NO_ASISTIDA'

            sql = """
                UPDATE dawa.tb_tutoria
                SET tut_asistencia = %s,
                    tut_estado = %s,
                    tut_modified_by = %s,
                    tut_modified_date = NOW()
                WHERE tut_id = %s
                AND tut_estado = 'CONFIRMADA';
            """
            record = (asistio, nuevo_estado, p_data['tut_modified_by'], p_data['tut_id'])
            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                if result_query['data'] == 0:
                    message = "Solo se puede registrar asistencia de tutorías CONFIRMADAS"
                else:
                    data = result_query['data']
                    result = True
                    TutoriaComponent.notificarCambio(p_data['tut_id'], nuevo_estado)
            else:
                message = "Error al registrar asistencia: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al registrar asistencia: " + str(err))
            message = "Error al registrar asistencia: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getTutoriaById(p_tut_id):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT tut_id, tut_estudiante_id, tut_docente_id, tut_asignatura_id, tut_horario_id,
                       tut_tema, tut_estado, tut_asistencia,
                       TO_CHAR(tut_fecha, 'YYYY-MM-DD') tut_fecha,
                       TO_CHAR(tut_hora_inicio, 'HH24:MI') tut_hora_inicio,
                       TO_CHAR(tut_hora_fin, 'HH24:MI') tut_hora_fin
                FROM dawa.tb_tutoria
                WHERE tut_id = %s
                AND tut_state = true;
            """
            record = (p_tut_id,)
            result_query = DataBaseHandle.getRecords(sql, 1, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener la tutoría: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener la tutoría: " + str(err))
            message = "Error al obtener la tutoría: " + str(err)

        return internal_response(result, data, message)

    # TUT-R12: notificar internamente a estudiante y docente sobre el cambio de estado
    @staticmethod
    def notificarCambio(p_tut_id, p_estado):
        try:
            sql = """
                SELECT est_user_id, doc_user_id, tut_tema
                FROM dawa.tb_tutoria
                INNER JOIN dawa.tb_estudiante ON tut_estudiante_id = est_id
                LEFT JOIN dawa.tb_docente ON tut_docente_id = doc_id
                WHERE tut_id = %s;
            """
            result_query = DataBaseHandle.getRecords(sql, 1, (p_tut_id,))
            if result_query['result'] and result_query['data'] is not None:
                t = result_query['data']
                titulo = "Tutoría " + str(p_estado)
                mensaje = "La tutoría sobre '" + str(t['tut_tema']) + "' cambió al estado " + str(p_estado)
                if t['est_user_id'] is not None:
                    NotificacionComponent.crearNotificacion(t['est_user_id'], titulo, mensaje)
                if t['doc_user_id'] is not None:
                    NotificacionComponent.crearNotificacion(t['doc_user_id'], titulo, mensaje)
        except Exception as err:
            HandleLogs.write_error("Error al notificar el cambio de estado: " + str(err))
