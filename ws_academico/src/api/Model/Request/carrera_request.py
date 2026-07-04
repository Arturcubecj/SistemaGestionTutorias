from marshmallow import Schema, fields

class CarreraRequest(Schema):
    car_facultad_id = fields.Integer(required=True)
    car_name = fields.String(required=True)
    car_description = fields.String(required=True)
    car_created_by = fields.String(required=True)
