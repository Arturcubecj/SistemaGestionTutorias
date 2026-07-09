from src.utils.http_client import HttpClient


class CarreraIntent:

    @staticmethod
    def execute(student_id, token):

        response = HttpClient.get(
            f"http://ws_academico:8102/academico/estudiante?est_id={student_id}",
            headers={
                "tokenapp": token
            }
        )

        if response and response.get("result"):

            data = response["data"]

            return {
                "result": True,
                "message": (
                    f"El estudiante pertenece "
                    f"a la carrera: {data['car_name']}"
                ),
                "data": None
            }

        return {
            "result": False,
            "message": "No se pudo consultar información académica",
            "data": None
        }