from flask import request
from flask_restful import Resource
from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.general.response import response_error, response_inserted, response_success, response_not_found

from ..Components.facultad_component import FacultadComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.facultad_request import FacultadRequest

class FacultadService(Resource):
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            #Obtener el Id desde la ruta
            p_id = request.args.get('fac_id')
            if p_id:
                resultado = FacultadComponent.getFacultadById(int(p_id))
            else: #Quiere todos los registros
                resultado = FacultadComponent.getAllFacultades()

            if resultado['result']:
                if resultado['data'] is not None:
                    return response_success(resultado['data'])
                else:
                    return response_not_found()
            else:
                if resultado['message'] is None:
                    return response_not_found()
                else:
                    return response_error(resultado['message'])
        except Exception as err:
            HandleLogs.write_error("Error en el servicio -> " + str(err))
            return response_error("Error en el servicio -> " + str(err))

    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para crear Facultad")
            # Obtener los datos del request
            rq_json = request.get_json()
            # Validar el request con el modelo
            new_request = FacultadRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                HandleLogs.write_error("Error al validar el request -> " + str(error_en_validacion))
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = FacultadComponent.createFacultad(rq_json)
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
            HandleLogs.write_log("Servicio para actualizar Facultad")
            rq_json = request.get_json()

            resultado = FacultadComponent.updateFacultad(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def delete():
        try:
            HandleLogs.write_log("Servicio para eliminar Facultad")
            rq_json = request.get_json()

            resultado = FacultadComponent.deleteFacultad(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
