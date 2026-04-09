import Perfil from "./perfil";

function CartaoSemente(props) {
  return (
    <div className="cartao">
      <Perfil foto={props.foto} nome={props.nome} />
      <h3>{props.nome}</h3>
      <span className="badge">{props.cultura}</span>
      <p> Variedade: {props.variedade}</p>
      <p> Produtividade: {props.produtividade}</p>
      <p> Preço: {props.preco}</p>
    </div>
  );
}

export default CartaoSemente;
