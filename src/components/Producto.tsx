interface ProductoProps {
  nombre: string;
  precio: number;
  emoji?: string;
}

const Producto = ({ nombre, precio, emoji = '' }: ProductoProps) => {
  return (
    <div className="producto-card">
      <span className="producto-emoji">{emoji}</span>
      <div className="producto-nombre">{nombre}</div>
      <div className="producto-precio">
        ${precio.toLocaleString('es-CO')}
      </div>
      <span className="producto-tag">✓ Monitoreado</span>
    </div>
  );
};

export default Producto;
