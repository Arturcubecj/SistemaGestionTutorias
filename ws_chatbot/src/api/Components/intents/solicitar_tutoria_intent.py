class SolicitarTutoriaIntent:

    @staticmethod
    def execute():

        return {
            "result": True,
            "message": (
                "Para solicitar una tutoría debes ingresar al módulo "
                "'Nueva Solicitud de Tutoría'.\n\n"
                "Completa los siguientes campos:\n"
                "📚 Asignatura: selecciona la materia correspondiente.\n"
                "🕒 Horario disponible: elige un horario disponible.\n"
                "📝 Motivo o Duda Académica: describe brevemente el tema "
                "que deseas revisar.\n\n"
                "Finalmente presiona 'Enviar Solicitud' para registrar tu tutoría."
            ),
            "data": None
        }