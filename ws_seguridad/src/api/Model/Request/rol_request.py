from marshmallow import Schema, fields

class RolRequest(Schema):
    rol_name = fields.String(required=True)
    rol_description = fields.String(required=True)
    rol_created_by = fields.String(required=True)
