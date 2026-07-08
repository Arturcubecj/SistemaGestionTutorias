from src.utils.general.logs import HandleLogs
from src.utils.database.connection_db import DataBaseHandle
from src.utils.general.response import internal_response


class ConocimientoComponent:

    @staticmethod
    def buscarConocimiento(pregunta):

        result = False
        data = None
        message = None

        try:

            sql = """
                SELECT
                    con_respuesta,

                    (
                        SELECT COUNT(*)
                        FROM unnest(
                            string_to_array(
                                LOWER(con_palabras_clave),
                                ','
                            )
                        ) palabra
                        WHERE 
                            LOWER(%s) LIKE '%%' || trim(palabra) || '%%'
                            OR
                            trim(palabra) LIKE '%%' || LOWER(%s) || '%%'
                    ) AS coincidencias

                FROM dawa.tb_conocimiento_ia

                WHERE con_state = TRUE

                ORDER BY 
                    coincidencias DESC,
                    con_id DESC

                LIMIT 1;
            """

            record = (
                pregunta.lower(),
                pregunta.lower()
            )

            print("PREGUNTA:")
            print(record)

            result_query = DataBaseHandle.getRecords(
                sql,
                1,
                record
            )

            print("RESULTADO:")
            print(result_query)


            if result_query["result"]:

                result = True

                if result_query["data"]:

                    data = result_query["data"]["con_respuesta"]

                else:

                    data = None

            else:

                message = result_query["message"]


        except Exception as err:

            HandleLogs.write_error(str(err))
            message = str(err)


        return internal_response(
            result,
            data,
            message
        )