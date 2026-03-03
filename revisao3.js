const validarSenha = (senha) =>
    senha.length > 8 ? "Senha válida" : "Senha muito Curta";

console.log(validarSenha('Vinicius@14'));
