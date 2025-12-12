import knex from "knex";
import knexfile from "./knexfile.js";
import { criarTabela, inserir, consultar, alterar, excluir } from "./mercado.js";

const conexao = knex(knexfile)

// await criarTabela(conexao)

// await conexao("produtos").insert([
//     { nome: "Notebook Dell Inspiron" },
//     { nome: "Smartphone Samsung Galaxy S23" },
//     { nome: "Teclado Mecânico Razer" }
// ]);

// await conexao("usuarios").insert([
//     { nome: "Carlos Silva", email: "carlos.silva@email.com" },
//     { nome: "Ana Pereira", email: "ana.pereira@email.com" },
//     { nome: "Marcos Oliveira", email: "marcos.oliveira@email.com" }
// ]);

// await conexao("clientes").insert([
//     { nome: "Loja Tech", email: "contato@lojatech.com" },
//     { nome: "Distribuidora Alfa", email: "vendas@distribuidor alfa.com" },
//     { nome: "Mercado Central", email: "contato@mercadocentral.com" }
// ]);

// await conexao("vendas").insert([
//     { quantidade: 3, nome: "Notebook Dell Inspiron" },
//     { quantidade: 10, nome: "Teclado Mecânico Razer" },
//     { quantidade: 5, nome: "Smartphone Samsung Galaxy S23" }
// ]);

// await conexao("fornecedores").insert([
//     { nome: "Dell Brasil", email: "contato@dell.com.br" },
//     { nome: "Samsung Eletrônicos", email: "contato@samsung.com.br" },
//     { nome: "Razer Store", email: "vendas@razer.com" }
// ]);

// await conexao("funcionarios").insert([
//     { nome: "Lucas Fernandes", email: "lucas.fernandes@empresa.com" },
//     { nome: "Beatriz Costa", email: "beatriz.costa@empresa.com" },
//     { nome: "Fernando Lima", email: "fernando.lima@empresa.com" }
// ]);

// console.log("Inserções concluídas com sucesso!");

// const produtos = await conexao("produtos").select("*");
// console.log(produtos);

// const usuarios = await conexao("usuarios").select("*");
// console.log(usuarios);

// const clientes = await conexao("clientes").select("*");
// console.log(clientes);

// const vendas = await conexao("vendas").select("*");
// console.log(vendas);

// const fornecedores = await conexao("fornecedores").select("*");
// console.log(fornecedores);

// const funcionarios = await conexao("funcionarios").select("*");
// console.log(funcionarios);


// await alterar(conexao, "produtos", { codProd: 2 }, { nome: "Smartphone Samsung Galaxy" });
// await alterar(conexao, "usuarios", { codUsu: 2 }, { nome: "Maria Oliveira Silva", email: "maria.oliveira.silva@email.com" });
// await alterar(conexao, "clientes", { codCli: 2 }, { nome: "Ana Lima Souza", email: "ana.lima.souza@email.com" });
// await alterar(conexao, "vendas", { codVend: 2 }, { quantidade: 12, nome: "Teclado Mecânico" });
// await alterar(conexao, "fornecedores", { codForn: 2 }, { nome: "Eletronicos SA Ltda", email: "vendas@eletronicossa.com" });
// await alterar(conexao, "funcionarios", { codFunc: 2 }, { nome: "Fernanda Costa Lima", email: "fernanda.costa.lima@empresa.com" });



// await excluir(conexao, "produtos", { codProd: 1 });
// await excluir(conexao, "usuarios", { codUsu: 2 });
// await excluir(conexao, "clientes", { codCli: 3 });

conexao.destroy()