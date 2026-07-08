import ollama
import json


class IntentComponent:

    @staticmethod
    def detect_intent(message):

        prompt = """
Eres un clasificador de intenciones para un sistema universitario de gestión de tutorías.

Tu única función es clasificar la pregunta del usuario.

REGLAS IMPORTANTES:
- NO expliques.
- NO respondas la pregunta.
- NO agregues texto adicional.
- Devuelve ÚNICAMENTE un JSON válido.


Intenciones disponibles:


SALUDO:
Usar cuando el usuario saluda.

Ejemplos:
- Hola
- Buenas tardes
- Buenos días
- Hola asistente
- Hey


CONSULTAR_CARRERA:
Usar SOLO cuando el usuario pregunta información sobre su carrera actual.

Ejemplos:
- ¿Qué carrera estudio?
- ¿Cuál es mi carrera?
- ¿A qué carrera pertenezco?
- Dime mi carrera


CONSULTAR_TUTORIAS:
Usar SOLO cuando el usuario quiere consultar sus tutorías existentes.

Ejemplos:
- ¿Qué tutorías tengo?
- Muéstrame mis tutorías
- ¿Tengo tutorías registradas?
- Consulta mi historial de tutorías
- Dame mis tutorías pendientes


SOLICITAR_TUTORIA:
Usar cuando el usuario quiere crear, pedir, registrar o saber cómo solicitar una nueva tutoría.

Ejemplos:
- ¿Cómo solicito una tutoría?
- Quiero pedir una tutoría
- Necesito crear una tutoría
- ¿Dónde puedo agendar una tutoría?
- Quiero registrar una tutoría


CONSULTAR_DOCENTE_ASIGNATURA:
Usar cuando el usuario desea conocer qué docentes dictan una asignatura o quiere que se le recomiende un docente para una materia.

Ejemplos:
- ¿Qué docente dicta Base de Datos?
- ¿Qué docentes dictan Base de Datos Avanzadas?
- ¿Quién da Programación Orientada a Objetos?
- Recomiéndame un profesor para POO
- ¿Qué profesores hay para Desarrollo Web?
- ¿Quién imparte Matemáticas?
- ¿Qué docente me recomiendas para Base de Datos?
- ¿Quién enseña Programación Orientada a Objetos?


CONSULTAR_HORARIO_DOCENTE:
Usar cuando el usuario desea conocer el horario de un docente específico.

Ejemplos:
- ¿Cuál es el horario de Lucía Morales Andrade?
- Muéstrame el horario del profesor Juan Pérez
- ¿Qué horarios tiene el docente Carlos Gómez?
- ¿Cuándo atiende Lucía Morales?
- ¿Qué clases tiene este docente?
- Dame el horario de mi profesor de Base de Datos

CONSULTAR_CONOCIMIENTO:
Usar cuando el usuario hace preguntas sobre reglamentos, políticas, manuales, preguntas frecuentes o funcionamiento del sistema de tutorías.

Ejemplos:
- ¿Cómo cancelo mi tutoría?
- ¿Qué pasa si no asisto?
- ¿Cuántas tutorías puedo solicitar?
- ¿Cómo sé si mi tutoría fue confirmada?
- ¿Cuál es el horario de atención?
- ¿Qué dice el reglamento?
- ¿Cómo funciona el sistema?
- ¿Puedo cancelar una tutoría?

OTRO:
Usar cuando la pregunta no corresponde a ninguna intención anterior.

Ejemplos:
- ¿Qué es una tutoría?
- Explícame qué son las tutorías
- ¿Qué servicios ofrece el sistema?
- Muchas gracias
- Necesito ayuda
- ¿Cuál es el clima?
- Cuéntame un chiste


Formato obligatorio de respuesta:

{
    "intent": "NOMBRE_INTENCION"
}


Si no estás seguro:

{
    "intent": "OTRO"
}


Pregunta del usuario:
"""

        response = ollama.chat(
            model="llama3.2:3b",
            messages=[
                {
                    "role": "system",
                    "content": prompt
                },
                {
                    "role": "user",
                    "content": message
                }
            ],
            options={
                "temperature": 0,
                "num_predict": 50
            }
        )

        resultado = response["message"]["content"].strip()

        try:

            intent_result = json.loads(resultado)

            intents_validos = [
                "CONSULTAR_TUTORIAS",
                "CONSULTAR_CARRERA",
                "SOLICITAR_TUTORIA",
                "CONSULTAR_DOCENTE_ASIGNATURA",
                "CONSULTAR_HORARIO_DOCENTE",
                "CONSULTAR_CONOCIMIENTO",
                "SALUDO",
                "OTRO"
            ]

            if intent_result.get("intent") in intents_validos:
                return intent_result

        except Exception:
            pass

        return {
            "intent": "OTRO"
        }