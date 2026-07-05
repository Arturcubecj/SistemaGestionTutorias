import { useState, useEffect } from 'react';
import { obtenerTutorias, obtenerEstudiantes } from '../../lib/api';

// Convierte las tutorías reales del backend en los datos de los 3 reportes
function calcularReportes(tutorias, estudiantes) {
  const porDoc = {};
  for (const t of tutorias) {
    const clave = `${t.docente || 'Sin asignar'}|${t.asignatura}`;
    if (!porDoc[clave]) porDoc[clave] = { docente: t.docente || 'Sin asignar', asignatura: t.asignatura, atendidas: 0, confirmadas: 0, canceladas: 0, noAsistidas: 0 };
    if (t.tut_estado === 'ATENDIDA') porDoc[clave].atendidas++;
    else if (t.tut_estado === 'CONFIRMADA') porDoc[clave].confirmadas++;
    else if (t.tut_estado === 'CANCELADA') porDoc[clave].canceladas++;
    else if (t.tut_estado === 'NO_ASISTIDA') porDoc[clave].noAsistidas++;
  }
  const carreraDe = {};
  for (const e of estudiantes) carreraDe[`${e.est_nombres} ${e.est_apellidos}`] = e.car_name || '-';
  const porEst = {};
  for (const t of tutorias) {
    if (!porEst[t.estudiante]) porEst[t.estudiante] = { estudiante: t.estudiante, carrera: carreraDe[t.estudiante] || '-', tutorias: 0, ultima: '', docente: t.docente || 'Sin asignar' };
    porEst[t.estudiante].tutorias++;
    if (t.tut_fecha > porEst[t.estudiante].ultima) {
      porEst[t.estudiante].ultima = t.tut_fecha;
      porEst[t.estudiante].docente = t.docente || 'Sin asignar';
    }
  }
  const porTema: Record<string, { tema: string; asignatura: string; frecuencia: number; porcentaje: number }> = {};
  for (const t of tutorias) {
    const clave = `${t.tut_tema}|${t.asignatura}`;
    if (!porTema[clave]) porTema[clave] = { tema: t.tut_tema, asignatura: t.asignatura, frecuencia: 0, porcentaje: 0 };
    porTema[clave].frecuencia++;
  }
  const listaTemas = Object.values(porTema).sort((a, b) => b.frecuencia - a.frecuencia);
  const totalTemas = listaTemas.reduce((acc, t) => acc + t.frecuencia, 0) || 1;
  for (const t of listaTemas) t.porcentaje = Math.round((t.frecuencia / totalTemas) * 100);
  const stats = {
    total: tutorias.length,
    atendidas: tutorias.filter((t) => t.tut_estado === 'ATENDIDA').length,
    pendientes: tutorias.filter((t) => ['SOLICITADA', 'PENDIENTE', 'CONFIRMADA'].includes(t.tut_estado)).length,
    canceladas: tutorias.filter((t) => ['CANCELADA', 'NO_ASISTIDA'].includes(t.tut_estado)).length,
  };
  return { docentes: Object.values(porDoc), estudiantes: Object.values(porEst), temas: listaTemas, stats };
}

const tabs = [
  { id: 'docentes', label: 'Por Docente', icono: 'bi-person-badge' },
  { id: 'estudiantes', label: 'Estudiantes Atendidos', icono: 'bi-people' },
  { id: 'temas', label: 'Temas Recurrentes', icono: 'bi-tags' },
];

