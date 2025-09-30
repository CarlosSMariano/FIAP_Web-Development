//Importar o framework Express que irá ajudar a criar os servidores de uma forma mais simplificada
const express = require("express");

//Importar o cors, que permite que o frontend(React) acesse o backend
const cors = require("cors");

//Criar a aplicação do Express
const app = express();

//Configura o servidor para aceitar o JSON no corpo das requisições
app.use(express.json());

//Configura o servidor para aceitar requisições de outros domínios (frontend rodando em outro dominio)
app.use(cors());

//Importar as rotas dos Clientes
const clienteRoutes = require("./routes/ClienteRoutes.js");

//Definir todas as rotas de clientes que começam com /clientes
app.use("/clientes",clienteRoutes);

//Definir a porta onde o servidor irá rodar
const PORT = 5000;

//Inicia o servidor na porta definida e irá exibir uma mensagem no console
app.listen(PORT,()=> {
    console.log(`Servidor rodando na porta ${PORT}`);
});