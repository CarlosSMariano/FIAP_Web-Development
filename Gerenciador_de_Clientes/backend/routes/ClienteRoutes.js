//Importa o express
const express = require("express");

//Cria um objeto de rotas
const router = express.Router();

//Importa as funções do controller
const{listarClientes,adicionarCliente} = require("../controllers/ClienteController.js");

//Define a rota GET para listar todos os clientes
router.get("/",listarClientes);

//Define a rota POST para adicionar um cliente
router.post("/",adicionarCliente);

//Exporta as rotas
module.exports = router;