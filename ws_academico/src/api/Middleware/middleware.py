from ..Components.jwt_component import JwtComponent
from functools import wraps
from flask import request
from ws_academico.src.utils.general.response import response_unauthorize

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
                return f(*args, **kwargs)
            return decorated_function
        return decorator
