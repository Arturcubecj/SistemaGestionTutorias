from flask_restful import Resource

from ..Services.chat_db_service import ChatDBService


class ChatHistorialService(Resource):


    def get(self, estudiante_id):

        try:

            resultado = ChatDBService.obtener_chats(
                estudiante_id
            )

            return resultado, 200


        except Exception as e:

            return {
                "result": False,
                "message": str(e),
                "data": None
            }, 500