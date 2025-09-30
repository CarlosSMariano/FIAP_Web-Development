//Importa lista de clientes da "model"
let clientes = require("../models/ClienteModel.js")

//Função para listar todos os clientes
const listarClientes = (req, res) =>{
    //Retorna JSON contendo todos os clientes
    res.json(clientes);
}

//Função para adicionar novo cliente
const adicionarCliente = (req, res) => {
    //Pega novos dados enviados pelo front 
    const {nome, email, empresa} = req.body

    //Cria novo cliente com ID sequencial
    const novoCliente = {id:clientes+1, nome, email, empresa}

    //Adiciona o novo cliente no array de clientes
    clientes.push(novoCliente)

    //Retorna a resposta com status 201 e os dados cadastrados
    res.status(201).json(novoCliente)
}

//Exporta funçoes para as rotas utilizarem
module.exports = {listarClientes, adicionarCliente}