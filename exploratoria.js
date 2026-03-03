const usuario = {
    nome: 'vinicius',
    idade: 15,
    email: 'vinicius@exemplo.com',
    ativo: true
};

console.log(`nome: ${usuario.nome}`)
console.log(`email: ${usuario.email}`)

if(usuario.idade >= 18){
    console.log(`${usuario.nome} você é maior de idade`)
    
}

else{
   console.log(`${usuario.nome} você é menor de idade`)
}