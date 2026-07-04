from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success, response_not_found
from ..Components.reporte_tutoria_component import ReporteTutoriaComponent
from ..Middleware.middleware import Middleware

class ReporteTutoriaService(Resource):

    # TUT-R09 / TUT-R10 / TUT-R11: Reportes de tutorías
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            tipo = request.args.get('tipo', 'docente')

            if tipo == 'estudiantes':
                resultado = ReporteTutoriaComponent.getEstudiantesAtendidos()
            elif tipo == 'temas':
                resultado = ReporteTutoriaComponent.getTemasRecurrentes()
            else:
                resultado = ReporteTutoriaComponent.getTutoriasPorDocente()

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_not_found()

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
