export async function criarTabela(conexao) {
    await conexao.schema.createTable("dados_da_empresa", tabela => {
        tabela.increments("id")
        tabela.string("produtos")
        tabela.string("usuarios")
        tabela.string("clientes")
        tabela.integer("vendas")
        tabela.string("fornecedores")
        tabela.string("funcionarios")
    })
    console.log("Criando tabela. . .")
}

export async function inserir(conexao, inserir) {
    await conexao("dados_da_empresa").insert(inserir)
    console.log("Pessoas Inseridas...")
}

export async function consultar(conexao, filtro) {
    const dados = await conexao.select().from("dados_da_empresa").where(filtro)
    console.log(dados)
}

export async function alterar(conexao, ondeAlterar, oQueAlerar) {
    await conexao("dados_da_empresa").where(ondeAlterar).update(oQueAlerar)
    console.log("Alteração realizado...")
}

export async function excluir(conexao, filtro) {
    await conexao("dados_da_empresa").where(filtro).del()
    console.log("Exclusão realizada...")
}