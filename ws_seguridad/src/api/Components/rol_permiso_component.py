from ...utils.database.connection_db import DataBaseHandle
from ...utils.general.logs import HandleLogs
from ...utils.general.response import internal_response

class RolPermisoComponent:

    # SEG-R06: Gestión de permisos por rol
    @staticmethod
    def getPermisosByRol(p_rol_id):
        result = False
        data = None
        message = None

        try:
            sql = """
                SELECT rpe_id, rpe_rol_id, rol_name, rpe_permiso_id, per_name, per_modulo
                FROM dawa.tb_rol_permiso
                INNER JOIN dawa.tb_rol ON rpe_rol_id = rol_id
                INNER JOIN dawa.tb_permiso ON rpe_permiso_id = per_id
                WHERE rpe_rol_id = %s
                AND rpe_state = true;
            """
            record = (p_rol_id,)
            result_query = DataBaseHandle.getRecords(sql, 0, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al obtener permisos del rol: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al obtener permisos del rol: " + str(err))
            message = "Error al obtener permisos del rol: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def asignarPermiso(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                INSERT INTO dawa.tb_rol_permiso (rpe_rol_id, rpe_permiso_id, rpe_created_by)
                VALUES (%s, %s, %s);
            """
            record = (p_data['rpe_rol_id'], p_data['rpe_permiso_id'], p_data['rpe_created_by'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al asignar el permiso: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al asignar el permiso: " + str(err))
            message = "Error al asignar el permiso: " + str(err)

        return internal_response(result, data, message)

    @staticmethod
    def quitarPermiso(p_data):
        result = False
        data = None
        message = None

        try:
            sql = """
                UPDATE dawa.tb_rol_permiso
                SET rpe_state = false,
                    rpe_deleted_by = %s,
                    rpe_deleted_date = NOW()
                WHERE rpe_id = %s;
            """
            record = (p_data['rpe_deleted_by'], p_data['rpe_id'])

            result_query = DataBaseHandle.ExecuteNonQuery(sql, record)

            if result_query['result']:
                data = result_query['data']
                result = True
            else:
                message = "Error al quitar el permiso: " + str(result_query['message'])

        except Exception as err:
            HandleLogs.write_error("Error al quitar el permiso: " + str(err))
            message = "Error al quitar el permiso: " + str(err)

        return internal_response(result, data, message)
