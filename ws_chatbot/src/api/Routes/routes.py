from flask_restful import Resource
from flask import request

from ..Components.chat_component import ChatComponent

from ..Services.chat_historial_service import ChatHistorialService
from ..Services.chat_mensajes_service import ChatMensajesService



class ChatService(Resource):


    # =====================================================
    # TEST DEL SERVICIO
    # =====================================================

    def get(self):

        return {
            "result": True,
            "message": "OK",
            "data": "Chatbot service alive"
        }



    # =====================================================
    # ENVIAR MENSAJE AL CHATBOT
    # =====================================================

    def post(self):

        try:


            data = request.get_json()


            if not data:

                return {
                    "result": False,
                    "message": "Body vacío",
                    "data": None
                },400



            message = data.get("message")

            chat_id = data.get("chat_id")

            token = data.get("token")

            user_id = data.get("user_id")



            # ==========================
            # Validar usuario
            # ==========================

            if user_id is None:


                return {

                    "result":False,

                    "message":"Usuario no autenticado",

                    "data":None

                },401



            user_id = int(user_id)



            # ==========================
            # Validar mensaje
            # ==========================

            if not message or not message.strip():

                return {

                    "result":False,

                    "message":
                    "El campo 'message' es requerido",

                    "data":None

                },400




            # ==========================
            # Enviar al componente IA
            # ==========================

            response = ChatComponent.send_message(

                user_id=user_id,

                user_message=message,

                chat_id=chat_id,

                token=token

            )



            return response,200




        except Exception as e:


            return {

                "result":False,

                "message":
                f"Error en ChatService: {str(e)}",

                "data":None

            },500





# =====================================================
# REGISTRO DE RUTAS
# =====================================================


def load_routes(api):


    api.add_resource(

        ChatService,

        "/chat"

    )



    api.add_resource(

        ChatHistorialService,

        "/chat/historial/<int:estudiante_id>"

    )



    api.add_resource(

        ChatMensajesService,

        "/chat/mensajes/<int:chat_id>"

    )