from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response
from ..Components.auditoria_component import AuditoriaComponent

class PasswordComponent:

    # SEG-R05: Cambio de contraseña validando la contraseña actual
    @staticmethod
    def cambiarPassword(p_login, p_password_actual, p_password_nueva):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT count(*) as valor
                FROM dawa.tb_user
                WHERE usr_login = %s
                AND usr_password = %s
                AND usr_state = true;
            """
            record = (p_login, p_password_actual)
            result_check = DataBaseHandle.getRecords(sql, 1, record)

            if result_check['result'] and result_check['data']['valor'] > 0:
                sql_update = """
                    UPDATE dawa.tb_user
                    SET usr_password = %s,
                        usr_modified_by = %s,
                        usr_modified_date = NOW()
                    WHERE usr_login = %s;
                """
                record_update = (p_password_nueva, p_login, p_login)
                result_update = DataBaseHandle.ExecuteNonQuery(sql_update, record_update)

                if result_update['result']:
                    data = result_update['data']
                    result = True
                    AuditoriaComponent.registrarAcceso(p_login, 'CAMBIO_PASSWORD', True, 'Cambio de contraseña')
                else:
                    message = "Error al actualizar la contraseña: " + str(result_update['message'])
            else:
                message = "La contraseña actual no es correcta"
                AuditoriaComponent.registrarAcceso(p_login, 'CAMBIO_PASSWORD', False, 'Contraseña actual incorrecta')

        except Exception as err:
            HandleLogs.write_error("Error al cambiar la contraseña: " + str(err))
            message = "Error al cambiar la contraseña: " + str(err)

        return internal_response(result, data, message)

    # SEG-R05: Recuperación de contraseña (restablece una temporal validando el correo)
    @staticmethod
    def recuperarPassword(p_login, p_mail, p_password_temporal):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT count(*) as valor
                FROM dawa.tb_user
                WHERE usr_login = %s
                AND usr_mail = %s
                AND usr_state = true;
            """
            record = (p_login, p_mail)
            result_check = DataBaseHandle.getRecords(sql, 1, record)

            if result_check['result'] and result_check['data']['valor'] > 0:
                sql_update = """
                    UPDATE dawa.tb_user
                    SET usr_password = %s,
                        usr_modified_by = 'sistema',
                        usr_modified_date = NOW()
                    WHERE usr_login = %s;
                """
                record_update = (p_password_temporal, p_login)
                result_update = DataBaseHandle.ExecuteNonQuery(sql_update, record_update)

                if result_update['result']:
                    data = result_update['data']
                    result = True
                    AuditoriaComponent.registrarAcceso(p_login, 'RECUPERAR_PASSWORD', True, 'Recuperación de contraseña')
                else:
                    message = "Error al restablecer la contraseña: " + str(result_update['message'])
            else:
                message = "Los datos no corresponden a un usuario registrado"

        except Exception as err:
            HandleLogs.write_error("Error al recuperar la contraseña: " + str(err))
            message = "Error al recuperar la contraseña: " + str(err)

        return internal_response(result, data, message)
