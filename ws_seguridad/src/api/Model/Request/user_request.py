from marshmallow import Schema, fields

class UserRequest(Schema):
    usr_login = fields.String(required=True)
    usr_name = fields.String(required=True)
    usr_mail = fields.String(required=True)
    usr_password = fields.String(required=True)
    usr_created_by = fields.String(required=True)
