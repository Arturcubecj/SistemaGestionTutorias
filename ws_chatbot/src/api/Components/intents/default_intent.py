import ollama

from src.api.Services.chat_db_service import ChatDBService


class DefaultIntent:

    @staticmethod
    def execute(chat_id, user_message):

        ChatDBService.guardar_mensaje(
            chat_id,
            "user",
            user_message
        )

        historial = ChatDBService.obtener_mensajes(chat_id)

        messages = [
            {
                "role": "system",
                "content": (
                    "Eres un asistente académico universitario. "
                    "Responde solamente temas relacionados con "
                    "tutorías, docentes, horarios y materias. "
                    "Si el usuario pregunta cómo realizar una acción "
                    "del sistema, explica los pasos claramente."
                )
            }
        ]

        if historial["result"]:

            for mensaje in historial["data"]:

                rol = (
                    "assistant"
                    if mensaje["mensaje_rol"] == "bot"
                    else "user"
                )

                messages.append(
                    {
                        "role": rol,
                        "content": mensaje["mensaje_contenido"]
                    }
                )


        response = ollama.chat(
            model="llama3.2:3b",
            messages=messages,
            options={
                "temperature": 0.2,
                "num_predict": 150
            }
        )


        bot_response = response["message"]["content"].strip()


        ChatDBService.guardar_mensaje(
            chat_id,
            "bot",
            bot_response
        )


        return {
            "result": True,
            "message": bot_response,
            "data": {
                "chat_id": chat_id
            }
        }