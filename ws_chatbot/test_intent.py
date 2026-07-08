from src.api.Components.intent_component import IntentComponent


preguntas = [
    "¿Qué tutoría tengo programada?",
    "¿En qué carrera estoy?",
    "Hola buenas tardes",
    "Qué películas recomiendas"
]


for p in preguntas:

    resultado = IntentComponent.detect_intent(p)

    print(p)
    print(resultado)
    print("----------------")