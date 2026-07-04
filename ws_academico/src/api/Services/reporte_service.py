from flask_restful import Resource
from flask import request
from ..Components.reporte_component import ReporteComponent
from ..Middleware.middleware import Middleware
from ws_academico.src.utils.general.logs import HandleLogs
from ws_academico.src.utils.general.response import response_error, response_success, response_not_found

class ReporteService(Resource):

    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            HandleLogs.write_log("Servicio para Reportes administrativos")
            tipo = request.args.get('tipo', 'tutorias')

            if tipo == 'docentes':
                resultado = ReporteComponent.getReporteDocentes()
            elif tipo == 'estudiantes':
                resultado = ReporteComponent.getReporteEstudiantes()
            else:
                resultado = ReporteComponent.getReporteTutorias()

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
