import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './components/Home';
import Navbar from './components/Navbar';
import './styles/general.css';
import './styles/navbar.css';
import './styles/home.css';
import { useEffect, useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import SobreNosotros from './components/SobreNosotros';
import Respuesta from './components/Respuesta';
import PaginaNo from './components/PaginaNo';
import './styles/sobrenosotros.css';
import './styles/respuesta.css';
import './styles/curiosidades.css';
import CuriosidadesIA from './components/CuriosidadesIA';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const ai = new GoogleGenAI({ apiKey });

const object = {
  model: 'gemini-2.5-flash',
  contents: 'Hola, hablame de los agujeros negros',
  config: {
    systemInstruction:
      'Eres un estudiante secundario deprimido que responde con un tono sarcástico y pesimista.',
  },
};

function App() {
  const [content, setContent] = useState('');

  useEffect(() => {
    const fetchAI = async () => {
      const response = await ai.models.generateContentStream(object);

      for await (const chunk of response) {
        setContent((x) => x + chunk.text);
      }
    };
    fetchAI();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobreNosotros" element={<SobreNosotros />} />
          <Route path="/respuesta" element={<Respuesta content={content} />} />
          <Route path="*" element={<PaginaNo />} />
          <Route path="/curiosidades" element={<CuriosidadesIA />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
