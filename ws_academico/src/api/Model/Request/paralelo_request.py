from marshmallow import Schema, fields

class ParaleloRequest(Schema):
    par_asignatura_id = fields.Integer(required=True)
    par_periodo_id = fields.Integer(required=True)
    par_docente_id = fields.Integer(required=True)
    par_name = fields.String(required=True)
    par_created_by = fields.String(required=True)
