let somar = document.getElementById("botaoSomar");

somar.addEventListener("click", function() {
    let numero1 = parseFloat(document.getElementById("numero1").value);
    let numero2 = parseFloat(document.getElementById("numero2").value);
    let resultado = document.getElementById("resultado");
    let soma = numero1 + numero2;
    resultado.innerHTML = soma;
    if (isNaN(numero1) || isNaN(numero2)) {
         resultado.innerHTML = "Por favor, digite dois números válidos.";
    }
});

let subtrair = document.getElementById("botaoSubtrair");

subtrair.addEventListener("click", function() {
    let numero1 = parseFloat(document.getElementById("numero1").value);
    let numero2 = parseFloat(document.getElementById("numero2").value);
    let resultado = document.getElementById("resultado");
    let subtracao = numero1 - numero2;
    resultado.innerHTML = subtracao;
    if (isNaN(numero1) || isNaN(numero2)) {
         resultado.innerHTML = "Por favor, digite dois números válidos.";
    }
});
let multiplicar = document.getElementById("botaoMultiplicar");

multiplicar.addEventListener("click", function() {
    let numero1 = parseFloat(document.getElementById("numero1").value);
    let numero2 = parseFloat(document.getElementById("numero2").value);
    let resultado = document.getElementById("resultado");
    let multiplicacao = numero1 * numero2;
    resultado.innerHTML = multiplicacao;
    if (isNaN(numero1) || isNaN(numero2)) {
         resultado.innerHTML = "Por favor, digite dois números válidos.";
    }
})

let dividir = document.getElementById("botaoDividir");

dividir.addEventListener("click", function() {
    let numero1 = parseFloat(document.getElementById("numero1").value);
    let numero2 = parseFloat(document.getElementById("numero2").value);
    let resultado = document.getElementById("resultado");
    let divisao = numero1 / numero2;
    
    if (isNaN(numero1) || isNaN(numero2)) {
    resultado.innerHTML = "Por favor, digite dois números válidos.";
} else if (numero2 === 0 || numero1 === 0) {
    resultado.innerHTML = "Impossível dividir por zero.";
} else if (numero1 < numero2) {
    resultado.innerHTML = "Mude a ordem dos números (numero 1 deve ser maior ou igual a numero 2)";
} else {
    resultado.innerHTML = divisao;
}
});