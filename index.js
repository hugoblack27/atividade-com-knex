import knex from "knex";
import knexfile from "./knexfile.js";
import { criarTabela, inserir, consultar, alterar, excluir } from "./mercado.js";

const conexao = knex(knexfile)

// await criarTabela(conexao)

// await inserir(conexao, {numero_da_matricula: 1 ,nome:"João Pedro", email:"jojodope@gmail.com"})

await inserir(conexao, [
  {
    produtos: "Smartphone X200",
    usuarios: "maria.lima",
    clientes: "Ana Souza",
    vendas: 30,
    fornecedores: "MobileMaster",
    funcionarios: "Fernanda Rocha"
  },
  {
    produtos: "Headset Pro",
    usuarios: "lucas.santos",
    clientes: "Bruno Faria",
    vendas: 8,
    fornecedores: "AudioMax",
    funcionarios: "Ricardo Alves"
  },
  {
    produtos: "Monitor 4K",
    usuarios: "patricia.melo",
    clientes: "Juliana Costa",
    vendas: 15,
    fornecedores: "VisionTech",
    funcionarios: "Sofia Martins"
  },
  {
    produtos: "Teclado Mecânico",
    usuarios: "andre.oliveira",
    clientes: "Rafael Dias",
    vendas: 22,
    fornecedores: "KeyFactory",
    funcionarios: "Gabriel Torres"
  }
])


// await consultar(conexao, {})

// await alterar(conexao, {id:2}, {nome:"", email:""})

// await excluir(conexao, {id:1})

// conexao.destroy()