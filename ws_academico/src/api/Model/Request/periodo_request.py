from marshmallow import Schema, fields

class PeriodoRequest(Schema):
    prd_name = fields.String(required=True)
    prd_fecha_inicio = fields.String(required=True)
    prd_fecha_fin = fields.String(required=True)
    prd_activo = fields.Boolean(required=True)
    prd_created_by = fields.String(required=True)
