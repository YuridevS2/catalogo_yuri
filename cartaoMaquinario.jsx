import Perfil from "./perfil";

function CartaoMaquinario(props) {
  return (
    <div className="cartao">
      <Perfil foto={props.foto} nome={props.nome} />
      <h3>{props.nome}</h3>
      <span className="badge">{props.tipo}</span>
      <p> Marca: {props.marca}</p>
      <p> Capacidade: {props.capacidade}</p>
      <p> Preço: {props.preco}</p>
    </div>
  );
}

export default CartaoMaquinario;
