from flask_restful import Resource
from flask import request


class ChatService(Resource):

    def get(self):

        return {
            "result": True,
            "message": "OK",
            "data": "Chatbot service alive"
        }


    def post(self):

        try:

            from ..Components.chat_component import ChatComponent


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


            if user_id is None:

                return {
                    "result": False,
                    "message": "Usuario no autenticado",
                    "data": None
                },401


            response = ChatComponent.send_message(
                user_id=int(user_id),
                user_message=message,
                chat_id=chat_id,
                token=token
            )


            return response,200


        except Exception as e:

            return {
                "result": False,
                "message": str(e),
                "data": None
            },500



def load_routes(api):

    api.add_resource(
        ChatService,
        "/chat"
    )