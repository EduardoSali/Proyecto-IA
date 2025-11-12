import React, { useState } from 'react';

const Home = () => {
  const [iaFact, setIaFact] = useState('');

  const iaFacts = [
    'La IA puede aprender patrones a partir de grandes cantidades de datos.',
    'Las redes neuronales están inspiradas en el cerebro humano.',
    'El aprendizaje automático es una rama de la IA.',
    'La IA se usa en reconocimiento de voz y facial.',
    'Los chatbots usan IA para entender y responder preguntas.',
    'La IA puede generar imágenes, texto y música.',
    'El procesamiento de lenguaje natural permite que la IA entienda textos.',
    'La IA puede predecir comportamientos basados en datos históricos.'
  ];

  const handleFactClick = () => {
    const randomFact = iaFacts[Math.floor(Math.random() * iaFacts.length)];
    setIaFact(randomFact);
  };

  return (
    <div className="home-container">
      <header className="home-header">
        <h1>IA Ameghino</h1>
        <p>
          La <strong>Inteligencia Artificial</strong> es una rama de la informática
          que busca crear sistemas capaces de aprender, razonar y tomar decisiones
          como lo haría una persona.  
          En esta página podés descubrir curiosidades sobre la IA y su funcionamiento.
        </p>
      </header>

      <div className="info-section">
        <h2>¿Qué hace una IA?</h2>
        <p>
          Analiza datos, encuentra patrones y aprende de ellos. En la próxima
          página vas a poder interactuar directamente con una IA real.
        </p>
        <button className="fact-button" onClick={handleFactClick}>
          Dame un dato sobre IA
        </button>
        {iaFact && <p className="ia-fact">{iaFact}</p>}
      </div>
    </div>
  );
};

export default Home;
