from ..Services.facultad_service import FacultadService
from ..Services.carrera_service import CarreraService
from ..Services.asignatura_service import AsignaturaService
from ..Services.periodo_service import PeriodoService
from ..Services.docente_service import DocenteService
from ..Services.estudiante_service import EstudianteService
from ..Services.paralelo_service import ParaleloService
from ..Services.horario_service import HorarioService
from ..Services.dashboard_service import DashboardService
from ..Services.reporte_service import ReporteService
from ..Services.conocimiento_service import ConocimientoService
def load_routes(api):
    # ADM-R01: Gestión de facultades
    api.add_resource(FacultadService, '/academico/facultad')
    # ADM-R02: Gestión de carreras
    api.add_resource(CarreraService, '/academico/carrera')
    # ADM-R03: Gestión de asignaturas
    api.add_resource(AsignaturaService, '/academico/asignatura')
    # ADM-R04: Gestión de periodos académicos
    api.add_resource(PeriodoService, '/academico/periodo')
    # ADM-R05: Gestión de docentes
    api.add_resource(DocenteService, '/academico/docente')
    # ADM-R06: Gestión de estudiantes
    api.add_resource(EstudianteService, '/academico/estudiante')
    # ADM-R07: Gestión de paralelos o cursos
    api.add_resource(ParaleloService, '/academico/paralelo')
    # ADM-R08: Parametrización de horarios de atención
    api.add_resource(HorarioService, '/academico/horario')
    # ADM-R09: Dashboard administrativo
    api.add_resource(DashboardService, '/academico/dashboard')
    # ADM-R10: Reporte de docentes, estudiantes y tutorías
    api.add_resource(ReporteService, '/academico/reporte')
    # IA-R06: Base de conocimiento institucional
    api.add_resource(ConocimientoService, '/ia/conocimiento')
