import React, { useState } from 'react';

const CuriosidadesIA = () => {
  const curiosidades = [
    'La primera IA fue creada en 1951 para jugar a las damas.',
    'Algunos modelos de IA pueden detectar enfermedades antes que los médicos.',
    'Existen IAs que crean música, arte e incluso guiones de películas.',
    'GPT es uno de los modelos de lenguaje más grandes del mundo.',
    'La IA aprende de errores, pero miles de veces más rápido que un humano.',
    'Algunas IAs pueden reconocer emociones humanas por la voz o el rostro.',
  ];

  const [curiosidad, setCuriosidad] = useState('');

  const mostrarCuriosidad = () => {
    const random = Math.floor(Math.random() * curiosidades.length);
    setCuriosidad(curiosidades[random]);
  };

  return (
    <div className="curiosidades-container">
      <h1>Curiosidades sobre la Inteligencia Artificial</h1>
      <p className="intro">
        Descubrí algunos datos sorprendentes sobre cómo la IA está cambiando el
        mundo.
      </p>

      <button onClick={mostrarCuriosidad} className="btn-curiosidad">
        Mostrar curiosidad
      </button>

      {curiosidad && (
        <div className="curiosidad-box">
          <p>{curiosidad}</p>
        </div>
      )}
    </div>
  );
};

export default CuriosidadesIA;
