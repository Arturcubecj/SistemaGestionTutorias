from marshmallow import Schema, fields

class SolicitudTutoriaRequest(Schema):
    tut_estudiante_id = fields.Integer(required=True)
    tut_asignatura_id = fields.Integer(required=True)
    # Reserva de un horario de tutoria publicado por el docente:
    # al enviarlo, ese horario queda ocupado y el docente queda asignado.
    tut_horario_id = fields.Integer(required=False, allow_none=True)
    tut_docente_id = fields.Integer(required=False, allow_none=True)
    tut_tema = fields.String(required=True)
    tut_descripcion = fields.String(required=False, allow_none=True)
    tut_fecha = fields.String(required=True)
    tut_hora_inicio = fields.String(required=True)
    tut_hora_fin = fields.String(required=True)
    tut_modalidad = fields.String(required=False, allow_none=True)
    tut_created_by = fields.String(required=True)

class AsignacionRequest(Schema):
    tut_id = fields.Integer(required=True)
    tut_docente_id = fields.Integer(required=True)
    tut_modified_by = fields.String(required=True)

class EstadoRequest(Schema):
    tut_id = fields.Integer(required=True)
    tut_estado = fields.String(required=True)
    tut_modified_by = fields.String(required=True)

class AsistenciaRequest(Schema):
    tut_id = fields.Integer(required=True)
    tut_asistencia = fields.Boolean(required=True)
    tut_modified_by = fields.String(required=True)
