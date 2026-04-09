import { useState } from "react";
import "./App.css";
import Topo from "./Topo";
import Rodape from "./Rodape";
import CartaoDefensivo from "./cartaoDefensivo";
import CartaoSemente from "./cartaoSemente";
import CartaoMaquinario from "./cartaoMaquinario";
import Slideshow from "./SlideShow";
import defensivos from "./dados_defensivos";
import sementes from "./dados_sementes";
import maquinario from "./dados_maquinario";

function App() {
  const [secao, setSecao] = useState("menu");

  return (
    <>
      <Topo />
      <Slideshow />

      <div className={secao === "menu" ? "menu-inicial" : "menu-top"}>
        <button onClick={() => setSecao("menu-inicial")}>Home</button>
        <button onClick={() => setSecao("defensivos")}>Defensivos</button>
        <button onClick={() => setSecao("sementes")}>Sementes</button>
        <button onClick={() => setSecao("maquinario")}>Maquinário</button>
      </div>

      <div className="container">

        {secao === "defensivos" &&
          defensivos.map((item, index) => (
            <CartaoDefensivo
              key={index}
              foto={item.foto}
              nome={item.nome}
              categoria={item.categoria}
              principioAtivo={item.principioAtivo}
              registro={item.registro}
              preco={item.preco}
            />
          ))
        }

        {secao === "sementes" &&
          sementes.map((item, index) => (
            <CartaoSemente
              key={index}
              foto={item.foto}
              nome={item.nome}
              cultura={item.cultura}
              variedade={item.variedade}
              produtividade={item.produtividade}
              preco={item.preco}
            />
          ))
        }

        {secao === "maquinario" &&
          maquinario.map((item, index) => (
            <CartaoMaquinario
              key={index}
              foto={item.foto}
              nome={item.nome}
              tipo={item.tipo}
              marca={item.marca}
              capacidade={item.capacidade}
              preco={item.preco}
            />
          ))
        }

      </div>

      <Rodape />
    </>
  );
}

export default App;
