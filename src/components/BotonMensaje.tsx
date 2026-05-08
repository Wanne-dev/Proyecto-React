interface BotonMensajeProps {
  onClic: () => void;
}

const BotonMensaje = ({ onClic }: BotonMensajeProps) => {
  return (
    <button className="boton-msg" onClick={onClic}>
      🔔 Enviar mensaje al padre
    </button>
  );
};

export default BotonMensaje;
