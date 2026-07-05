from marshmallow import Schema, fields

class HorarioRequest(Schema):
    hor_docente_id = fields.Integer(required=True)
    hor_periodo_id = fields.Integer(required=False, allow_none=True)
    # Horario de clase: usa dia de semana (1=Lunes..7=Domingo)
    hor_dia_semana = fields.String(required=False, allow_none=True)
    # Disponibilidad de tutoria: usa materia + fecha especifica
    hor_asignatura_id = fields.Integer(required=False, allow_none=True)
    hor_fecha = fields.String(required=False, allow_none=True)
    hor_hora_inicio = fields.String(required=True)
    hor_hora_fin = fields.String(required=True)
    hor_modalidad = fields.String(required=False, allow_none=True)
    hor_created_by = fields.String(required=True)
