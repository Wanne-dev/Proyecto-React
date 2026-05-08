interface LoginProps {
  onLogin: (usuario: string, password: string) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  let usuario = '';
  let password = '';

  const manejarEnvio = () => {
    onLogin(usuario, password);
  };

  return (
    <div className="form-container">
      <div className="form-card">
        <h2 className="form-title">Iniciar Sesión</h2>
        <p className="form-subtitle">Sistema Antifraude de Tarjetas</p>

        <hr className="form-divider" />

        <div className="form-group">
          <label className="form-label">Usuario</label>
          <input
            type="text"
            className="form-input"
            placeholder="Ingresa tu usuario"
            onChange={(e) => (usuario = e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Contraseña</label>
          <input
            type="password"
            className="form-input"
            placeholder="Ingresa tu contraseña"
            onChange={(e) => (password = e.target.value)}
          />
        </div>

        <button
          className="btn btn-primary btn-full"
          onClick={manejarEnvio}
          style={{ marginTop: '8px' }}
        >
           Iniciar Sesión
        </button>

        <p style={{ textAlign: 'center', marginTop: '14px', fontSize: '12px', color: 'var(--text-muted)' }}>
          Sistema seguro — Tus datos están protegidos
        </p>
      </div>
    </div>
  );
};

export default Login;
