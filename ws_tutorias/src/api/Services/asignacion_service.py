from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success
from ..Components.tutoria_component import TutoriaComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.tutoria_request import AsignacionRequest

class AsignacionService(Resource):

    # TUT-R03: Asignación de tutorías a docentes
    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para asignar docente a tutoría")
            rq_json = request.get_json()
            new_request = AsignacionRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = TutoriaComponent.asignarDocente(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
