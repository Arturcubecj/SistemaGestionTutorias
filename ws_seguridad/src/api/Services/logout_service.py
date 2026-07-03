from flask_restful import Resource
from flask import request
from ..Components.logout_component import LogoutComponent
from ..Middleware.middleware import Middleware
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success, response_unauthorize

class LogoutService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para Cerrar la sesión del usuario")
            token = request.headers.get('tokenapp')
            if not token:
                return response_unauthorize("Token Required")

            resultado = LogoutComponent.logout(token)
            if resultado['result']:
                return response_success("Sesión finalizada")
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en Logout --> " + err.__str__())
