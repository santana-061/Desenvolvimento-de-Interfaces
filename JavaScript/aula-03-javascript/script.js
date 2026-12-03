const display = document.getElementById("display");
const botoes = document.querySelectorAll("#teclado-container button");

let numeroAnterior = "";
let operadorAtual = "";
let esperandoSegundoNumero = false;

botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const valor = botao.textContent;

        // 1. Limpar tudo (C)
        if (valor === "C") {
            display.textContent = "0";
            numeroAnterior = "";
            operadorAtual = "";
            esperandoSegundoNumero = false;
            return;
        }

        // 2. Se clicou em um operador (+, -, *, /)
        if (valor === "+" || valor === "-" || valor === "*" || valor === "/") {
            numeroAnterior = Number(display.textContent);
            operadorAtual = valor;
            esperandoSegundoNumero = true;
            return;
        }

        // 3. Calcular o resultado (=)
        if (valor === "=") {
            if (operadorAtual === "") return; // Não faz nada se não houver operação pendente

            const numeroAtual = Number(display.textContent);
            let resultado = 0;

            switch (operadorAtual) {
                case "+":
                    resultado = numeroAnterior + numeroAtual;
                    break;
                case "-":
                    resultado = numeroAnterior - numeroAtual;
                    break;
                case "*":
                    resultado = numeroAnterior * numeroAtual;
                    break;
                case "/":
                    resultado = numeroAtual === 0 ? "Erro" : numeroAnterior / numeroAtual;
                    break;
            }

            display.textContent = resultado;
            operadorAtual = "";
            esperandoSegundoNumero = false;
            return;
        }

        // 4. Se clicou em um número (0 a 9)
        if (display.textContent === "0" || esperandoSegundoNumero) {
            display.textContent = valor;
            esperandoSegundoNumero = false;
        } else {
            display.textContent += valor;
        }
    });
});