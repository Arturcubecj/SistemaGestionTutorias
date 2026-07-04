from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_inserted, response_success, response_not_found
from ..Components.bitacora_component import BitacoraComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.bitacora_request import BitacoraRequest

class BitacoraService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            tutoria_id = request.args.get('bit_tutoria_id')
            docente_id = request.args.get('doc_id')
            resultado = BitacoraComponent.getBitacoras(tutoria_id, docente_id)

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    # TUT-R06: Registro de bitácora de atención
    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para registrar bitácora de atención")
            rq_json = request.get_json()
            new_request = BitacoraRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = BitacoraComponent.crearBitacora(rq_json)
            if resultado['result']:
                return response_inserted(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
