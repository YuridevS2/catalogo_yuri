import { useState, useEffect } from "react";
import imagem1 from "./imagens/banner2.jpg";
import imagem2 from "./imagens/banner1.jpg";
import imagem3 from "./imagens/banner3.jpg";
import imagem4 from "./imagens/banner4.jpg";

function Slideshow() {
  const imagens = [imagem1, imagem2,imagem3,imagem4];
  const [indiceAtual, setIndiceAtual] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndiceAtual((prevIndice) => (prevIndice + 1) % imagens.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  const proximoSlide = () => {
    setIndiceAtual((prevIndice) => (prevIndice + 1) % imagens.length);
  };

  const voltarSlide = () => {
    setIndiceAtual((prevIndice) => (prevIndice - 1 + imagens.length) % imagens.length);
  };

  return (
    <div className="slideshow">
      <img src={imagens[indiceAtual]} alt={`Banner ${indiceAtual + 1}`} className="banner"/>
      <div className="controles">
        <button onClick={voltarSlide}>Anterior</button>
        <button onClick={proximoSlide}>Próximo</button>
      </div>
    </div>
  );
}

export default Slideshow;