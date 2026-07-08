from flask_restful import Resource

from ..Services.chat_db_service import ChatDBService


class ChatMensajesService(Resource):


    def get(self, chat_id):

        try:

            resultado = ChatDBService.obtener_mensajes(
                chat_id
            )

            return resultado, 200


        except Exception as e:

            return {
                "result": False,
                "message": str(e),
                "data": None
            }, 500