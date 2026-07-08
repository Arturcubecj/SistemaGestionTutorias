from src.utils.http_client import HttpClient


class ConocimientoIntent:


    @staticmethod
    def execute(pregunta, token):

        response = HttpClient.get(
            f"http://127.0.0.1:1002/ia/conocimiento?pregunta={pregunta}",
            headers={
                "tokenapp": token
            }
        )


        print("RESPUESTA WS CONOCIMIENTO:", response)


        if not response or not response.get("result"):

            return {
                "result": False,
                "message": "No se pudo consultar la base de conocimiento.",
                "data": None
            }


        conocimiento = response.get("data")


        if not conocimiento:

            return {
                "result": True,
                "message": "OK",
                "data": "No encontré información relacionada con tu consulta."
            }


        return {
            "result": True,
            "message": "OK",
            "data": conocimiento
        }