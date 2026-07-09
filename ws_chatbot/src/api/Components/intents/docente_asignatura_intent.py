from src.utils.http_client import HttpClient


class DocenteAsignaturaIntent:

    @staticmethod
    def execute(nombre_asignatura, token):

        response = HttpClient.get(
            f"http://ws_academico:8102/academico/docente?nombre={nombre_asignatura}",
            headers={
                "tokenapp": token
            }
        )


        print("RESPUESTA WS ACADEMICO:", response)


        if not response or not response.get("result"):

            return {
                "result": False,
                "message": "No se pudo consultar los docentes.",
                "data": None
            }


        docentes = response.get("data")


        if not docentes:

            return {
                "result": True,
                "message": "OK",
                "data": "No encontré docentes para esa asignatura."
            }


        respuesta = "👨‍🏫 Docentes que imparten esa asignatura:\n\n"


        for docente in docentes:


            if isinstance(docente, dict):

                respuesta += (
                    f"• {docente.get('docente')}\n"
                )


            else:

                respuesta += (
                    f"• {docente}\n"
                )


        return {
            "result": True,
            "message": "OK",
            "data": respuesta
        }