from marshmallow import Schema, fields

class EstudianteRequest(Schema):
    est_user_id = fields.Integer(required=False, allow_none=True)
    est_cedula = fields.String(required=True)
    est_nombres = fields.String(required=True)
    est_apellidos = fields.String(required=True)
    est_correo = fields.String(required=True)
    est_telefono = fields.String(required=False, allow_none=True)
    est_carrera_id = fields.Integer(required=True)
    est_nivel = fields.Integer(required=False, allow_none=True)
    est_created_by = fields.String(required=True)
