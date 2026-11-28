"use strict";

/* ---------- Configuração ---------- */
const PESOS = { p1: 0.35, t1: 0.10, p2: 0.45, t2: 0.10 };
const NOMES = { p1: "Prova 1", t1: "Trabalho 1", p2: "Prova 2", t2: "Trabalho 2" };
const NOTA_MIN = 0;
const NOTA_MAX = 10;
const LIMITE_RECUPERACAO = 4;
const LIMITE_APROVACAO = 6;

/* ---------- Seleção ---------- */
const form = document.getElementById("form");
const campos = Object.keys(PESOS).map((id) => document.getElementById(id));
const elErro = document.getElementById("erro");
const elResultado = document.getElementById("resultado");
const elMedia = document.getElementById("media");
const elSituacao = document.getElementById("situacao");

/* ---------- Funções auxiliares ---------- */

// Aceita "7,5" e "7.5". Campo vazio conta como 0. Retorna NaN se inválido.
function lerNota(texto) {
    const limpo = texto.trim().replace(",", ".");
    if (limpo === "") return 0;
    if (!/^\d+(\.\d+)?$/.test(limpo)) return NaN;
    const valor = Number(limpo);
    return valor >= NOTA_MIN && valor <= NOTA_MAX ? valor : NaN;
}

function formatar(valor) {
    return valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
    });
}

function classificar(media) {
    if (media < LIMITE_RECUPERACAO) return { classe: "reprovado", texto: "Reprovado" };
    if (media < LIMITE_APROVACAO) return { classe: "recuperacao", texto: "Recuperação" };
    return { classe: "aprovado", texto: "Aprovado" };
}

function mostrarResultado(classe, media, situacao) {
    elResultado.className = "resultado " + classe;
    elMedia.textContent = media;
    elSituacao.textContent = situacao;
}

/* ---------- Lógica principal ---------- */
function calcular() {
    const invalidos = [];
    let soma = 0;

    campos.forEach((campo) => {
        const nota = lerNota(campo.value);
        const invalido = Number.isNaN(nota);
        campo.setAttribute("aria-invalid", String(invalido));
        if (invalido) {
            invalidos.push(NOMES[campo.id]);
        } else {
            soma += nota * PESOS[campo.id];
        }
    });

    if (invalidos.length > 0) {
        elErro.textContent =
            `Informe um número de ${NOTA_MIN} a ${NOTA_MAX} em: ${invalidos.join(", ")}.`;
        elErro.hidden = false;
        mostrarResultado("invalido", "—", "Corrija as notas");
        return;
    }

    elErro.hidden = true;

    // Arredonda antes de classificar para o valor exibido
    // e a situação nunca se contradizerem (ex.: 5,96 aparece 6,0 e é Aprovado).
    const media = Math.round(soma * 10) / 10;
    const { classe, texto } = classificar(media);
    mostrarResultado(classe, formatar(media), texto);
}

/* ---------- Eventos ---------- */
form.addEventListener("input", calcular);

// Seleciona o conteúdo ao focar, facilitando a troca da nota
campos.forEach((campo) => campo.addEventListener("focus", () => campo.select()));

// O reset do formulário restaura os valores iniciais (0,0); recalcula depois disso
form.addEventListener("reset", () => setTimeout(calcular, 0));

// Evita recarregar a página se o usuário apertar Enter
form.addEventListener("submit", (evento) => evento.preventDefault());

calcular();
