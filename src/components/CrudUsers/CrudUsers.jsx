import { useState } from "react";
import "./CrudUsers.css";
import { Form } from "react-router-dom";

export default function CrudUsuarios() {
  const [usuarios, setUsuarios] = useState([]);
  const [form, setForm] = useState({ nome: "", sobrenome: "" });

  function limparForm() {
    setForm ({id: null, nome: "", sobrenome: ""});
  }

  function gerarId() {
    return Date.now() + Math.floor(Math.random() * 1000);
  }

  function removerUsuario(id) {
    setUsuarios(usuarios.filter((p) => p.id !== id));
  }

  function adicionarUsuario() {
    const novo = {
      id: gerarId(),
      nome: form.nome,
      sobrenome: form.sobrenome
    };
    setUsuarios([novo, ...usuarios]);
    limparForm()
  }

  function atualizarUsuario() {
    setUsuarios(usuarios.map((p) => (
          p.id === form.id ? {...p, nome: form.nome, sobrenome: form.preco} : p
        )
      )
    );
    limparForm()
  }

  function onSubmit(e) {
    e.preventDefault();
    if (form.id == null) adicionarUsuario();
    else atualizarUsuario()
  }

  function editarUsuario(usuarios) {
    setForm({ id: usuarios.id, nome: usuarios.nome, sobrenome: usuarios.sobrenome });
  }

  function removerUsuario(id) {
    setProdutos(produtos.filter((p) => p.id !== id))
  }

  return (
    <section className="crud">
      <h2>Cadastro de Usuários</h2>

      <form className="nome-form" onSubmit={onSubmit}>
        <div className="linha">
          <label>
            Nome
            <input
              name="nome"
              value={form.nome}
              onChange={(e) => setForm({ ...form, nome: e.target.value })}
              placeholder="Ex.: Seu Nome"
            />
          </label>

          <label>
            Sobrenome ()
            <input
              name="sobrenome"
              value={form.sobrenome}
              onChange={(e) => setForm({ ...form, sobrenome: e.target.value })}
              placeholder="Ex.: Seu Sobrenome"
            />
          </label>
        </div>

        <div>
          <button type="submit" className="btn primario">
            {form.id == null ? "Adicionar" : "Salvar alterações"}
          </button>

          {form.id !=null && (
            <button type="button" className="btn secundario" onClick={limparForm}>
              Cancelar
            </button>
          )}
        </div>
      </form>

      <div className="lista">
        {produtos.length === 0 ? (
          <p className="vazio">Nenhum usuário cadastrado.</p>
        ) : (
          <ul> {
            produtos.map((p) => (
              <li key={p.id}>
              <span>{p.nome} {p.sobrenome}</span>
              <div className="acoes">
                <button className="btn" onClick={() => editarUsuario(p)}>Editar</button>
                <button className="btn perigo" onClick={() => removerUsuario(p.id)}>
                Remover
              </button>
              </div>
              
              </li>
            ))}
          </ul>
         
        )}
      </div>
    </section>
  );
}
