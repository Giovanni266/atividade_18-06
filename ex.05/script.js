// ## Exercício 5 — Entrada na balada
// Peça a **idade** da pessoa. Regras da casa:
// - menos de 18 → não entra
// - 18 ou 19 → entra, mas paga ingresso cheio (R$ 40)
// - 20 ou mais → entra com desconto de estudante (R$ 25)
// Mostre no `alert` se a pessoa entra e qual o valor do ingresso.
// - Estrutura: `if / else if / else`
// - Saída: `alert`

let idade = parseInt(prompt("Qual a sua idade?"));

if (idade > 20){
    
    alert("entra com desconto de estudante (R$ 25)");
}
else if (idade >= 18 || idade <= 19){
    alert("entra, mas paga ingresso cheio!! (R$ 40)");
}
else if (idade < 18){
    alert("não entra!!");
}
