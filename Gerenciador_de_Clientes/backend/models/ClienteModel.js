//"Banco de dados" simulado(um array com clientes cadastrados)
//Cada cliente tem um: id, nome, email e empresa
let clientes =  [
    {id:1,nome:"Ana Rosa",email:"ana@empresa.com.br",empresa:"Tech Solutions"},
    {id:2,nome:"José da Silva",email:"jose@empresa.com.br",empresa:"Finance Corp"},

];

//Exporta o array para que outros arquivos(controller) possam usá-lo
module.exports = clientes;