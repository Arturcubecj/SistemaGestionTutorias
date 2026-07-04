from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success, response_not_found
from ..Components.notificacion_component import NotificacionComponent
from ..Middleware.middleware import Middleware

class NotificacionService(Resource):

    # TUT-R12: Notificaciones internas
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            user_id = request.args.get('not_user_id')
            if not user_id:
                return response_error("Debe enviar el parámetro not_user_id")

            resultado = NotificacionComponent.getNotificacionesByUser(int(user_id))
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def put():
        try:
            rq_json = request.get_json()
            resultado = NotificacionComponent.marcarLeida(rq_json['not_id'])
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
