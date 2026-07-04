from marshmallow import Schema, fields

class BitacoraRequest(Schema):
    bit_tutoria_id = fields.Integer(required=True)
    bit_observaciones = fields.String(required=True)
    bit_recomendaciones = fields.String(required=False, allow_none=True)
    bit_requiere_seguimiento = fields.Boolean(required=False, allow_none=True)
    bit_created_by = fields.String(required=True)
