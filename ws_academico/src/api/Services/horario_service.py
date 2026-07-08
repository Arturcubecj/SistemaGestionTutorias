from flask import request
from flask_restful import Resource
from src.utils.general.logs import HandleLogs
from src.utils.general.response import response_error, response_inserted, response_success, response_not_found

from ..Components.horario_component import HorarioComponent
from ..Middleware.middleware import Middleware
from ..Model.Request.horario_request import HorarioRequest

class HorarioService(Resource):
    @staticmethod
    @Middleware.validateToken()
    def get():
        try:
            # Obtener parámetros de búsqueda

            p_id = request.args.get('hor_id')

            p_docente = request.args.get('docente')


            if p_id:

                resultado = HorarioComponent.getHorarioById(
                    int(p_id)
                )


            elif p_docente:

                resultado = HorarioComponent.getHorariosByDocente(
                    p_docente
                )


            else:

                filtros = {
                    'hor_docente_id': request.args.get('hor_docente_id'),
                    'hor_asignatura_id': request.args.get('hor_asignatura_id'),
                    'disponibles': request.args.get('disponibles'),
                }

                resultado = HorarioComponent.getAllHorarios(
                    filtros
                )

            if resultado['result']:
                if resultado['data'] is not None:
                    return response_success(resultado['data'])
                else:
                    return response_not_found()
            else:
                if resultado['message'] is None:
                    return response_not_found()
                else:
                    return response_error(resultado['message'])
        except Exception as err:
            HandleLogs.write_error("Error en el servicio -> " + str(err))
            return response_error("Error en el servicio -> " + str(err))

    @staticmethod
    @Middleware.validateToken()
    def post():
        try:
            HandleLogs.write_log("Servicio para crear Horario")
            # Obtener los datos del request
            rq_json = request.get_json()
            # Validar el request con el modelo
            new_request = HorarioRequest()
            error_en_validacion = new_request.validate(rq_json)

            if error_en_validacion:
                HandleLogs.write_error("Error al validar el request -> " + str(error_en_validacion))
                return response_error("Error al validar el request -> " + str(error_en_validacion))

            resultado = HorarioComponent.createHorario(rq_json)
            if resultado['result']:
                return response_inserted(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def put():
        try:
            HandleLogs.write_log("Servicio para actualizar Horario")
            rq_json = request.get_json()

            resultado = HorarioComponent.updateHorario(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())

    @staticmethod
    @Middleware.validateToken()
    def delete():
        try:
            HandleLogs.write_log("Servicio para eliminar Horario")
            rq_json = request.get_json()

            resultado = HorarioComponent.deleteHorario(rq_json)
            if resultado['result']:
                return response_success(resultado['data'])
            else:
                return response_error(resultado['message'])

        except Exception as err:
            HandleLogs.write_error(err)
            return response_error("Error en el servicio -> " + err.__str__())
