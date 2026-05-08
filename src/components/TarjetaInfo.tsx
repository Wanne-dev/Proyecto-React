interface TarjetaInfoProps {
  titulo:      string;
  descripcion: string;
}

const TarjetaInfo = ({ titulo, descripcion }: TarjetaInfoProps) => {
  return (
    <div className="tarjeta-info">
      <div className="tarjeta-info-title">{titulo}</div>
      <div className="tarjeta-info-desc">{descripcion}</div>
    </div>
  );
};

export default TarjetaInfo;
