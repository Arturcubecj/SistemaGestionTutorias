from flask_restful import Resource
from flask import request
from ..Components.dashboard_component import DashboardComponent
from ..Middleware.middleware import Middleware
from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.general.response import response_error, response_success, response_not_found

class DashboardService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            HandleLogs.write_log("Servicio para Dashboard administrativo")
            tipo = request.args.get('tipo', 'resumen')

            if tipo == 'estados':
                resultado = DashboardComponent.getTutoriasPorEstado()
            else:
                resultado = DashboardComponent.getResumen()

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
