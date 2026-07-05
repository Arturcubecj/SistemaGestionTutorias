# importar las dependecias necesarias
from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response
from ..Components.jwt_component import JwtComponent
from ..Components.auditoria_component import AuditoriaComponent

class loginComponent():

    @staticmethod
    def login(p_user, p_password):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT count(*) as valor
                FROM dawa.tb_user
                WHERE usr_login = %s
                AND usr_password = %s
                AND usr_state = True
            """

            record = (p_user, p_password)

            # llamar al metodo de la clase Base de Datos que ejecuta el SQL
            result_login = DataBaseHandle.getRecords(sql, 1, record)

            if result_login['result']:
                if result_login['data']['valor'] > 0:
                    #Llamar a la funcion que me genera un token
                    token = JwtComponent.token_generate(p_user)
                    if token is not None:
                        #llamar a la funcion que me devuelve los roles
                        get_roles = loginComponent.getRolesUser(p_user)
                        if get_roles['result']:
                            #obtener datos basicos del usuario
                            get_user = loginComponent.getUserData(p_user)
                            result = True
                            data = {
                                'token': token,
                                'user': get_user['data'],
                                'roles': get_roles['data']
                            }
                            # Registrar auditoria de acceso exitoso
                            AuditoriaComponent.registrarAcceso(p_user, 'LOGIN', True, 'Acceso exitoso')
                        else:
                            message = get_roles['message']
                    else:
                        message = "Error al generar el token"
                else:
                    message = "Credenciales no válidas"
                    AuditoriaComponent.registrarAcceso(p_user, 'LOGIN', False, 'Credenciales no válidas')
            else:
                message = "Credenciales no válidas"

        except Exception as err:
            HandleLogs.write_error(err)
            message = "Error en Login -> " + str(err)

        return internal_response(result, data, message)


    @staticmethod
    def getRolesUser(p_user):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT rol_id, rol_name, rol_description
                FROM dawa.tb_rol
                INNER JOIN dawa.tb_user_rol ON uro_rol_id = rol_id
                INNER JOIN dawa.tb_user ON uro_user_id = usr_id
                WHERE usr_login = %s
                AND rol_state = true AND uro_state = true
                ORDER BY uro_id DESC
            """

            record = (p_user,)

            result_rol = DataBaseHandle.getRecords(sql, 0, record)

            if result_rol['result']:
                data = result_rol['data']
                result = True
            else:
                message = result_rol['message']

        except Exception as err:
            HandleLogs.write_error(err)
            message = "Error al obtener listado de roles para usuario -> " + err.__str__()

        return internal_response(result, data, message)


    @staticmethod
    def getUserData(p_user):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT usr_id, usr_login, usr_name, usr_mail
                FROM dawa.tb_user
                WHERE usr_login = %s
                AND usr_state = true
            """
            record = (p_user,)
            result_user = DataBaseHandle.getRecords(sql, 1, record)

            if result_user['result']:
                data = result_user['data']
                result = True
            else:
                message = result_user['message']

        except Exception as err:
            HandleLogs.write_error(err)
            message = "Error al obtener datos del usuario -> " + err.__str__()

        return internal_response(result, data, message)
