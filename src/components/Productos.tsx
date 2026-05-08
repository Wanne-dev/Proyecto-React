import CardAccion from './CardAccion';
import Producto from './Producto';

interface ProductosProps {
  onVerProductos:    () => void;
  onAgregarProducto: () => void;
}

const catalogoProductos = [
  { nombre: 'iPhone 15 Pro Max',  precio: 1300, emoji: '📱' },
  { nombre: 'Samsung S24 Ultra',   precio: 1200, emoji: '📲' },
  { nombre: 'Google Pixel 8',      precio: 799,  emoji: '📱' },
  { nombre: 'Xiaomi 13',           precio: 699,  emoji: '📱' },
  { nombre: 'OnePlus Nord 3',      precio: 499,  emoji: '📱' },
  { nombre: 'Moto G84',            precio: 299,  emoji: '📱' },
  { nombre: 'Samsung A14',         precio: 199,  emoji: '📲' },
  { nombre: 'Xiaomi Redmi 12C',    precio: 129,  emoji: '📱' },
];

const Productos = ({ onVerProductos, onAgregarProducto }: ProductosProps) => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Gestión de Dispositivos</h1>
        <p className="page-sub">Productos monitoreados para detección de fraude</p>
      </div>

      <div className="cards-grid" style={{ marginBottom: '2rem' }}>
        <CardAccion
          titulo="Ver Productos"
          descripcion="Consulta el catálogo completo de productos monitoreados en el sistema."
          textoBoton="Ver catálogo"
          variante="primario"
          onAccion={onVerProductos}
        />
        <CardAccion
          titulo="Agregar Producto"
          descripcion="Añade un nuevo producto al sistema de monitoreo antifraude."
          textoBoton="Agregar producto"
          variante="exito"
          onAccion={onAgregarProducto}
        />
      </div>

      <h2 className="section-subtitle">Catálogo de productos monitoreados</h2>
      <div className="cards-grid">
        {catalogoProductos.map((p, i) => (
          <Producto key={i} nombre={p.nombre} precio={p.precio} emoji={p.emoji} />
        ))}
      </div>
    </div>
  );
};

export default Productos;
