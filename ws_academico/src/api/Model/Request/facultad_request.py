from marshmallow import Schema, fields

class FacultadRequest(Schema):
    fac_name = fields.String(required=True)
    fac_description = fields.String(required=True)
    fac_created_by = fields.String(required=True)
