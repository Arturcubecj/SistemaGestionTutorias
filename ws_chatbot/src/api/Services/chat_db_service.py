from src.utils.database.connection_db import DataBaseHandle


class ChatDBService:

    @staticmethod
    def crear_chat(estudiante_id, titulo="Nuevo chat"):

        query = """
            INSERT INTO dawa.tb_chat
            (
                chat_estudiante_id,
                chat_titulo
            )
            VALUES
            (
                %s,
                %s
            )
        """

        return DataBaseHandle.ExecuteNonQuery(
            query,
            (
                estudiante_id,
                titulo
            )
        )


    @staticmethod
    def obtener_chats(estudiante_id):

        query = """
            SELECT
                chat_id,
                chat_titulo,
                chat_fecha_creacion,
                chat_fecha_actualizacion
            FROM dawa.tb_chat
            WHERE chat_estado = TRUE
            AND chat_estudiante_id = %s
            ORDER BY chat_fecha_actualizacion DESC;
        """

        return DataBaseHandle.getRecords(
            query,
            0,
            (
                estudiante_id,
            )
        )


    @staticmethod
    def obtener_mensajes(chat_id):

        query = """
            SELECT
                mensaje_id,
                mensaje_rol,
                mensaje_contenido,
                mensaje_fecha
            FROM dawa.tb_chat_mensaje
            WHERE mensaje_chat_id = %s
            ORDER BY mensaje_fecha ASC;
        """

        return DataBaseHandle.getRecords(
            query,
            0,
            (
                chat_id,
            )
        )


    @staticmethod
    def guardar_mensaje(chat_id, rol, mensaje):

        query = """
            INSERT INTO dawa.tb_chat_mensaje
            (
                mensaje_chat_id,
                mensaje_rol,
                mensaje_contenido
            )
            VALUES
            (
                %s,
                %s,
                %s
            );
        """

        return DataBaseHandle.ExecuteNonQuery(
            query,
            (
                chat_id,
                rol,
                mensaje
            )
        )