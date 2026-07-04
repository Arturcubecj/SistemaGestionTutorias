from marshmallow import Schema, fields

class AsignaturaRequest(Schema):
    asi_carrera_id = fields.Integer(required=True)
    asi_codigo = fields.String(required=True)
    asi_name = fields.String(required=True)
    asi_nivel = fields.Integer(required=True)
    asi_created_by = fields.String(required=True)
