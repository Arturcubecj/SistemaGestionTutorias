from datetime import datetime, timedelta
import jwt
import pytz

from ws_academico.src.utils.general.config import Parametros
from ws_academico.src.utils.general.logs import HandleLogs

class JwtComponent:
    # Metodo para crear o generar un token
    @staticmethod
    def token_generate(p_user):
        respuesta = None
        try:
            timezone = pytz.timezone('America/Guayaquil')
            payload = {
                'iat': datetime.now(tz=timezone),
                'exp': datetime.now(tz=timezone) + timedelta(minutes=int(Parametros.jwt_time_end)),
                'username': p_user
            }
            # llamo al metodo de jwt para generar el token
            respuesta = jwt.encode(payload, Parametros.secret_jwt, 'HS256')
            HandleLogs.write_log("Token Generado para el usuario -> " + str(p_user))

        except Exception as err:
            HandleLogs.write_error("Ocurrio un error al generar el token " + err.__str__())

        return respuesta

    # Metodo para validar token
    @staticmethod
    def token_validate(p_token):
        respuesta = False
        try:
            resp_jwt = jwt.decode(p_token, Parametros.secret_jwt, algorithms=['HS256'])
            if resp_jwt is not None:
                respuesta = True

        except jwt.ExpiredSignatureError:
            HandleLogs.write_error("Token expirado")
        except jwt.DecodeError:
            HandleLogs.write_error("Token decodificacion no valida")
        except Exception as err:
            HandleLogs.write_error("Error al validar el token -> " + err.__str__())

        return respuesta

    # Metodo para obtener el usuario desde el token
    @staticmethod
    def token_username(p_token):
        respuesta = None
        try:
            resp_jwt = jwt.decode(p_token, Parametros.secret_jwt, algorithms=['HS256'])
            if resp_jwt is not None:
                respuesta = resp_jwt['username']
        except Exception as err:
            HandleLogs.write_error("Error al leer el token -> " + err.__str__())

        return respuesta
