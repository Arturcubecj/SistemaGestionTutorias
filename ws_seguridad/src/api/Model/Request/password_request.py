from marshmallow import Schema, fields

class PasswordChangeRequest(Schema):
    usr_login = fields.String(required=True)
    password_actual = fields.String(required=True)
    password_nueva = fields.String(required=True)

class PasswordRecoverRequest(Schema):
    usr_login = fields.String(required=True)
    usr_mail = fields.String(required=True)
    password_temporal = fields.String(required=True)
