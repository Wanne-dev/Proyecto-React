import CardAccion from './CardAccion';

interface AlertasProps {
  onEscanear: () => void;
  onBloquear: () => void;
  onReportar: () => void;
}

const alertasFalsas = [
  { tipo: 'Compra sospechosa', desc: 'Transacción de $1,850 en Miami, FL — fuera del patrón habitual', monto: '$1,850', nivel: 'alto',  icon: '⚠️' },
  { tipo: 'Múltiples intentos', desc: 'Se detectaron 7 intentos de compra fallidos en 5 minutos', monto: '$450',   nivel: 'medio', icon: '⚠️' },
  { tipo: 'Ubicación inusual', desc: 'Uso de tarjeta en Tokio, Japón — titular registrado en Bogotá', monto: '$320',   nivel: 'alto',  icon: '⚠️' },
  { tipo: 'Compra nocturna', desc: 'Transacción a las 3:47 AM por un monto mayor al habitual', monto: '$680',   nivel: 'bajo',  icon: '⚠️' },
];

const coloresNivel: Record<string, string> = {
  alto:  '#FEF2F2',
  medio: '#FFFBEB',
  bajo:  '#EFF6FF',
};

const Alertas = ({ onEscanear, onBloquear, onReportar }: AlertasProps) => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title"> Alertas Antifraude</h1>
        <p className="page-sub">Detección de transacciones sospechosas en tiempo real</p>
      </div>

      <div className="cards-grid" style={{ marginBottom: '2rem' }}>
        <CardAccion
          titulo="Escáner Antifraude"
          descripcion="Analiza todas las transacciones recientes en busca de patrones sospechosos."
          icono=""
          textoBoton="Iniciar escaneo"
          variante="primario"
          onAccion={onEscanear}
        />
        <CardAccion
          titulo="Bloquear Transacción"
          descripcion="Bloquea inmediatamente una transacción sospechosa y notifica al titular."
          icono=""
          textoBoton="Bloquear ahora"
          variante="peligro"
          onAccion={onBloquear}
        />
        <CardAccion
          titulo="Reportar Fraude"
          descripcion="Envía un reporte oficial de fraude a las autoridades y entidades bancarias."
          icono=""
          textoBoton="Reportar fraude"
          variante="advertencia"
          onAccion={onReportar}
        />
      </div>

      <h2 className="section-subtitle">Alertas activas — Últimas 24 horas</h2>
      <div className="alerta-row">
        {alertasFalsas.map((a, i) => (
          <div
            className="alerta-row-item"
            key={i}
            style={{ borderLeft: `4px solid ${a.nivel === 'alto' ? '#EF4444' : a.nivel === 'medio' ? '#F59E0B' : '#2563EB'}` }}
          >
            <div
              className="alerta-row-icon"
              style={{ background: coloresNivel[a.nivel] }}
            >
              {a.icon}
            </div>
            <div className="alerta-row-info">
              <div className="alerta-row-title">{a.tipo}</div>
              <div className="alerta-row-sub">{a.desc}</div>
            </div>
            <div>
              <div className="alerta-row-monto">{a.monto}</div>
              <span className={`status-badge ${a.nivel === 'alto' ? 'status-inactive' : a.nivel === 'medio' ? 'status-warning' : 'status-active'}`}
                style={a.nivel === 'alto' ? { background: '#FEF2F2', color: '#991B1B' } : {}}>
                {a.nivel.charAt(0).toUpperCase() + a.nivel.slice(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Alertas;
