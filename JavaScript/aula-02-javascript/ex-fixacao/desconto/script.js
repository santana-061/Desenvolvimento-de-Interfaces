// Desconto de 10% para compras a partir de R$ 200

const preco = 250; 
let desconto = 0; 

if (preco >= 200) {
    desconto = preco * 0.10; 
}

const precoFinal = preco - desconto; 

console.log(`Preço original: R$ ${preco.toFixed(2)}`);
console.log(`Desconto aplicado: R$ ${desconto.toFixed(2)}`);
console.log(`Preço final: R$ ${precoFinal.toFixed(2)}`);    