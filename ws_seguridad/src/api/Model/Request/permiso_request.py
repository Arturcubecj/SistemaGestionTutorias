from marshmallow import Schema, fields

class PermisoRequest(Schema):
    per_name = fields.String(required=True)
    per_description = fields.String(required=True)
    per_modulo = fields.String(required=True)
    per_created_by = fields.String(required=True)
