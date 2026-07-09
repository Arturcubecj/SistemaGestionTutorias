from src.utils.http_client import HttpClient


class HorarioDocenteIntent:

    @staticmethod
    def execute(docente_id, token):

        response = HttpClient.get(
            f"http://ws_academico:8102/academico/horario?hor_docente_id={docente_id}",
            headers={
                "tokenapp": token
            }
        )

        print("RESPUESTA WS HORARIO:", response)


        if not response or not response.get("result"):

            return {
                "result": False,
                "message": "No se pudo consultar el horario.",
                "data": None
            }


        horarios = response.get("data")


        if not horarios:

            return {
                "result": True,
                "message": "OK",
                "data": "No encontré horarios registrados para este docente."
            }


        dias = {
            1: "Lunes",
            2: "Martes",
            3: "Miércoles",
            4: "Jueves",
            5: "Viernes",
            6: "Sábado",
            7: "Domingo"
        }


        respuesta = "🗓️ Horarios del docente:\n\n"


        for horario in horarios:

            respuesta += (
                f"📌 {dias.get(horario['hor_dia_semana'])}\n"
                f"⏰ {horario['hor_hora_inicio']} - {horario['hor_hora_fin']}\n"
                f"📚 Modalidad: {horario['hor_modalidad']}\n\n"
            )


        return {
            "result": True,
            "message": "OK",
            "data": respuesta
        }