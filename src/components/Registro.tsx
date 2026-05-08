interface RegistroProps {
  onRegistro: (nombre: string, email: string, tarjeta: string) => void;
}

const Registro = ({ onRegistro }: RegistroProps) => {
  let nombre  = '';
  let email   = '';
  let tarjeta = '';

  const manejarEnvio = () => {
    onRegistro(nombre, email, tarjeta);
  };

  return (
    <div className="form-container">
      <div className="form-card">
        
        <h2 className="form-title">Registrar Tarjeta</h2>
        <p className="form-subtitle">Registro seguro de nueva tarjeta bancaria</p>

        <hr className="form-divider" />

        <div className="form-group">
          <label className="form-label">Nombre del titular</label>
          <input
            type="text"
            className="form-input"
            placeholder="Nombre completo"
            onChange={(e) => (nombre = e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Correo electrónico</label>
          <input
            type="email"
            className="form-input"
            placeholder="correo@ejemplo.com"
            onChange={(e) => (email = e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Número de tarjeta</label>
          <input
            type="text"
            className="form-input"
            placeholder="XXXX XXXX XXXX XXXX"
            maxLength={19}
            onChange={(e) => (tarjeta = e.target.value)}
          />
        </div>

        <button
          className="btn btn-success btn-full"
          onClick={manejarEnvio}
          style={{ marginTop: '8px' }}
        >
          ✅ Registrar Tarjeta
        </button>

        <p style={{ textAlign: 'center', marginTop: '14px', fontSize: '12px', color: 'var(--text-muted)' }}>
           Tu información está cifrada y segura sh .52
        </p>
      </div>
    </div>
  );
};

export default Registro;
