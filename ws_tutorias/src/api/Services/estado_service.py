from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success
from ..Components.tutoria_component import TutoriaComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.tutoria_request import EstadoRequest

class EstadoService(Resource):

    # TUT-R04 / TUT-R07: Confirmación, cancelación y gestión de estados
    @staticmethod
    @Middleware.validateToken()
    def put():
        try:
            HandleLogs.write_log("Servicio para cambiar el estado de la tutoría")
            rq_json = request.get_json()
            new_request = EstadoRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = TutoriaComponent.cambiarEstado(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
