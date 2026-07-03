from flask_restful import Resource
from ..Components.auditoria_component import AuditoriaComponent
from ..Middleware.middleware import Middleware
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success, response_not_found

class AuditoriaService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            HandleLogs.write_log("Servicio para Obtener auditoría de accesos")
            resultado = AuditoriaComponent.getAuditoria()

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
