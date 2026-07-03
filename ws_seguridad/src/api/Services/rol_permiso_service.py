from flask_restful import Resource
from flask import request
from ..Components.rol_permiso_component import RolPermisoComponent
from ..Middleware.middleware import Middleware
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_inserted, response_success, response_not_found
from ..Model.Request.rol_permiso_request import RolPermisoRequest

class RolPermisoService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            rol_id = request.args.get('rpe_rol_id')
            if not rol_id:
                return response_error("Debe enviar el parámetro rpe_rol_id")

            resultado = RolPermisoComponent.getPermisosByRol(int(rol_id))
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
            HandleLogs.write_log("Servicio para asignar permiso a rol")
            rq_json = request.get_json()
            new_request = RolPermisoRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = RolPermisoComponent.asignarPermiso(rq_json)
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
            HandleLogs.write_log("Servicio para quitar permiso a rol")
            rq_json = request.get_json()

            resultado = RolPermisoComponent.quitarPermiso(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
