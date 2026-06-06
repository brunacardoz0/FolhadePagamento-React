function Menu({ setTela }) {
  return (
    <>
      <div className="menu-card">
        <span>1 - Cadastrar Funcionário Padrão</span>

        <button
          onClick={() => setTela("cadastroPadrao")}
        > 👁
        </button>
      </div>

      <div className="menu-card">
        <span>2 - Cadastrar Funcionário Comissionado</span>

        <button
          onClick={() => setTela("cadastroComissionado")}
        >👁
        </button>
      </div>

      <div className="menu-card">
        <span>3 - Cadastrar Funcionário Produção</span>

        <button
          onClick={() => setTela("cadastroProducao")}
        >👁
        </button>
      </div>

      <div className="menu-card">
        <span>4 - Gerar Folha de Pagamento</span>

        <button 
            onClick={() => setTela("folha")}
        >👁
        </button>
      </div>
    </>
  );
}
export default Menu;