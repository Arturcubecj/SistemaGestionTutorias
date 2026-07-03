from marshmallow import Schema, fields

class LoginRequestSchema(Schema):
    login_user = fields.Str(required=True)
    login_password = fields.Str(required=True)