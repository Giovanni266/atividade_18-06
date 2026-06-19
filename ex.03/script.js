// ## Exercício 3 — Média de notas na UNISA
// Um aluno tem **3 notas** no semestre. Peça as três, calcule a **média**, e classifique:
// - média **≥ 7** → Aprovado
// - média **≥ 5 e < 7** → Recuperação
// - média **< 5** → Reprovado
// - Operações: soma, média (divisão por 3)
// - Estrutura: `if / else if / else`
// - Saída: `console.log` mostrando a média **e** a situação

let nota1 = parseFloat(prompt("digite a primeira nota"));
let nota2 = parseFloat(prompt("digite a segunda nota"));
let nota3 = parseFloat(prompt("digite a terceira nota"));

let media = (nota1 + nota2 + nota3) /3;

if (media >= 7){
    alert("aprovado");
}
else if (media >= 5 || media < 7){
    alert("recuperacao");
}
else {
    alert("reprovado");
}


