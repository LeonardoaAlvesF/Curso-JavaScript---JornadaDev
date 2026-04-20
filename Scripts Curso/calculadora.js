function somar(num1,num2){
    return num1 + num2;
}
function subtrair(num1,num2){
    return num1 - num2;
}
function multiplicar(num1,num2){
    return num1 * num2;
}
function dividir(num1,num2){
    return num1 / num2;
}
let parametro1 = parseFloat(prompt("Insira o primeiro numero para calcular"));
let parametro2 = parseFloat(prompt("Insira o segundo numero para calcular"));
let operacao = parseFloat(prompt("Insira a operação que deseja (1 - soma / 2 - subtração / 3 - multiplicação / 4 - divisão)"));
switch(operacao){
    case 1: 
        alert(`O resultado da operação é ${somar(parametro1, parametro2)}`);
        break;
    case 2:
        alert(`O resultado da operação é ${subtrair(parametro1, parametro2)}`);
        break;
    case 3:
        alert(`O resultado da operação é ${multiplicar(parametro1, parametro2)}`);
        break;
    case 4:
        alert(`O resultado da operação é ${dividir(parametro1, parametro2)}`);
        break;
    default:
        alert("Operação digitada incorretamente, reinicie o programa");
        break;
}