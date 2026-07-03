from flask_restful import Resource
from flask import request
from ..Components.password_component import PasswordComponent
from ..Middleware.middleware import Middleware
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success
from ..Model.Request.password_request import PasswordChangeRequest, PasswordRecoverRequest

class PasswordChangeService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para Cambio de contraseña")
            rq_json = request.get_json()
            new_request = PasswordChangeRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                HandleLogs.write_error("Error al validar el request -> " + str(error_en_validacion))
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = PasswordComponent.cambiarPassword(
                rq_json['usr_login'], rq_json['password_actual'], rq_json['password_nueva'])

            if resultado['result']:
                return response_success("Contraseña actualizada")
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio --> " + err.__str__())


class PasswordRecoverService(Resource):

    @staticmethod
    def post():
        try:
            HandleLogs.write_log("Servicio para Recuperación de contraseña")
            rq_json = request.get_json()
            new_request = PasswordRecoverRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                HandleLogs.write_error("Error al validar el request -> " + str(error_en_validacion))
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = PasswordComponent.recuperarPassword(
                rq_json['usr_login'], rq_json['usr_mail'], rq_json['password_temporal'])

            if resultado['result']:
                return response_success("Contraseña restablecida")
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio --> " + err.__str__())
