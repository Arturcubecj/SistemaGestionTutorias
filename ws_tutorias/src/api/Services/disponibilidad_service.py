from flask import request
from flask_restful import Resource
from ...utils.general.logs import HandleLogs
from ...utils.general.response import response_error, response_success, response_not_found
from ..Components.disponibilidad_component import DisponibilidadComponent
from ..Middleware.middleware import Middleware

class DisponibilidadService(Resource):

    # TUT-R02: Validación de disponibilidad docente
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            docente_id = request.args.get('docente_id')
            fecha = request.args.get('fecha')
            hora_inicio = request.args.get('hora_inicio')
            hora_fin = request.args.get('hora_fin')

            # Sin parámetros de validación devuelve los horarios de atención
            if not fecha:
                resultado = DisponibilidadComponent.getHorariosDocentes(docente_id)
                if resultado['result']:
                    return response_success(resultado['data'])
                else:
                    return response_not_found()

            if not (docente_id and hora_inicio and hora_fin):
                return response_error("Debe enviar docente_id, fecha, hora_inicio y hora_fin")

            resultado = DisponibilidadComponent.validarDisponibilidad(
                int(docente_id), fecha, hora_inicio, hora_fin)

            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
