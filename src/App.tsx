import React from 'react';
import Usuarios    from './components/Usuarios';
import Productos   from './components/Productos';
import Login       from './components/Login';
import Registro    from './components/Registro';
import Alertas     from './components/Alertas';
import Formulario  from './components/Formulario';
import TarjetaInfo  from './components/TarjetaInfo';
import MensajeAlerta from './components/MensajeAlerta';
import ListaSimple  from './components/ListaSimple';
import BotonMensaje from './components/BotonMensaje';
import Producto     from './components/Producto';
import './App.css';

type Pagina = 'inicio' | 'usuarios' | 'productos' | 'login' | 'registro' | 'alertas' | 'formulario';

const tabs: { id: Pagina; label: string}[] = [
  { id: 'inicio',      label: 'Inicio'},
  { id: 'usuarios',    label: 'Usuarios'},
  { id: 'productos',   label: 'Productos'},
  { id: 'login',       label: 'Login'},
  { id: 'registro',    label: 'Registro'},
  { id: 'alertas',     label: 'Alertas'},
  { id: 'formulario',  label: 'Contacto'},
];

function App() {
  const [pagina, setPagina] = React.useState<Pagina>('inicio');
  const [formData, setFormData] = React.useState({
    nombre: '', telefono: '', correo: '', mensaje: '',
  });

  const manejarCambio = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const manejarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      `📋 FORMULARIO ENVIADO\n\n` +
      `Nombre:   ${formData.nombre}\n` +
      `Teléfono: ${formData.telefono}\n` +
      `Correo:   ${formData.correo}\n` +
      `Mensaje:  ${formData.mensaje}`
    );
    setFormData({ nombre: '', telefono: '', correo: '', mensaje: '' });
  };

  const renderPagina = () => {
    switch (pagina) {

      case 'inicio':
        return (
          <div>
            <div className="page-header">
              <h1 className="page-title">Panel de Control</h1>
              <p className="page-sub">Sistema Antifraude — Detección en tiempo real</p>
            </div>

            <div className="stats-row">
              <div className="stat-card">
                <span className="stat-num">1,248</span>
                <div className="stat-label">Transacciones hoy</div>
              </div>
              <div className="stat-card">
                <span className="stat-num" style={{ color: '#EF4444' }}>12</span>
                <div className="stat-label">Alertas activas</div>
              </div>
              <div className="stat-card">
                <span className="stat-num" style={{ color: '#059669' }}>98.2%</span>
                <div className="stat-label">Precisión del sistema</div>
              </div>
              <div className="stat-card">
                <span className="stat-num">342</span>
                <div className="stat-label">Usuarios registrados</div>
              </div>
            </div>

            <div className="section-block">
              <h2 className="section-subtitle">Estado del sistema</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <MensajeAlerta texto="Sistema funcionando correctamente — todos los servicios activos" tipo="éxito" />
                <MensajeAlerta texto="Mantenimiento programado: domingo 3:00 AM — 5:00 AM" tipo="alerta" />
                <MensajeAlerta texto="Servidor de respaldo desconectado — revisando" tipo="error" />
                <MensajeAlerta texto="ℹNueva actualización disponible: versión 2.4.1" tipo="info" />
              </div>
            </div>

            <div className="cards-grid" style={{ marginBottom: '2rem' }}>
              <ListaSimple
                titulo="Usuarios recientes"
                elementos={['Ana García', 'Luis Martínez', 'Carlos Ruiz', 'María López']}
              />
              <ListaSimple
                titulo="Celulares monitoreados"
                elementos={['iPhone 15 Pro Max', 'Samsung S24 Ultra', 'Google Pixel 8', 'Xiaomi 13 Pro', 'OnePlus 11']}
              />
            </div>

            <div className="section-block">
              <h2 className="section-subtitle">Celulares destacados</h2>
              <div className="cards-grid">
                <Producto nombre="iPhone 15 Pro Max"  precio={1300} emoji="📱" />
                <Producto nombre="Samsung S24 Ultra"  precio={1200} emoji="📲" />
                <Producto nombre="Xiaomi 13 Pro"      precio={850}  emoji="📱" />
                <Producto nombre="Google Pixel 8"     precio={699}  emoji="📱" />
              </div>
            </div>

            <div className="section-block">
              <h2 className="section-subtitle">Comunicación hijo → padre</h2>
              <BotonMensaje
                onClic={() =>
                  alert(
                    ' Evento recibido desde BotonMensaje (componente hijo)\n\n' +
                    'Este alert lo dispara el componente PADRE (App.tsx)\n' +
                    'al recibir la función onClic ejecutada por el HIJO.\n\n' +
                    ' Comunicación hijo → padre mediante prop de función.'
                  )
                }
              />
            </div>
          </div>
        );

      case 'usuarios':
        return (
          <Usuarios
            onVerUsuarios={() =>
              alert(' Módulo: USUARIOS\nAcción: Ver usuarios\n\nSe cargaron 342 usuarios registrados en el sistema.')
            }
            onAgregarUsuario={() =>
              alert(' Módulo: USUARIOS\nAcción: Agregar usuario\n\nRedirigiendo al formulario de registro de usuario.')
            }
            onEliminarUsuario={() =>
              alert(' Módulo: USUARIOS\nAcción: Eliminar usuario\n\nSe solicitó confirmación para eliminar el usuario seleccionado.')
            }
          />
        );

      case 'productos':
        return (
          <Productos
            onVerProductos={() =>
              alert(' Módulo: PRODUCTOS\nAcción: Ver productos\n\nSe cargaron 89 productos monitoreados en el catálogo.')
            }
            onAgregarProducto={() =>
              alert(' Módulo: PRODUCTOS\nAcción: Agregar producto\n\nProducto añadido al sistema de monitoreo antifraude.')
            }
          />
        );

      case 'login':
        return (
          <Login
            onLogin={(u, p) =>
              alert(
                ` Módulo: LOGIN\n\nUsuario: ${u}\nContraseña: ${'*'.repeat(p.length || 8)}\n\n✅ Credenciales recibidas en el componente padre (App.tsx).`
              )
            }
          />
        );

      case 'registro':
        return (
          <Registro
            onRegistro={(n, e, t) =>
              alert(
                ` Módulo: REGISTRO DE TARJETA\n\nTitular: ${n}\nEmail:   ${e}\nTarjeta: **** **** **** ${t.slice(-4) || 'XXXX'}\n\n✅ Datos recibidos en el componente padre (App.tsx).`
              )
            }
          />
        );

      case 'alertas':
        return (
          <Alertas
            onEscanear={() =>
              alert(' Módulo: ALERTAS ANTIFRAUDE\nAcción: Escáner iniciado\n\nAnalizando 1,248 transacciones...\nResultado: 12 transacciones sospechosas detectadas.')
            }
            onBloquear={() =>
              alert(' Módulo: ALERTAS ANTIFRAUDE\nAcción: Bloquear transacción\n\nTransacción bloqueada exitosamente.\nNotificación enviada al titular de la tarjeta.')
            }
            onReportar={() =>
              alert(' Módulo: ALERTAS ANTIFRAUDE\nAcción: Reportar fraude\n\nReporte enviado a:\n• Superintendencia Financiera\n• Banco emisor\n• Área de seguridad interna')
            }
          />
        );

      case 'formulario':
        return (
          <Formulario
            datos={formData}
            onChange={manejarCambio}
            onSubmit={manejarEnvio}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div>
      <header className="app-header">
        <div className="header-logo">
          <div className="header-icon"></div>
          <div>
            <div className="header-title">Sistema Antifraude de Tarjetas</div>
            <div className="header-sub">Ficha 3311987 — Wane Santiago Lopez Quintero</div>
          </div>
        </div>
        <div className="header-badge"> Sistema en línea</div>
      </header>

      <nav className="app-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`nav-btn${pagina === tab.id ? ' active' : ''}`}
            onClick={() => setPagina(tab.id)}
          >
            {tab.emoji} {tab.label}
          </button>
        ))}
      </nav>

      <main className="app-content">
        {renderPagina()}
      </main>
    </div>
  );
}

export default App;
