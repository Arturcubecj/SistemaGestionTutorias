from ..Components.jwt_component import JwtComponent
from functools import wraps
from flask import request
from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.response import response_unauthorize

class Middleware:
    @staticmethod
    def validateToken():
        def decorator(f):
            @wraps(f)
            def decorated_function(*args, **kwargs):
                #Obtener el token
                token = request.headers.get('tokenapp')
                if not token:
                    return response_unauthorize("Token Required")
                if not JwtComponent.token_validate(token):
                    return response_unauthorize("Token Invalid")

                # Validar que el token no haya sido revocado (logout)
                sql = "SELECT count(*) as valor FROM dawa.tb_token_revocado WHERE tok_token = %s"
                revocado = DataBaseHandle.getRecords(sql, 1, (token,))
                if revocado['result'] and revocado['data']['valor'] > 0:
                    return response_unauthorize("Token Revocado")
                return f(*args, **kwargs)
            return decorated_function
        return decorator
