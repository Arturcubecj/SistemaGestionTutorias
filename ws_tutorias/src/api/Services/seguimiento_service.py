from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_inserted, response_success, response_not_found
from ..Components.seguimiento_component import SeguimientoComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.seguimiento_request import SeguimientoRequest

class SeguimientoService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            estudiante_id = request.args.get('seg_estudiante_id')
            resultado = SeguimientoComponent.getSeguimientos(estudiante_id)

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    # TUT-R08: Seguimiento de casos académicos
    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para crear seguimiento de caso académico")
            rq_json = request.get_json()
            new_request = SeguimientoRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = SeguimientoComponent.crearSeguimiento(rq_json)
            if resultado['result']:
                return response_inserted(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def put():
        try:
            HandleLogs.write_log("Servicio para actualizar seguimiento")
            rq_json = request.get_json()

            resultado = SeguimientoComponent.actualizarSeguimiento(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