function exportarCSV(tabActiva, datosReporte) {
  const titulos = {
    docentes: 'Tutorías_por_Docente',
    estudiantes: 'Estudiantes_Atendidos',
    temas: 'Temas_Recurrentes',
  };
  const encabezados = {
    docentes: ['#', 'Docente', 'Asignatura', 'Atendidas', 'Confirmadas', 'Canceladas', 'No Asistidas', 'Total'],
    estudiantes: ['#', 'Estudiante', 'Carrera', 'Tutorías', 'Última Tutoría', 'Docente Asignado'],
    temas: ['#', 'Tema', 'Asignatura', 'Frecuencia', 'Porcentaje'],
  };
  const filas = {
    docentes: datosReporte.docentes.map((d, i) => [
      i + 1, d.docente, d.asignatura, d.atendidas, d.confirmadas, d.canceladas, d.noAsistidas,
      d.atendidas + d.confirmadas + d.canceladas + d.noAsistidas,
    ]),
    estudiantes: datosReporte.estudiantes.map((d, i) => [
      i + 1, d.estudiante, d.carrera, d.tutorias, d.ultima, d.docente,
    ]),
    temas: datosReporte.temas.map((d, i) => [
      i + 1, d.tema, d.asignatura, `${d.frecuencia} veces`, `${d.porcentaje}%`,
    ]),
  };
  const contenido = [
    encabezados[tabActiva].join(','),
    ...filas[tabActiva].map(f => f.map(v => `"${v}"`).join(',')),
  ].join('\n');
  const blob = new Blob([contenido], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${titulos[tabActiva]}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

function exportarPDFSimple(tabActiva, datosReporte) {
  const titulos = {
    docentes: 'Reporte de Tutorías por Docente',
    estudiantes: 'Reporte de Estudiantes Atendidos',
    temas: 'Reporte de Temas Académicos Recurrentes',
  };
  const encabezados = {
    docentes: ['#', 'Docente', 'Asignatura', 'Atendidas', 'Confirmadas', 'Canceladas', 'No Asistidas', 'Total'],
    estudiantes: ['#', 'Estudiante', 'Carrera', 'Tutorías', 'Última Tutoría', 'Docente Asignado'],
    temas: ['#', 'Tema', 'Asignatura', 'Frecuencia', 'Porcentaje'],
  };
  const filas = {
    docentes: datosReporte.docentes.map((d, i) => [
      i + 1, d.docente, d.asignatura, d.atendidas, d.confirmadas, d.canceladas, d.noAsistidas,
      d.atendidas + d.confirmadas + d.canceladas + d.noAsistidas,
    ]),
    estudiantes: datosReporte.estudiantes.map((d, i) => [
      i + 1, d.estudiante, d.carrera, d.tutorias, d.ultima, d.docente,
    ]),
    temas: datosReporte.temas.map((d, i) => [
      i + 1, d.tema, d.asignatura, `${d.frecuencia} veces`, `${d.porcentaje}%`,
    ]),
  };
  const filasTH = encabezados[tabActiva].map(h => `<th style="background:#1a1740;color:white;padding:8px 12px;text-align:left;font-size:12px;">${h}</th>`).join('');
  const filasTD = filas[tabActiva].map((f, i) =>
    `<tr style="background:${i % 2 === 0 ? '#f8fafc' : 'white'}">
      ${f.map(v => `<td style="padding:8px 12px;font-size:12px;color:#334155;border-bottom:1px solid #e2e8f0;">${v}</td>`).join('')}
    </tr>`
  ).join('');
  const html = `
    <html><head><title>${titulos[tabActiva]}</title></head>
    <body style="font-family:Arial,sans-serif;padding:30px;">
      <h2 style="color:#1a1740;margin-bottom:4px;">${titulos[tabActiva]}</h2>
      <p style="color:#64748b;font-size:13px;margin-bottom:20px;">Generado: ${new Date().toLocaleDateString('es-EC')}</p>
      <table style="width:100%;border-collapse:collapse;">
        <thead><tr>${filasTH}</tr></thead>
        <tbody>${filasTD}</tbody>
      </table>
    </body></html>
  `;
  const ventana = window.open('', '_blank');
  ventana.document.write(html);
  ventana.document.close();
  ventana.print();
}

export default function ReportesCoordinador({ onVolver }) {
  const [tabActiva, setTabActiva] = useState('docentes');
  const [busqueda, setBusqueda] = useState('');
  const [datosReporte, setDatosReporte] = useState({ docentes: [], estudiantes: [], temas: [], stats: { total: 0, atendidas: 0, pendientes: 0, canceladas: 0 } });

  useEffect(() => {
    (async () => {
      const [tuts, ests] = await Promise.all([obtenerTutorias(), obtenerEstudiantes()]);
      setDatosReporte(calcularReportes(tuts, ests));
    })();
  }, []);

  const handleTabChange = (id) => { setTabActiva(id); setBusqueda(''); };

  const tarjetas = [
    { label: 'Total Tutorías', valor: String(datosReporte.stats.total), icono: 'bi-calendar-check', colorClass: 'rpt-card-icon--indigo' },
    { label: 'Atendidas',      valor: String(datosReporte.stats.atendidas), icono: 'bi-check-circle',   colorClass: 'rpt-card-icon--green'  },
    { label: 'Pendientes',     valor: String(datosReporte.stats.pendientes), icono: 'bi-hourglass-split', colorClass: 'rpt-card-icon--amber'  },
    { label: 'Canceladas',     valor: String(datosReporte.stats.canceladas), icono: 'bi-x-circle',       colorClass: 'rpt-card-icon--red'    },
  ];

  return (
    <div>
      {/* Encabezado */}
      <div className="rpt-header">
        <div>
          <h2 className="rpt-title">Reportes</h2>
          <p className="rpt-subtitle">Estadísticas y reportes académicos del sistema de tutorías.</p>
        </div>
        <div className="rpt-header-actions">
          <button className="rpt-btn rpt-btn--green" onClick={() => exportarCSV(tabActiva, datosReporte)}>
            <i className="bi bi-file-earmark-excel"></i> Exportar CSV
          </button>
          <button className="rpt-btn rpt-btn--red" onClick={() => exportarPDFSimple(tabActiva, datosReporte)}>
            <i className="bi bi-file-earmark-pdf"></i> Exportar PDF
          </button>
          <button className="rpt-btn rpt-btn--outline" onClick={onVolver}>
            <i className="bi bi-arrow-left"></i> Volver
          </button>
        </div>
      </div>

      {/* Tarjetas resumen */}
      <div className="rpt-cards-grid">
        {tarjetas.map((c, i) => (
          <div key={i} className="rpt-card">
            <div className={`rpt-card-icon ${c.colorClass}`}>
              <i className={`bi ${c.icono}`}></i>
            </div>
            <div>
              <div className="rpt-card-valor">{c.valor}</div>
              <div className="rpt-card-label">{c.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="rpt-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id)}
            className={`rpt-tab-btn ${tabActiva === tab.id ? 'rpt-tab-btn--active' : ''}`}
          >
            <i className={`bi ${tab.icono}`}></i>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Buscador */}
      <div className="rpt-search-wrapper">
        <div className="rpt-search-box">
          <i className="bi bi-search"></i>
          <input
            type="text"
            placeholder="Buscar..."
            value={busqueda}
            onChange={e => setBusqueda(e.target.value)}
            className="rpt-search-input"
          />
          {busqueda && (
            <i className="bi bi-x rpt-search-clear" onClick={() => setBusqueda('')}></i>
          )}
        </div>
      </div>

      {/* Contenido por tab */}
      {tabActiva === 'docentes'     && <TablaDocentes    datos={datosReporte.docentes}    busqueda={busqueda} />}
      {tabActiva === 'estudiantes'  && <TablaEstudiantes datos={datosReporte.estudiantes}  busqueda={busqueda} />}
      {tabActiva === 'temas'        && <TablaTemas       datos={datosReporte.temas}      busqueda={busqueda} />}
    </div>
  );
}

function TablaDocentes({ datos, busqueda }) {
  const filtrados = datos.filter(d =>
    d.docente.toLowerCase().includes(busqueda.toLowerCase()) ||
    d.asignatura.toLowerCase().includes(busqueda.toLowerCase())
  );
  return (
    <div className="rpt-table-wrapper">
      <table className="rpt-table">
        <thead>
          <tr className="rpt-table-head-row">
            {['#', 'Docente', 'Asignatura', 'Atendidas', 'Confirmadas', 'Canceladas', 'No Asistidas', 'Total'].map(h => (
              <th key={h} className="rpt-th">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtrados.length > 0 ? filtrados.map((d, i) => (
            <tr key={i} className="rpt-tr">
              <td className="rpt-td">{i + 1}</td>
              <td className="rpt-td rpt-td--bold">{d.docente}</td>
              <td className="rpt-td rpt-td--muted">{d.asignatura}</td>
              <td className="rpt-td"><span className="rpt-num rpt-num--green">{d.atendidas}</span></td>
              <td className="rpt-td"><span className="rpt-num rpt-num--blue">{d.confirmadas}</span></td>
              <td className="rpt-td"><span className="rpt-num rpt-num--red">{d.canceladas}</span></td>
              <td className="rpt-td"><span className="rpt-num rpt-num--slate">{d.noAsistidas}</span></td>
              <td className="rpt-td"><span className="rpt-num rpt-num--dark">{d.atendidas + d.confirmadas + d.canceladas + d.noAsistidas}</span></td>
            </tr>
          )) : (
            <tr><td colSpan={8} className="rpt-empty">No se encontraron resultados.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function TablaEstudiantes({ datos, busqueda }) {
  const filtrados = datos.filter(d =>
    d.estudiante.toLowerCase().includes(busqueda.toLowerCase()) ||
    d.carrera.toLowerCase().includes(busqueda.toLowerCase()) ||
    d.docente.toLowerCase().includes(busqueda.toLowerCase())
  );
  return (
    <div className="rpt-table-wrapper">
      <table className="rpt-table">
        <thead>
          <tr className="rpt-table-head-row">
            {['#', 'Estudiante', 'Carrera', 'Tutorías', 'Última Tutoría', 'Docente Asignado'].map(h => (
              <th key={h} className="rpt-th">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtrados.length > 0 ? filtrados.map((d, i) => (
            <tr key={i} className="rpt-tr">
              <td className="rpt-td">{i + 1}</td>
              <td className="rpt-td rpt-td--bold">{d.estudiante}</td>
              <td className="rpt-td rpt-td--muted">{d.carrera}</td>
              <td className="rpt-td">
                <span className="rpt-badge rpt-badge--violet">{d.tutorias}</span>
              </td>
              <td className="rpt-td">{d.ultima}</td>
              <td className="rpt-td">{d.docente}</td>
            </tr>
          )) : (
            <tr><td colSpan={6} className="rpt-empty">No se encontraron resultados.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function TablaTemas({ datos, busqueda }) {
  const filtrados = datos.filter(d =>
    d.tema.toLowerCase().includes(busqueda.toLowerCase()) ||
    d.asignatura.toLowerCase().includes(busqueda.toLowerCase())
  );
  return (
    <div className="rpt-table-wrapper">
      <table className="rpt-table">
        <thead>
          <tr className="rpt-table-head-row">
            {['#', 'Tema', 'Asignatura', 'Frecuencia', 'Porcentaje'].map(h => (
              <th key={h} className="rpt-th">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {filtrados.length > 0 ? filtrados.map((d, i) => (
            <tr key={i} className="rpt-tr">
              <td className="rpt-td">{i + 1}</td>
              <td className="rpt-td rpt-td--bold">{d.tema}</td>
              <td className="rpt-td rpt-td--muted">{d.asignatura}</td>
              <td className="rpt-td">
                <span className="rpt-badge rpt-badge--blue">{d.frecuencia} veces</span>
              </td>
              <td className="rpt-td">
                <div className="rpt-bar-wrapper">
                  <div className="rpt-bar-track">
                    <div className="rpt-bar-fill" style={{ width: `${d.porcentaje}%` }}></div>
                  </div>
                  <span className="rpt-bar-label">{d.porcentaje}%</span>
                </div>
              </td>
            </tr>
          )) : (
            <tr><td colSpan={5} className="rpt-empty">No se encontraron resultados.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}