from flask_restful import Resource
from flask import request
from ..Components.user_rol_component import UserRolComponent
from ..Middleware.middleware import Middleware
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_inserted, response_success, response_not_found
from ..Model.Request.user_rol_request import UserRolRequest

class UserRolService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            user_id = request.args.get('uro_user_id')
            if user_id:
                resultado = UserRolComponent.getRolesByUser(int(user_id))
            else:  # Sin parámetro: todas las asignaciones (módulo Usuarios del admin)
                resultado = UserRolComponent.getAllUserRol()
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para asignar rol a usuario")
            rq_json = request.get_json()
            new_request = UserRolRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = UserRolComponent.asignarRol(rq_json)
            if resultado['result']:
                return response_inserted(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def delete():
        try:
            HandleLogs.write_log("Servicio para quitar rol a usuario")
            rq_json = request.get_json()

            resultado = UserRolComponent.quitarRol(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
