import CardAccion from './CardAccion';

interface UsuariosProps {
  onVerUsuarios:     () => void;
  onAgregarUsuario:  () => void;
  onEliminarUsuario: () => void;
}

const usuarios = [
  { nombre: 'Ana García',    email: 'ana.garcia@empresa.com',    rol: 'Administrador', activo: true  },
  { nombre: 'Luis Martínez', email: 'luis.martinez@empresa.com', rol: 'Analista',      activo: true  },
  { nombre: 'Carlos Ruiz',   email: 'carlos.ruiz@empresa.com',   rol: 'Operador',      activo: false },
  { nombre: 'María López',   email: 'maria.lopez@empresa.com',   rol: 'Analista',      activo: true  },
  { nombre: 'Jorge Pérez',   email: 'jorge.perez@empresa.com',   rol: 'Supervisor',    activo: true  },
];

const Usuarios = ({ onVerUsuarios, onAgregarUsuario, onEliminarUsuario }: UsuariosProps) => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Gestión de Usuarios Roles</h1>
        <p className="page-sub">Administra los usuarios del sistema antifraude</p>
      </div>

      <div className="cards-grid" style={{ marginBottom: '2rem' }}>
        <CardAccion
          titulo="Ver Usuarios"
          descripcion="Consulta la lista completa de usuarios con sus roles y permisos en el sistema."

          textoBoton="Ver lista completa"
          variante="primario"
          onAccion={onVerUsuarios}
        />
        <CardAccion
          titulo="Agregar Usuario"
          descripcion="Registra un nuevo usuario con credenciales de acceso y asígnale un rol."

          textoBoton="Agregar usuario"
          variante="exito"
          onAccion={onAgregarUsuario}
        />
        <CardAccion
          titulo="Eliminar Usuario"
          descripcion="Desactiva o elimina permanentemente un usuario del sistema de seguridad."

          textoBoton="Eliminar usuario"
          variante="peligro"
          onAccion={onEliminarUsuario}
        />
      </div>

      <h2 className="section-subtitle">Usuarios registrados</h2>
      <div className="tabla-wrapper">
        <table className="tabla">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Email</th>
              <th>Rol</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u, i) => (
              <tr key={i}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div className="avatar">{u.nombre[0]}</div>
                    {u.nombre}
                  </div>
                </td>
                <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                <td><span className="rol-badge">{u.rol}</span></td>
                <td>
                  <span className={`status-badge ${u.activo ? 'status-active' : 'status-inactive'}`}>
                    {u.activo ? '● Activo' : '● Inactivo'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Usuarios;
