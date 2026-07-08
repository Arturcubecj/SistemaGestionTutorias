from flask import request
from flask_restful import Resource

from src.api.Components.conocimiento_component import ConocimientoComponent
from src.api.Middleware.middleware import Middleware

from src.utils.general.response import (
    response_success,
    response_error
)


class ConocimientoService(Resource):


    @staticmethod
    @Middleware.validateToken()
    def get():

        try:

            pregunta = request.args.get(
                "pregunta"
            )


            if not pregunta:

                return response_error(
                    "Debe enviar una pregunta"
                )


            resultado = ConocimientoComponent.buscarConocimiento(
                pregunta
            )


            if resultado["result"]:

                return response_success(
                    resultado["data"]
                )


            return response_error(
                resultado["message"]
            )


        except Exception as e:

            return response_error(
                str(e)
            )