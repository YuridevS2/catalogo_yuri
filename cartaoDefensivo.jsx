import Perfil from "./perfil";

function CartaoDefensivo(props) {
  return (
    <div className="cartao">
      <Perfil foto={props.foto} nome={props.nome} />
      <h3>{props.nome}</h3>
      <span className="badge">{props.categoria}</span>
      <p> Princípio: {props.principioAtivo}</p>
      <p> Registro: {props.registro}</p>
      <p> preço:{props.preco}</p>
    </div>
  );
}

export default CartaoDefensivo;
