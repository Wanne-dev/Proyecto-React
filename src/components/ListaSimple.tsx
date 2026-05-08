interface ListaSimpleProps {
  elementos: string[];
  titulo:    string;
}

const ListaSimple = ({ elementos, titulo }: ListaSimpleProps) => {
  return (
    <div className="lista-card">
      <div className="lista-title">📋 {titulo}</div>
      <ul style={{ listStyle: 'none' }}>
        {elementos.map((item, index) => (
          <li key={index} className="lista-item">
            <span className="lista-dot"></span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListaSimple;
