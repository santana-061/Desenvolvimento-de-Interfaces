// Operadores lógicos: com idade = 22, possuiCadastro = true e contaAtiva = true, verifique idade mínima e cadastro, conta ativa ou cadastro e conta não ativa.

const idade = 22;
const possuiCadastro = true;
const contaAtiva = true;

const idadeMinima = idade >= 18;
const cadastroEAtivo = possuiCadastro && contaAtiva;
const cadastroOuContaNaoAtiva = possuiCadastro || !contaAtiva;

console.log(`Idade mínima: ${idadeMinima}`);
console.log(`Cadastro e conta ativa: ${cadastroEAtivo}`);
console.log(`Cadastro ou conta não ativa: ${cadastroOuContaNaoAtiva}`);