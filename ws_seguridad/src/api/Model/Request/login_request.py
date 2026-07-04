from marshmallow import Schema, fields

class LoginRequest(Schema):
    login_user = fields.Str(required=True)
    login_password = fields.Str(required=True)