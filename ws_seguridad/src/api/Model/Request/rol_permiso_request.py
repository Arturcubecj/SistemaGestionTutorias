from marshmallow import Schema, fields

class RolPermisoRequest(Schema):
    rpe_rol_id = fields.Integer(required=True)
    rpe_permiso_id = fields.Integer(required=True)
    rpe_created_by = fields.String(required=True)
