import React from 'react';

interface FormularioProps {
  datos: {
    nombre:   string;
    telefono: string;
    correo:   string;
    mensaje:  string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const Formulario = ({ datos, onChange, onSubmit }: FormularioProps) => {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">📋 Formulario de Contacto</h1>
        <p className="page-sub">Envía un mensaje al equipo de soporte</p>
      </div>

      <div className="form-container">
        <div className="form-card" style={{ maxWidth: '500px' }}>
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <label className="form-label">Nombre completo</label>
              <input
                type="text"
                name="nombre"
                className="form-input"
                placeholder="Tu nombre"
                value={datos.nombre}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                name="telefono"
                className="form-input"
                placeholder="300 000 0000"
                value={datos.telefono}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Correo electrónico</label>
              <input
                type="email"
                name="correo"
                className="form-input"
                placeholder="correo@ejemplo.com"
                value={datos.correo}
                onChange={onChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Mensaje</label>
              <textarea
                name="mensaje"
                className="form-textarea"
                placeholder="Escribe tu mensaje aquí..."
                value={datos.mensaje}
                onChange={onChange}
              />
            </div>

            <button type="submit" className="btn btn-primary btn-full" style={{ marginTop: '8px' }}>
              📨 Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Formulario;
