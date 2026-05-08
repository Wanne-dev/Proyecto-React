interface MensajeAlertaProps {
  texto: string;
  tipo:  'éxito' | 'error' | 'alerta' | 'info';
}

const MensajeAlerta = ({ texto, tipo }: MensajeAlertaProps) => {
  const claseMap: Record<string, string> = {
    'éxito':  'alerta-msg alerta-exito',
    'error':  'alerta-msg alerta-error',
    'alerta': 'alerta-msg alerta-alerta',
    'info':   'alerta-msg alerta-info',
  };

  return (
    <div className={claseMap[tipo] ?? 'alerta-msg alerta-info'}>
      {texto}
    </div>
  );
};

export default MensajeAlerta;
