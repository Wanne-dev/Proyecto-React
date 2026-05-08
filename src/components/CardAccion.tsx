interface CardAccionProps {
  titulo: string;
  descripcion: string;
  textoBoton: string;
  variante: 'primario' | 'exito' | 'peligro' | 'advertencia';
  onAccion: () => void;
}

const estilos: Record<string, { top: string; iconBg: string; btnClass: string }> = {
  primario:    { top: '#2563EB', iconBg: '#EFF6FF', btnClass: 'btn btn-primary' },
  exito:       { top: '#059669', iconBg: '#ECFDF5', btnClass: 'btn btn-success' },
  peligro:     { top: '#EF4444', iconBg: '#FEF2F2', btnClass: 'btn btn-danger'  },
  advertencia: { top: '#F59E0B', iconBg: '#FFFBEB', btnClass: 'btn btn-warning' },
};

const CardAccion = ({ titulo, descripcion, textoBoton, variante, onAccion }: CardAccionProps) => {
  const e = estilos[variante];
  return (
    <div className="card-accion" style={{ borderTopColor: e.top }}>
      <div className="card-accion-icon" style={{ background: e.iconBg }}>
      </div>
      <div className="card-accion-title">{titulo}</div>
      <div className="card-accion-desc">{descripcion}</div>
      <button className={e.btnClass} onClick={onAccion}>
        {textoBoton}
      </button>
    </div>
  );
};

export default CardAccion;
