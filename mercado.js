export async function criarTabela(conexao) {
    await conexao.schema.createTable("produtos", tabela => {
        tabela.increments("codProd").primary().usingned().notNullable();
        tabela.string("nome");
    });
    await conexao.schema.createTable("usuarios", tabela => {
        tabela.increments("codUsu").primary().usingned().notNullable();
        tabela.string("nome");
        tabela.string("email");
    });
    await conexao.schema.createTable("clientes", tabela => {
        tabela.increments("codCli").primary().usingned().notNullable();
        tabela.string("nome");
        tabela.string("email");
    });
    await conexao.schema.createTable("vendas", tabela => {
        tabela.increments("codVend").primary().usingned().notNullable();
        tabela.integer("quantidade");
        tabela.string("nome");
    });
    await conexao.schema.createTable("fornecedores", tabela => {
        tabela.increments("codForn").primary().usingned().notNullable();
        tabela.string("nome");
        tabela.string("email");
    });
    await conexao.schema.createTable("funcionarios", tabela => {
        tabela.increments("codFunc").primary().usingned().notNullable();
        tabela.string("nome");
        tabela.string("email");
    });

    console.log("Criando tabelas. . .")
}

export async function inserir(conexao, inserir) {
    await conexao("produtos").insert(inserir)
    await conexao("usuarios").insert(inserir)
    await conexao("clientes").insert(inserir)
    await conexao("vendas").insert(inserir)
    await conexao("fornecedores").insert(inserir)
    await conexao("funcionarios").insert(inserir)
    console.log("Pessoas Inseridas...")
}

export async function consultar(conexao, filtro) {
    const produtos = await conexao.select("*").from("produtos").where(filtro)
    console.log(produtos)
}

export async function alterar(conexao, oQueAlterar) {
    if (oQueAlterar.produtos) {
        await conexao("produtos").where({ codProd: oQueAlterar.produtos.id }).update(oQueAlterar.produtos.dados);
    }
    if (oQueAlterar.usuarios) {
        await conexao("usuarios").where({ codUsu: oQueAlterar.usuarios.id }).update(oQueAlterar.usuarios.dados);
    }
    if (oQueAlterar.clientes) {
        await conexao("clientes").where({ codCli: oQueAlterar.clientes.id }).update(oQueAlterar.clientes.dados);
    }
    if (oQueAlterar.vendas) {
        await conexao("vendas").where({ codVend: oQueAlterar.vendas.id }).update(oQueAlterar.vendas.dados);
    }
    if (oQueAlterar.fornecedores) {
        await conexao("fornecedores").where({ codForn: oQueAlterar.fornecedores.id }).update(oQueAlterar.fornecedores.dados);
    }
    if (oQueAlterar.funcionarios) {
        await conexao("funcionarios").where({ codFunc: oQueAlterar.funcionarios.id }).update(oQueAlterar.funcionarios.dados);
    }

    console.log("Alterações realizadas...");
}


export async function excluir(conexao, filtro) {
    if (filtro.produtos) {
        await conexao("produtos").where({ codProd: filtro.produtos }).del();
    }
    if (filtro.usuarios) {
        await conexao("usuarios").where({ codUsu: filtro.usuarios }).del();
    }
    if (filtro.clientes) {
        await conexao("clientes").where({ codCli: filtro.clientes }).del();
    }
    if (filtro.vendas) {
        await conexao("vendas").where({ codVend: filtro.vendas }).del();
    }
    if (filtro.fornecedores) {
        await conexao("fornecedores").where({ codForn: filtro.fornecedores }).del();
    }
    if (filtro.funcionarios) {
        await conexao("funcionarios").where({ codFunc: filtro.funcionarios }).del();
    }

    console.log("Exclusões realizadas...");
}
