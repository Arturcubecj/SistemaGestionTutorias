from src.utils.http_client import HttpClient


class EntityComponent:


    @staticmethod
    def extraer_asignatura(texto, token):

        response = HttpClient.get(
            "http://127.0.0.1:1002/academico/asignatura",
            headers={
                "tokenapp": token
            }
        )


        if not response or not response.get("result"):
            return None


        asignaturas = response.get("data", [])


        texto = texto.lower()


        for asignatura in asignaturas:

            nombre = asignatura.get("asi_name")


            if nombre and nombre.lower() in texto:

                return nombre


        return None



    @staticmethod
    def extraer_docente(texto, token):

        response = HttpClient.get(
            "http://127.0.0.1:1002/academico/docente",
            headers={
                "tokenapp": token
            }
        )


        if not response or not response.get("result"):
            return None


        docentes = response.get("data", [])


        # Si la API devuelve un solo docente
        if isinstance(docentes, dict):
            docentes = [docentes]


        texto = texto.lower()


        for docente in docentes:


            nombres = docente.get(
                "doc_nombres",
                ""
            ).lower()


            apellidos = docente.get(
                "doc_apellidos",
                ""
            ).lower()


            nombre_completo = (
                nombres + " " + apellidos
            )


            # 1. Coincidencia nombre completo
            if nombre_completo in texto:

                return docente.get("doc_id")


            # 2. Coincidencia por nombre
            if nombres in texto:

                return docente.get("doc_id")


            # 3. Coincidencia por apellido
            if apellidos in texto:

                return docente.get("doc_id")


            # 4. Coincidencia por partes del apellido
            partes_apellido = apellidos.split()

            for parte in partes_apellido:

                if len(parte) > 3 and parte in texto:

                    return docente.get("doc_id")


        return None