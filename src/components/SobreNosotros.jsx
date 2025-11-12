import React, { useState } from 'react';

const SobreNosotros = () => {
  const datos = [
    'Nuestro equipo está enfocado en aplicar inteligencia artificial a entornos educativos.',
    'El proyecto busca integrar React con tecnologías modernas de IA.',
    'Este trabajo forma parte del espacio curricular de Aplicaciones en 6to año.',
    'La propuesta se centra en comprender cómo los sistemas operativos y la IA pueden complementarse.',
  ];

  const [dato, setDato] = useState('');

  const mostrarDato = () => {
    const random = Math.floor(Math.random() * datos.length);
    setDato(datos[random]);
  };

  return (
    <div className="sobre-container">
      <h1>Sobre Nosotros</h1>
      <p className="intro">
        Somos un grupo de estudiantes del Instituto Ameghino comprometidos con
        el aprendizaje y la aplicación de nuevas tecnologías. Este proyecto
        surge como una propuesta educativa que une los conocimientos de{' '}
        <strong>React.js</strong> con el uso de la{' '}
        <strong>inteligencia artificial</strong>, dentro del contexto de la
        materia <strong>Sistemas Operativos</strong>.
      </p>

      <div className="equipo">
        <div className="miembro">
          <div className="avatar">E</div>
          <h3>Eduardo Salierno</h3>
          <p>Desarrollo Frontend e integración de IA</p>
        </div>
        <div className="miembro">
          <div className="avatar">F</div>
          <h3>Federico García</h3>
          <p>Documentación y diseño general del proyecto</p>
        </div>
        <div className="miembro">
          <div className="avatar">S</div>
          <h3>Santiago Casquero</h3>
          <p>Implementación de ideas y diseño gráfico de la página</p>
        </div>
      </div>

      <button onClick={mostrarDato} className="btn-frase">
        Mostrar información adicional
      </button>

      {dato && <p className="frase">{dato}</p>}
    </div>
  );
};

export default SobreNosotros;
