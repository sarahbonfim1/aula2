// Aprendendo Funções e Condicionais
function calcularMedia() {
    // Referências aos elementos
    var inNome = document.getElementById("inNome");
    var inNota1 = document.getElementById("inNota1");
    var inNota2 = document.getElementById("inNota2");
    var outMedia = document.getElementById("outMedia");
    var outSituacao = document.getElementById("outSituacao");

    // Obter valores
    var nome = inNome.value;
    var nota1 = Number(inNota1.value);
    var nota2 = Number(inNota2.value);

    // Calcular média
    var media = (nota1 + nota2) / 2;

    // Exibir média
    outMedia.textContent = "Média das Notas: " + media.toFixed(1);

    // Condição
    if (media >= 5) {
        outSituacao.textContent = "Parabéns " + nome + "! Você foi aprovado(a)";
        outSituacao.style.color = "blue";
    } else {
        outSituacao.textContent = "Ops " + nome + "... Você foi reprovado(a)";
        outSituacao.style.color = "red";
    }
}

// Evento do botão
var btResultado = document.getElementById("btResultado");
btResultado.addEventListener("click", calcularMedia);