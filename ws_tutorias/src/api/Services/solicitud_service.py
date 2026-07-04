from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_inserted, response_success, response_not_found
from ..Components.tutoria_component import TutoriaComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.tutoria_request import SolicitudTutoriaRequest

class SolicitudService(Resource):

    # Listado de tutorías / solicitudes con filtros
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            estudiante_id = request.args.get('tut_estudiante_id')
            docente_id = request.args.get('tut_docente_id')
            estado = request.args.get('tut_estado')

            resultado = TutoriaComponent.getTutorias(estudiante_id, docente_id, estado)

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error("Error en el servicio -> " + str(err))
            return response_error("Error en el servicio -> " + str(err))

    # TUT-R01: Registro de solicitudes de tutoría
    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para registrar solicitud de tutoría")
            rq_json = request.get_json()
            new_request = SolicitudTutoriaRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                HandleLogs.write_error("Error al validar el request -> " + str(error_en_validacion))
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = TutoriaComponent.crearSolicitud(rq_json)
            if resultado['result']:
                return response_inserted(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
