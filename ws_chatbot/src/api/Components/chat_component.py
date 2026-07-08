import unicodedata

from src.utils.general.logs import HandleLogs
from src.api.Services.chat_db_service import ChatDBService
from src.api.Components.intent_component import IntentComponent

from src.api.Components.intents.saludo_intent import SaludoIntent
from src.api.Components.intents.carrera_intent import CarreraIntent
from src.api.Components.intents.tutorias_intent import TutoriasIntent
from src.api.Components.intents.default_intent import DefaultIntent
from src.api.Components.intents.solicitar_tutoria_intent import SolicitarTutoriaIntent
from src.api.Components.intents.docente_asignatura_intent import DocenteAsignaturaIntent
from src.api.Components.intents.horario_docente_intent import HorarioDocenteIntent
from src.api.Components.intents.conocimiento_intent import ConocimientoIntent
from src.api.Components.entities.entity_component import EntityComponent



def normalizar_texto(texto):

    texto = texto.lower()

    texto = unicodedata.normalize(
        "NFD",
        texto
    )

    texto = "".join(
        c for c in texto
        if unicodedata.category(c) != "Mn"
    )

    return texto



class ChatComponent:


    @staticmethod
    def send_message(
        user_id: int,
        user_message: str,
        chat_id=None,
        token=None
    ):

        try:


            # Crear chat si no existe
            if chat_id is None:

                nuevo_chat = ChatDBService.crear_chat(
                    user_id
                )


                if not nuevo_chat["result"]:

                    return {
                        "result": False,
                        "message": "No se pudo crear el chat",
                        "data": None
                    }


                chat_id = nuevo_chat["data"]



            # Detectar intención

            intent_result = IntentComponent.detect_intent(
                user_message
            )


            intent = intent_result.get("intent")


            print(
                "INTENCION DETECTADA:",
                intent
            )



            # ==========================
            # SALUDO
            # ==========================

            if intent == "SALUDO":

                return SaludoIntent.execute()



            # ==========================
            # CONSULTAR CARRERA
            # ==========================

            if intent == "CONSULTAR_CARRERA":

                return CarreraIntent.execute(
                    user_id,
                    token
                )



            # ==========================
            # CONSULTAR TUTORIAS
            # ==========================

            if intent == "CONSULTAR_TUTORIAS":

                return TutoriasIntent.execute(
                    user_id,
                    token
                )



            # ==========================
            # SOLICITAR TUTORIA
            # ==========================

            if intent == "SOLICITAR_TUTORIA":

                return SolicitarTutoriaIntent.execute()



            # ==========================
            # CONSULTAR DOCENTE POR ASIGNATURA
            # ==========================

            if intent == "CONSULTAR_DOCENTE_ASIGNATURA":


                asignatura = EntityComponent.extraer_asignatura(
                    user_message,
                    token
                )


                if asignatura:


                    return DocenteAsignaturaIntent.execute(
                        asignatura,
                        token
                    )


                return {
                    "result": True,
                    "message": "OK",
                    "data": "¿De qué asignatura deseas consultar los docentes?"
                }



            # ==========================
            # CONSULTAR HORARIO DOCENTE
            # ==========================

            if intent == "CONSULTAR_HORARIO_DOCENTE":


                docente_id = EntityComponent.extraer_docente(
                    user_message,
                    token
                )


                if docente_id:


                    return HorarioDocenteIntent.execute(
                        docente_id,
                        token
                    )


                return {
                    "result": True,
                    "message": "OK",
                    "data": "¿De qué docente deseas consultar el horario?"
                }

            # ==========================
            # CONSULTAR CONOCIMIENTO
            # ==========================

            if intent == "CONSULTAR_CONOCIMIENTO":

                return ConocimientoIntent.execute(
                    user_message,
                    token
                )


            # ==========================
            # RESPUESTA POR DEFECTO
            # ==========================

            return DefaultIntent.execute(
                chat_id,
                user_message
            )



        except Exception as e:


            HandleLogs.write_error(
                str(e)
            )


            return {
                "result": False,
                "message": str(e),
                "data": None
            }