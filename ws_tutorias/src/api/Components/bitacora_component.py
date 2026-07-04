from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class BitacoraComponent:

    # TUT-R06: Registro de bitácora de atención
    # Regla de negocio: toda atención realizada deberá registrar una bitácora
    @staticmethod
    def crearBitacora(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                INSERT INTO dawa.tb_bitacora (bit_tutoria_id, bit_observaciones, bit_recomendaciones,
                                              bit_requiere_seguimiento, bit_created_by)
                VALUES (%s, %s, %s, %s, %s);
            """
            record = (p_data['bit_tutoria_id'], p_data['bit_observaciones'],
                      p_data.get('bit_recomendaciones'), p_data.get('bit_requiere_seguimiento', False),
                      p_data['bit_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al registrar la bitácora: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al registrar la bitácora: " + str(err))
            message = "Error al registrar la bitácora: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def getBitacoras(p_tutoria_id=None, p_docente_id=None):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT bit_id, bit_tutoria_id, tut_tema,
                       est_nombres || ' ' || est_apellidos AS estudiante,
                       doc_nombres || ' ' || doc_apellidos AS docente,
                       bit_observaciones, bit_recomendaciones, bit_requiere_seguimiento,
                       TO_CHAR(bit_created_date, 'YYYY-MM-DD HH24:MI') bit_created_date
                FROM dawa.tb_bitacora
                INNER JOIN dawa.tb_tutoria ON bit_tutoria_id = tut_id
                INNER JOIN dawa.tb_estudiante ON tut_estudiante_id = est_id
                LEFT JOIN dawa.tb_docente ON tut_docente_id = doc_id
                WHERE bit_state = true
            """
            record = []
            if p_tutoria_id:
                sql += " AND bit_tutoria_id = %s"
                record.append(p_tutoria_id)
            if p_docente_id:
                sql += " AND tut_docente_id = %s"
                record.append(p_docente_id)
            sql += " ORDER BY bit_created_date DESC;"

            result_query = DataBaseHandle.getRecords(sql, 0, tuple(record))

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener bitácoras: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener bitácoras: " + str(err))
            message = "Error al obtener bitácoras: " + str(err)

        return internal_response(result, data, message)
