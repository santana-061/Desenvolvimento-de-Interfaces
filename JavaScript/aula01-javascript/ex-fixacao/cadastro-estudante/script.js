const nome = document.getElementById("nome");
const matricula = document.getElementById("matricula");
const curso = document.getElementById("curso");
const periodo = document.getElementById("periodo");
const situacao = document.getElementById("situacao-academica");
const botaoCadastrar = document.getElementById("cadastrar");
const caixaResultado = document.getElementById("resultado");

botaoCadastrar.addEventListener("click", function () {
    const estudante = {
        nome: nome.value,
        matricula: matricula.value,
        curso: curso.value,
        periodo: periodo.value,
        situacao: situacao.value
    };

    // Aplica o innerHTML no elemento da página (caixaResultado)
    caixaResultado.innerHTML = `
        <p>Nome: ${estudante.nome}</p>
        <p>Matrícula: ${estudante.matricula}</p>
        <p>Curso: ${estudante.curso}</p>
        <p>Período: ${estudante.periodo}</p>
        <p>Situação: ${estudante.situacao}</p>
    `;
});