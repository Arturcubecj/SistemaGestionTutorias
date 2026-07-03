from marshmallow import Schema, fields

class UserRolRequest(Schema):
    uro_user_id = fields.Integer(required=True)
    uro_rol_id = fields.Integer(required=True)
    uro_created_by = fields.String(required=True)
