from src.utils.http_client import HttpClient


class TutoriasIntent:

    @staticmethod
    def execute(student_id, token):

        response = HttpClient.get(
            f"http://ws_tutorias:8103/tutoria/solicitud?tut_estudiante_id={student_id}",
            headers={
                "tokenapp": token
            }
        )

        if response and response.get("result"):

            tutorias = response["data"]

            if len(tutorias) == 0:

                return {
                    "result": True,
                    "message": "No tienes tutorías registradas.",
                    "data": None
                }

            respuesta = "Tus tutorías registradas son:\n\n"

            for tutoria in tutorias:

                respuesta += (
                    f"📚 Asignatura: {tutoria['asignatura']}\n"
                    f"📝 Tema: {tutoria['tut_tema']}\n"
                    f"📅 Fecha: {tutoria['tut_fecha']}\n"
                    f"⏰ Horario: {tutoria['tut_hora_inicio']} - "
                    f"{tutoria['tut_hora_fin']}\n"
                    f"👨‍🏫 Docente: {tutoria['docente'] or 'Pendiente'}\n"
                    f"📌 Estado: {tutoria['tut_estado']}\n\n"
                )

            return {
                "result": True,
                "message": respuesta,
                "data": None
            }

        return {
            "result": False,
            "message": "No se pudo consultar tutorías",
            "data": None
        }