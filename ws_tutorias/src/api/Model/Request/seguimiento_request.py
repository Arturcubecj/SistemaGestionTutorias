from marshmallow import Schema, fields

class SeguimientoRequest(Schema):
    seg_estudiante_id = fields.Integer(required=True)
    seg_tutoria_id = fields.Integer(required=False, allow_none=True)
    seg_motivo = fields.String(required=True)
    seg_acciones = fields.String(required=False, allow_none=True)
    seg_estado = fields.String(required=False, allow_none=True)
    seg_created_by = fields.String(required=True)
