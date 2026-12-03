// um produto de R$ 200,00 tem 15% de desconto. Calcule o desconto e o preço final
const preco = 200.00;
const descontoPercentual = 15;
const desconto = preco * (descontoPercentual / 100);
const precoFinal = preco - desconto;

console.log(`Preço: R$ ${preco.toFixed(2)}`);
console.log(`Desconto: R$ ${desconto.toFixed(2)}`);
console.log(`Preço Final: R$ ${precoFinal.toFixed(2)}`);