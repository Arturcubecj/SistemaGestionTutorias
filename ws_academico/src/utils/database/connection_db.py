#Permitir conectarme a una base de datos PostgreSQL
import psycopg2
import psycopg2.extras
from psycopg2.extras import RealDictCursor

from ..general.config import Parametros
from ..general.logs import HandleLogs
from ..general.response import internal_response

"""
def conn_db():
    return psycopg2.connect(host=Parametros.db_host,
                            port=int(Parametros.db_port),
                            user=Parametros.db_user,
                            password=Parametros.db_pass,
                            database=Parametros.db_name,
                            cursor_factory=RealDictCursor)"""

def conn_db():
    return psycopg2.connect(
        host=Parametros.db_host,
        port=int(Parametros.db_port),
        user=Parametros.db_user,
        password=Parametros.db_pass,
        database=Parametros.db_name,
        cursor_factory=RealDictCursor,
        options='-c client_encoding=UTF8'
    )

class DataBaseHandle:
    # Nuestros Metodos para ejecutar sentencias.
    # ejecuta metodos de tipo select
    @staticmethod
    def getRecords(query, tamanio, record=()):
        result = False
        message = None
        data = None
        conn = None
        cursor = None

        try:
            conn = conn_db()
            cursor = conn.cursor()

            if record:
                cursor.execute(query, record)
            else:
                cursor.execute(query)

            # tamanio es 0 todos, 1 solo uno, > 1 n registros
            if tamanio < 0:
                raise ValueError("tamanio must be 0 or a positive integer")
            if tamanio == 0:
                data = cursor.fetchall()
            elif tamanio == 1:
                data = cursor.fetchone()
            else:
                data = cursor.fetchmany(tamanio)

            result = True
        except Exception as ex:
            HandleLogs.write_error(ex)
            message = str(ex)
        finally:
            if cursor is not None:
                cursor.close()
            if conn is not None:
                conn.close()

        return internal_response(result, data, message)

    # ejecuta metodos de tipo INSERT-UPDATE-DELETE
    @staticmethod
    def ExecuteNonQuery(query, record=()):
        result = False
        message = None
        data = None
        conn = None
        cursor = None

        try:
            conn = conn_db()
            cursor = conn.cursor()

            if record:
                cursor.execute(query, record)
            else:
                cursor.execute(query)

            if query.strip().upper().startswith("INSERT"):
                try:
                    cursor.execute("SELECT LASTVAL()")
                    data = cursor.fetchone()["lastval"]
                except Exception:
                    data = 0
            else:
                data = cursor.rowcount

            conn.commit()
            result = True
        except Exception as ex:
            if conn is not None:
                conn.rollback()
            HandleLogs.write_error(ex)
            message = str(ex)
        finally:
            if cursor is not None:
                cursor.close()
            if conn is not None:
                conn.close()

        return internal_response(result, data, message)
