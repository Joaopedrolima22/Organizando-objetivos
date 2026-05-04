const botoes = document.querySelectorAll(".botao");
const abas = document.querySelectorAll(".aba-conteudo");
const contadores = document.querySelectorAll(".contador");

// Datas alvo (Exemplo: 30, 60, 90 e 120 dias a partir de hoje)
const tempoObjetivos = [
    new Date("2026-06-01T00:00:00"),
    new Date("2026-08-01T00:00:00"),
    new Date("2026-10-01T00:00:00"),
    new Date("2026-12-31T00:00:00")
];

// Troca de Abas
for (let i = 0; i < botoes.length; i++) {
    botoes[i].onclick = function () {
        for (let j = 0; j < botoes.length; j++) {
            botoes[j].classList.remove("ativo");
            abas[j].classList.remove("ativo");
        }
        botoes[i].classList.add("ativo");
        abas[i].classList.add("ativo");
    }
}

// Função do Contador
function calculaTempo(tempoAlvo) {
    let tempoAtual = new Date();
    let tempoFinal = tempoAlvo - tempoAtual;

    let segundos = Math.floor(tempoFinal / 1000);
    let minutos = Math.floor(segundos / 60);
    let horas = Math.floor(minutos / 60);
    let dias = Math.floor(horas / 24);

    segundos %= 60;
    minutos %= 60;
    horas %= 24;

    if (tempoFinal > 0) {
        return dias + "d " + horas + "h " + minutos + "m " + segundos + "s";
    } else {
        return "Objetivo Concluído!";
    }
}

function atualizaCronometro() {
    for (let i = 0; i < contadores.length; i++) {
        contadores[i].textContent = calculaTempo(tempoObjetivos[i]);
    }
}

// Inicia e atualiza a cada 1 segundo
setInterval(atualizaCronometro, 1000);
atualizaCronometro();