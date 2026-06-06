function ListaFuncionarios({
  funcionarios,
  setFuncionarios
}){

  return (
    <>
      <h2>Funcionários Cadastrados</h2>
      <table className="tabela-funcionarios">

        <thead>
          <tr>

            <th>Registro</th>
            <th>Nome</th>
            <th>Tipo</th>
            <th>Salário</th>
            <th>Ações</th>

          </tr>
        </thead>

        <tbody>

          {funcionarios.map(
            (funcionario, index) => (

            <tr key={index}>

              <td>{funcionario.registro}</td>
              <td>{funcionario.nome}</td>
              <td>{funcionario.tipo}</td>
              <td>
                R$ {funcionario.salario.toFixed(2)}
              </td>

              <td>
                <button
                  onClick={() => {

                    const novaLista =
                      funcionarios.filter(
                        (_, i) => i !== index
                      );

                    setFuncionarios(
                      novaLista
                    );

                  }}
                >🗑️
                </button>
              </td>

            </tr>

          ))}

        </tbody>
      </table>
    </>
  );
}
export default ListaFuncionarios;