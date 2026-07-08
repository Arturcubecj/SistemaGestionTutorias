from flask import request
from flask_restful import Resource
from src.utils.general.logs import HandleLogs
from src.utils.general.response import response_error, response_inserted, response_success, response_not_found

from ..Components.docente_component import DocenteComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.docente_request import DocenteRequest

class DocenteService(Resource):
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            # Buscar docentes por asignatura
            nombre = request.args.get("nombre")

            if nombre:

                resultado = DocenteComponent.getDocentesByAsignatura(nombre)

            else:

                # Obtener el Id desde la ruta
                p_id = request.args.get("doc_id")

                if p_id:
                    resultado = DocenteComponent.getDocenteById(int(p_id))
                else:
                    resultado = DocenteComponent.getAllDocentes()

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
            HandleLogs.write_log("Servicio para crear Docente")
            # Obtener los datos del request
            rq_json = request.get_json()
            # Validar el request con el modelo
            new_request = DocenteRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                HandleLogs.write_error("Error al validar el request -> " + str(error_en_validacion))
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = DocenteComponent.createDocente(rq_json)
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
            HandleLogs.write_log("Servicio para actualizar Docente")
            rq_json = request.get_json()

            resultado = DocenteComponent.updateDocente(rq_json)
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
            HandleLogs.write_log("Servicio para eliminar Docente")
            rq_json = request.get_json()

            resultado = DocenteComponent.deleteDocente(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
