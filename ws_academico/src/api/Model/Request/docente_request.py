from marshmallow import Schema, fields

class DocenteRequest(Schema):
    doc_user_id = fields.Integer(required=False, allow_none=True)
    doc_cedula = fields.String(required=True)
    doc_nombres = fields.String(required=True)
    doc_apellidos = fields.String(required=True)
    doc_correo = fields.String(required=True)
    doc_telefono = fields.String(required=False, allow_none=True)
    doc_created_by = fields.String(required=True)
