from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response
from ..Components.auditoria_component import AuditoriaComponent
from ..Components.jwt_component import JwtComponent

class LogoutComponent:

    # SEG-R07: Cierre de sesión y control de tokens
    @staticmethod
    def logout(p_token):
        result = False
        data = None
        message = None

        try:
            usuario = JwtComponent.token_username(p_token)

            sql = """
                INSERT INTO dawa.tb_token_revocado (tok_token, tok_usuario)
                VALUES (%s, %s);
            """
            record = (p_token, usuario)

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
                AuditoriaComponent.registrarAcceso(usuario, 'LOGOUT', True, 'Cierre de sesión')
            else:
                message = "Error al cerrar sesión: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al cerrar sesión: " + str(err))
            message = "Error al cerrar sesión: " + str(err)

        return internal_response(result, data, message)
