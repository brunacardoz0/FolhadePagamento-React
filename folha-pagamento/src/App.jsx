import { useState, useEffect } from "react";
import "./App.css";
import Menu from "./componentes/Menu";
import ListaFuncionarios from "./componentes/ListaFuncionarios";

function App() {

  const [tela, setTela] = useState("menu");
  const [registro, setRegistro] = useState("");
  const [nome, setNome] = useState("");
  const [funcionarios, setFuncionarios] = useState(() => {
  const dados =
    localStorage.getItem("funcionarios");
  return dados
    ? JSON.parse(dados)
    : [];
});
  const [vendas, setVendas] = useState("");
  const [percentual, setPercentual] = useState("");
  const [valorPeca, setValorPeca] = useState("");
  const [quantidadePecas, setQuantidadePecas] = useState("");

useEffect(() => {
  console.log("Salvando...");
  console.log(funcionarios);

  localStorage.setItem(
    "funcionarios",
    JSON.stringify(funcionarios)
  );
}, [funcionarios]);


  return (
    <div className="container">

      <h1>Sistema Folha de Pagamento</h1>

      {tela === "menu" && (
        <h2>Menu Principal</h2>
      )}

      {tela === "menu" && (
        <Menu setTela={setTela} />
      )}


{tela === "cadastroPadrao" && (
  <div className="form-container">
    <h2>Cadastro Funcionário Padrão</h2>

    <input
      type="number"
      placeholder="Número de Registro"
      value={registro}
      onChange={(e) => setRegistro(e.target.value)}
    />
    <br /><br />

    <input
      type="text"
      placeholder="Nome Completo"
      value={nome}
      onChange={(e) => setNome(e.target.value)}
    />
    <br /><br />

    <button
      onClick={() => {

        const novoFuncionario = {

          registro: registro,
          nome: nome,
          tipo: "Padrão",
          salario: 2000
         };

          console.log("Novo funcionário:");
          console.log(novoFuncionario);

          setFuncionarios([
          ...funcionarios,
          novoFuncionario
          ]);

          setRegistro("");
          setNome("");


         alert("Funcionário cadastrado!")

      }}> Salvar 
    </button>

    <button
      onClick={() => setTela("menu")}
      style={{ marginLeft: "10px" }}
    > Voltar
    </button>

  </div>
)}

{tela === "cadastroComissionado" && (
  <div>
    <h2>Cadastro Funcionário Comissionado</h2>

    <input
      type="number"
      placeholder="Número de Registro"
      value={registro}
      onChange={(e) => setRegistro(e.target.value)}
    />
    <br /><br />

    <input
      type="text"
      placeholder="Nome Completo"
      value={nome}
      onChange={(e) => setNome(e.target.value)}
    />
    <br /><br />

    <input
      type="number"
      placeholder="Valor de Vendas"
      value={vendas}
      onChange={(e) => setVendas(e.target.value)}
    />
    <br /><br />

    <input
      type="number"
      placeholder="Percentual Comissão"
      value={percentual}
      onChange={(e) => setPercentual(e.target.value)}
    />
    <br /><br />

    <button
      onClick={() => {

        const comissao =
          (Number(vendas) * Number(percentual)) / 100;

        const salarioFinal =
          2000 + comissao;

        const novoFuncionario = {

          registro,
          nome,
          tipo: "Comissionado",
          salario: salarioFinal

        };

        setFuncionarios([
          ...funcionarios,
          novoFuncionario
        ]);

        setRegistro("");
        setNome("");
        setVendas("");
        setPercentual("");

        alert("Funcionário cadastrado!");

      }}
    > Salvar
    </button>

    <button
      onClick={() => setTela("menu")}
      style={{ marginLeft: "10px" }}
    > Voltar
    </button>

  </div>
)}

{tela === "cadastroProducao" && (
  <div className="form-container">
    <h2>Cadastro Funcionário Produção</h2>

    <input
      type="number"
      placeholder="Número de Registro"
      value={registro}
      onChange={(e) => setRegistro(e.target.value)}
    />
    <br /><br />

    <input
      type="text"
      placeholder="Nome Completo"
      value={nome}
      onChange={(e) => setNome(e.target.value)}
    />
    <br /><br />

    <input
      type="number"
      placeholder="Valor por Peça"
      value={valorPeca}
      onChange={(e) => setValorPeca(e.target.value)}
    />
    <br /><br />

    <input
      type="number"
      placeholder="Quantidade Produzida"
      value={quantidadePecas}
      onChange={(e) => setQuantidadePecas(e.target.value)}
    />
    <br /><br />

    <button
      onClick={() => {

        const bonus =
          Number(valorPeca) *
          Number(quantidadePecas);

        const salarioFinal =
          2000 + bonus;

        const novoFuncionario = {

          registro,
          nome,
          tipo: "Produção",
          salario: salarioFinal

        };

        setFuncionarios([
          ...funcionarios,
          novoFuncionario
        ]);

        setRegistro("");
        setNome("");
        setValorPeca("");
        setQuantidadePecas("");

        alert("Funcionário cadastrado!");

      }}
    > Salvar
    </button>

    <button
      onClick={() => setTela("menu")}
      style={{ marginLeft: "10px" }}
    > Voltar
    </button>

  </div>
)}

{tela === "folha" && (
  <div className="form-container">
    <h2>Folha de Pagamento</h2>

    <ListaFuncionarios
      funcionarios={funcionarios}
      setFuncionarios={setFuncionarios}
    />
    <br />

    <button
      onClick={() => setTela("menu")}
    >Voltar
    </button>

  </div>
)}

    </div>
  );
}
export default App;