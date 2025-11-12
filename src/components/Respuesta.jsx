import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const Respuesta = () => {
  const [input, setInput] = useState('');
  const [content, setContent] = useState('');
  const [pregunta, setPregunta] = useState('');
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const ai = new GoogleGenAI({ apiKey });

  const object = {
    model: 'gemini-2.5-flash',
    contents: input,
    config: {
      systemInstruction:
        'Eres un experto en Kali Linux y cyberseguridad. Tenes que explicar todo simple para que cualquier persona pueda entenderlo.',
    },
  };

  const imprimir = async () => {
    setPregunta(input);
    setContent('');
    const response = await ai.models.generateContentStream(object);

    for await (const chunk of response) {
      setContent((x) => x + chunk.text);
    }
    setContent((x) => x + '\n');
    setInput('');
  };

  return (
    <div className="respuesta-container">
      <div className="respuesta-caja">
        {pregunta && (
          <p className="respuesta-pregunta">
            <strong>Tu pregunta:</strong> {pregunta}
          </p>
        )}
        {content && <p className="respuesta-texto">{content}</p>}
      </div>

      <div className="respuesta-inputs">
        <input
          type="text"
          placeholder="Haz tu pregunta sobre Kali Linux"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="respuesta-input"
        />
        <button type="submit" onClick={imprimir} className="respuesta-boton">
          Enviar
        </button>
      </div>
    </div>
  );
};

export default Respuesta;
