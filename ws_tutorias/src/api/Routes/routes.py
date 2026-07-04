from ..Services.solicitud_service import SolicitudService
from ..Services.disponibilidad_service import DisponibilidadService
from ..Services.asignacion_service import AsignacionService
from ..Services.estado_service import EstadoService
from ..Services.asistencia_service import AsistenciaService
from ..Services.bitacora_service import BitacoraService
from ..Services.seguimiento_service import SeguimientoService
from ..Services.reporte_tutoria_service import ReporteTutoriaService
from ..Services.notificacion_service import NotificacionService

def load_routes(api):
    # TUT-R01: Registro y listado de solicitudes de tutoría
    api.add_resource(SolicitudService, '/tutoria/solicitud')
    # TUT-R02: Validación de disponibilidad docente
    api.add_resource(DisponibilidadService, '/tutoria/disponibilidad')
    # TUT-R03: Asignación de tutorías a docentes
    api.add_resource(AsignacionService, '/tutoria/asignar')
    # TUT-R04 / TUT-R07: Confirmación, cancelación y gestión de estados
    api.add_resource(EstadoService, '/tutoria/estado')
    # TUT-R05: Registro de asistencia del estudiante
    api.add_resource(AsistenciaService, '/tutoria/asistencia')
    # TUT-R06: Registro de bitácora de atención
    api.add_resource(BitacoraService, '/tutoria/bitacora')
    # TUT-R08: Seguimiento de casos académicos
    api.add_resource(SeguimientoService, '/tutoria/seguimiento')
    # TUT-R09 / R10 / R11: Reportes de tutorías
    api.add_resource(ReporteTutoriaService, '/tutoria/reporte')
    # TUT-R12: Notificaciones internas
    api.add_resource(NotificacionService, '/tutoria/notificacion')
