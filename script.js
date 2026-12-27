
/* =====================================
   SPACE
   ASTRONOMIA + NASA + RELÓGIO MUNDIAL
===================================== */

// CONFIGURAÇÕES

const NASA_APOD_URL =
    "https://science.nasa.gov/wp-json/wp/v2/apod-basic";

const NASA_DONKI_URL =
    "https://ccmc.gsfc.nasa.gov/DONKI-API/get";

const OPEN_METEO_GEOCODING =
    "https://geocoding-api.open-meteo.com/v1/search";

const FUSO_BRASIL = "America/Sao_Paulo";


// ELEMENTOS

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

const spaceDate = document.getElementById("spaceDate");
const spaceClock = document.getElementById("spaceClock");

const dailyImage = document.getElementById("dailyImage");
const dailyTitle = document.getElementById("dailyTitle");
const dailyDescription = document.getElementById("dailyDescription");
const dailyDate = document.getElementById("dailyDate");
const dailySource = document.getElementById("dailySource");

const eventsGrid = document.getElementById("eventsGrid");
const eventsStatus = document.getElementById("eventsStatus");


// ELEMENTOS DO RELÓGIO MUNDIAL

const worldClockSearch =
    document.getElementById("worldClockSearch");

const worldClockAdd =
    document.getElementById("worldClockAdd");

const worldClockFeedback =
    document.getElementById("worldClockFeedback");

const worldClockGrid =
    document.getElementById("worldClockGrid");


// =====================================
// FUNÇÕES GERAIS
// =====================================

function obterDataUTC(data = new Date()) {
    return data.toISOString().slice(0, 10);
}

function obterCodigoDataNASA(data = new Date()) {
    const ano = String(data.getUTCFullYear()).slice(-2);
    const mes = String(data.getUTCMonth() + 1).padStart(2, "0");
    const dia = String(data.getUTCDate()).padStart(2, "0");

    return `${ano}${mes}${dia}`;
}

function formatarData(data) {
    if (!data) return "Data não informada";

    const dataObjeto = new Date(data);

    if (Number.isNaN(dataObjeto.getTime())) {
        return data;
    }

    return dataObjeto.toLocaleDateString("pt-BR", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: "UTC"
    });
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(
        /[&<>"']/g,
        caractere => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[caractere]
    );
}


// =====================================
// TRADUÇÃO AUTOMÁTICA
// GOOGLE + MYMEMORY
// =====================================

async function traduzirTrecho(texto) {

    if (!texto || !texto.trim()) {
        return texto;
    }

    try {

        const enderecoGoogle =
            "https://translate.googleapis.com/translate_a/single" +
            "?client=gtx&sl=en&tl=pt&dt=t&q=" +
            encodeURIComponent(texto);

        const respostaGoogle = await fetch(enderecoGoogle);

        if (!respostaGoogle.ok) {
            throw new Error("Google Translate indisponível.");
        }

        const dadosGoogle = await respostaGoogle.json();

        const traducaoGoogle = dadosGoogle[0]
            .map(parte => parte[0] || "")
            .join("");

        if (traducaoGoogle.trim()) {
            return traducaoGoogle;
        }

        throw new Error("Tradução vazia.");

    } catch (erroGoogle) {

        console.warn(
            "SPACE: Google Translate indisponível. Tentando MyMemory..."
        );

    }

    try {

        const enderecoMyMemory =
            "https://api.mymemory.translated.net/get" +
            "?q=" + encodeURIComponent(texto) +
            "&langpair=en|pt";

        const respostaMyMemory = await fetch(enderecoMyMemory);

        if (!respostaMyMemory.ok) {
            throw new Error("MyMemory indisponível.");
        }

        const dadosMyMemory = await respostaMyMemory.json();

        const traducao =
            dadosMyMemory.responseData?.translatedText;

        if (
            dadosMyMemory.responseStatus === 200 &&
            traducao &&
            traducao.trim()
        ) {

            return traducao
                .replace(/&amp;/g, "&")
                .replace(/&quot;/g, '"')
                .replace(/&#39;/g, "'")
                .replace(/&lt;/g, "<")
                .replace(/&gt;/g, ">");

        }

        throw new Error("Tradução inválida.");

    } catch (erro) {

        console.error(
            "SPACE: serviços de tradução indisponíveis.",
            erro
        );

        throw new Error("Serviços de tradução indisponíveis.");

    }

}


// =====================================
// TRADUÇÃO DE TEXTOS LONGOS
// =====================================

async function traduzirTexto(texto) {

    if (!texto || !texto.trim()) {
        return texto;
    }

    const frases =
        texto.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [texto];

    const partes = [];
    let grupoAtual = "";

    for (const frase of frases) {

        const trecho = frase.trim();

        if (!trecho) continue;

        if (
            grupoAtual &&
            grupoAtual.length + trecho.length > 450
        ) {

            partes.push(grupoAtual);
            grupoAtual = "";

        }

        grupoAtual += (grupoAtual ? " " : "") + trecho;

    }

    if (grupoAtual) {
        partes.push(grupoAtual);
    }

    const traducoes = [];

    for (const parte of partes) {

        const traducao = await traduzirTrecho(parte);

        traducoes.push(traducao);

    }

    return traducoes.join(" ");

}


// =====================================
// LIMPEZA DA EXPLICAÇÃO DA NASA
// =====================================

function limparDescricaoNASA(html) {

    const documento = new DOMParser().parseFromString(
        String(html ?? ""),
        "text/html"
    );

    documento.querySelectorAll(
        "script, style, iframe, img, video, svg, nav, footer, header"
    ).forEach(elemento => elemento.remove());

    let texto = documento.body.textContent || "";

    texto = texto
        .replace(/APOD Submissions Gallery:[\s\S]*/i, "")
        .replace(/Jigsaw Challenge:[\s\S]*/i, "")
        .replace(/Tomorrow's picture:[\s\S]*/i, "")
        .replace(/Tomorrow’s picture:[\s\S]*/i, "")
        .replace(/^Explanation:\s*/i, "")
        .replace(/\s+/g, " ")
        .trim();

    return texto;
}


async function traduzirDescricaoNASA(html) {

    const textoOriginal = limparDescricaoNASA(html);

    if (!textoOriginal) {
        return "Explicação não disponível.";
    }

    try {

        return await traduzirTexto(textoOriginal);

    } catch (erro) {

        console.error(
            "SPACE: falha ao traduzir a explicação:",
            erro
        );

        return (
            "Não foi possível traduzir a explicação neste momento. " +
            "Tente atualizar a página."
        );

    }

}


// =====================================
// DATA E HORÁRIO DE BRASÍLIA
// =====================================

function atualizarRelogioUTC() {

    const agora = new Date();

    if (spaceDate) {

        spaceDate.textContent =
            agora.toLocaleDateString("pt-BR", {
                day: "2-digit",
                month: "long",
                year: "numeric",
                timeZone: FUSO_BRASIL
            }).toUpperCase();

    }

    if (spaceClock) {

        spaceClock.textContent =
            agora.toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
                timeZone: FUSO_BRASIL
            });

    }

}


// =====================================
// RELÓGIO MUNDIAL
// =====================================

// Locais adicionados pelo visitante.

const locaisMundiais = new Map();


// FORMATAÇÃO DOS HORÁRIOS

function formatarHorarioMundial(fuso) {

    return new Intl.DateTimeFormat("pt-BR", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: fuso
    }).format(new Date());

}


function formatarDataMundial(fuso) {

    return new Intl.DateTimeFormat("pt-BR", {
        weekday: "long",
        day: "2-digit",
        month: "long",
        year: "numeric",
        timeZone: fuso
    }).format(new Date());

}


function obterAbreviacaoFuso(fuso) {

    try {

        const partes = new Intl.DateTimeFormat("pt-BR", {
            timeZone: fuso,
            timeZoneName: "short"
        }).formatToParts(new Date());

        return partes.find(
            parte => parte.type === "timeZoneName"
        )?.value || fuso;

    } catch (erro) {

        return fuso;

    }

}


// ATUALIZA TODOS OS RELÓGIOS

function atualizarRelogiosMundiais() {

    if (!worldClockGrid) return;

    worldClockGrid
        .querySelectorAll(".world-clock-card")
        .forEach(cartao => {

            const fuso = cartao.dataset.timezone;

            if (!fuso) return;

            const horario = cartao.querySelector(
                ".world-clock-hours"
            );

            const data = cartao.querySelector(
                ".world-clock-date"
            );

            const zona = cartao.querySelector(
                ".world-clock-zone"
            );

            if (horario) {
                horario.textContent =
                    formatarHorarioMundial(fuso);
            }

            if (data) {
                data.textContent =
                    formatarDataMundial(fuso).toUpperCase();
            }

            if (zona) {
                zona.textContent =
                    obterAbreviacaoFuso(fuso) + " · " + fuso;
            }

        });

}


// FEEDBACK DA PESQUISA

function mostrarFeedback(mensagem, tipo = "normal") {

    if (!worldClockFeedback) return;

    worldClockFeedback.textContent = mensagem;

    worldClockFeedback.dataset.type = tipo;

}


// CRIAR CARTÃO DE UM LOCAL

function criarCartaoRelogio(local) {

    const cartao = document.createElement("article");

    cartao.className = "world-clock-card";

    cartao.dataset.timezone = local.timezone;
    cartao.dataset.id = local.id;

    cartao.innerHTML = `

        <div class="world-clock-card-top">

            <div>

                <span class="world-clock-live">
                    <span class="status-dot"></span>
                    HORÁRIO EM TEMPO REAL
                </span>

                <h3>${escaparHTML(local.nome)}</h3>

                <p class="world-clock-country">
                    ${escaparHTML(local.pais)}
                </p>

            </div>

            <span class="world-clock-globe">◉</span>

        </div>

        <div class="world-clock-time">
            <span class="world-clock-hours">--:--:--</span>
        </div>

        <div class="world-clock-card-bottom">

            <span class="world-clock-date">
                CARREGANDO DATA...
            </span>

            <span class="world-clock-zone">
                ${escaparHTML(local.timezone)}
            </span>

        </div>

        <button
            class="world-clock-remove"
            type="button"
            aria-label="Remover ${escaparHTML(local.nome)}"
        >
            REMOVER LOCAL ×
        </button>

    `;

    cartao.querySelector(".world-clock-remove")
        .addEventListener("click", () => {

            removerLocalMundial(local.id);

        });

    return cartao;

}


// ADICIONAR LOCAL AO PAINEL

function adicionarLocalMundial(local) {

    if (!worldClockGrid) return;

    const duplicado = Array.from(
        worldClockGrid.querySelectorAll(".world-clock-card")
    ).some(cartao =>
        cartao.dataset.timezone === local.timezone
    );

    if (duplicado) {

        mostrarFeedback(
            "ESTE FUSO HORÁRIO JÁ ESTÁ NO SEU PAINEL.",
            "error"
        );

        return;

    }

    const id = crypto.randomUUID
        ? crypto.randomUUID()
        : String(Date.now() + Math.random());

    const novoLocal = {
        id,
        nome: local.nome,
        pais: local.pais,
        timezone: local.timezone
    };

    locaisMundiais.set(id, novoLocal);

    const cartao = criarCartaoRelogio(novoLocal);

    worldClockGrid.appendChild(cartao);

    atualizarRelogiosMundiais();

    mostrarFeedback(
        `${novoLocal.nome.toUpperCase()} ADICIONADO AO PAINEL.`,
        "success"
    );

}


// REMOVER LOCAL

function removerLocalMundial(id) {

    const cartao = worldClockGrid.querySelector(
        `[data-id="${CSS.escape(id)}"]`
    );

    if (cartao) {
        cartao.remove();
    }

    locaisMundiais.delete(id);

    mostrarFeedback(
        "LOCAL REMOVIDO DO SEU PAINEL.",
        "normal"
    );

}


// =====================================
// PESQUISA DE CIDADES
// OPEN-METEO GEOCODING API
// =====================================

async function pesquisarLocalMundial(consulta) {

    const endereco =
        `${OPEN_METEO_GEOCODING}` +
        `?name=${encodeURIComponent(consulta)}` +
        `&count=10` +
        `&language=pt` +
        `&format=json`;

    const resposta = await fetch(endereco);

    if (!resposta.ok) {
        throw new Error("Falha na consulta de localização.");
    }

    const dados = await resposta.json();

    return dados.results || [];

}


// NOME COMPLETO DO LOCAL

function obterNomeLocal(resultado) {

    const partes = [
        resultado.name,
        resultado.admin1,
        resultado.country
    ].filter(Boolean);

    return resultado.name || "Local desconhecido";

}


function obterPaisLocal(resultado) {

    return [
        resultado.admin1,
        resultado.country
    ].filter(Boolean).join(", ") || "Localização identificada";

}


// PESQUISAR E ADICIONAR

async function adicionarLocalPesquisado() {

    if (!worldClockSearch || !worldClockAdd) return;

    const consulta = worldClockSearch.value.trim();

    if (!consulta) {

        mostrarFeedback(
            "DIGITE UMA CIDADE, ESTADO OU PAÍS.",
            "error"
        );

        worldClockSearch.focus();

        return;

    }

    worldClockAdd.disabled = true;

    worldClockAdd.textContent = "PESQUISANDO...";

    mostrarFeedback(
        "CONSULTANDO LOCALIZAÇÕES E FUSOS HORÁRIOS...",
        "normal"
    );

    try {

        const resultados =
            await pesquisarLocalMundial(consulta);

        if (!resultados.length) {

            mostrarFeedback(
                "NENHUM LOCAL ENCONTRADO. TENTE OUTRA PESQUISA.",
                "error"
            );

            return;

        }

        // Seleciona o resultado mais relevante.
        // A API retorna o fuso horário correspondente.

        const resultado = resultados.find(item =>
            item.timezone
        );

        if (!resultado) {

            mostrarFeedback(
                "NÃO FOI POSSÍVEL IDENTIFICAR O FUSO HORÁRIO.",
                "error"
            );

            return;

        }

        adicionarLocalMundial({

            nome: obterNomeLocal(resultado),

            pais: obterPaisLocal(resultado),

            timezone: resultado.timezone

        });

        worldClockSearch.value = "";

    } catch (erro) {

        console.error(
            "SPACE: erro ao pesquisar localização:",
            erro
        );

        mostrarFeedback(
            "NÃO FOI POSSÍVEL PESQUISAR O LOCAL. VERIFIQUE SUA CONEXÃO.",
            "error"
        );

    } finally {

        worldClockAdd.disabled = false;

        worldClockAdd.innerHTML =
            'ADICIONAR <span>+</span>';

    }

}


// EVENTOS DO CAMPO DE PESQUISA

if (worldClockAdd) {

    worldClockAdd.addEventListener(
        "click",
        adicionarLocalPesquisado
    );

}

if (worldClockSearch) {

    worldClockSearch.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            adicionarLocalPesquisado();

        }

    });

}


// INICIALIZAÇÃO DO RELÓGIO MUNDIAL

function iniciarRelogioMundial() {

    atualizarRelogiosMundiais();

    setInterval(atualizarRelogiosMundiais, 1000);

    console.log(
        "SPACE: relógio mundial iniciado!"
    );

}


// =====================================
// CONSULTA NASA
// =====================================

async function consultarNASA(url) {

    const resposta = await fetch(url, {
        method: "GET",
        cache: "no-store"
    });

    if (!resposta.ok) {
        throw new Error(`Erro HTTP ${resposta.status}`);
    }

    return await resposta.json();

}


// =====================================
// IMAGEM ASTRONÔMICA DO DIA
// =====================================

async function carregarImagemDoDia() {

    if (
        !dailyImage ||
        !dailyTitle ||
        !dailyDescription ||
        !dailyDate
    ) {

        console.error(
            "SPACE: elementos da imagem do dia não encontrados."
        );

        return;

    }

    dailyTitle.textContent =
        "Buscando imagem astronômica...";

    dailyDescription.textContent =
        "Estabelecendo conexão com os servidores da NASA.";

    dailyDate.textContent =
        "DATA: CARREGANDO...";

    dailyImage.innerHTML = `
        <div class="daily-loading">
            <span>✦</span>
            <p>CARREGANDO IMAGEM...</p>
        </div>
    `;

    try {

        let dados = null;

        const codigoData = obterCodigoDataNASA();

        try {

            dados = await consultarNASA(
                `${NASA_APOD_URL}/${codigoData}`
            );

        } catch (erroData) {

            console.warn(
                "SPACE: publicação do dia indisponível. Buscando a mais recente.",
                erroData
            );

        }

        if (!dados || !dados.title) {

            const recentes = await consultarNASA(
                `${NASA_APOD_URL}?per_page=10`
            );

            if (Array.isArray(recentes) && recentes.length > 0) {

                dados = recentes.find(item =>
                    item.media_type === "image" &&
                    (item.hdurl || item.image_url)
                ) || recentes[0];

            } else if (recentes && recentes.title) {

                dados = recentes;

            }

        }

        if (!dados || !dados.title) {

            throw new Error(
                "A NASA não retornou uma publicação válida."
            );

        }

        const titulo =
            dados.title || "Imagem astronômica";

        const descricao =
            dados.explanation ||
            dados.description ||
            "Confira esta publicação astronômica da NASA.";

        const imagem =
            dados.hdurl ||
            dados.image_url;

        const data =
            dados.date ||
            obterDataUTC();

        dailyTitle.textContent =
            "TRADUZINDO TÍTULO...";

        let tituloTraduzido;

        try {

            tituloTraduzido =
                await traduzirTexto(titulo);

        } catch (erro) {

            console.error(
                "SPACE: falha ao traduzir o título:",
                erro
            );

            tituloTraduzido =
                "Título temporariamente indisponível.";

        }

        dailyTitle.textContent = tituloTraduzido;

        dailyDescription.textContent =
            "TRADUZINDO EXPLICAÇÃO ASTRONÔMICA...";

        dailyDescription.textContent =
            await traduzirDescricaoNASA(descricao);

        dailyDate.textContent =
            `DATA: ${formatarData(data)}`;

        if (dailySource) {

            dailySource.href =
                dados.permalink ||
                dados.url ||
                "https://science.nasa.gov/";

            dailySource.target = "_blank";

            dailySource.rel =
                "noopener noreferrer";

        }

        if (
            dados.media_type === "video" ||
            dados.media_type === "iframe"
        ) {

            const enderecoVideo =
                dados.url ||
                dados.permalink;

            dailyImage.innerHTML = `
                <div class="daily-loading">
                    <span>▶</span>
                    <p>PUBLICAÇÃO EM VÍDEO</p>

                    <a
                        href="${escaparHTML(enderecoVideo)}"
                        target="_blank"
                        rel="noopener noreferrer"
                        style="color:#75c8ff;font-size:11px;"
                    >
                        ASSISTIR PUBLICAÇÃO →
                    </a>
                </div>
            `;

        } else if (imagem) {

            dailyImage.innerHTML = `
                <img
                    src="${escaparHTML(imagem)}"
                    alt="${escaparHTML(tituloTraduzido)}"
                    loading="lazy"
                >
            `;

            const imagemElemento =
                dailyImage.querySelector("img");

            imagemElemento.addEventListener("error", () => {

                dailyImage.innerHTML = `
                    <div class="daily-loading">
                        <span>⚠</span>
                        <p>IMAGEM INDISPONÍVEL</p>
                    </div>
                `;

            });

        } else {

            throw new Error(
                "A publicação não possui uma imagem disponível."
            );

        }

        console.log(
            "SPACE: imagem astronômica carregada!",
            dados
        );

    } catch (erro) {

        console.error(
            "SPACE: erro na imagem do dia:",
            erro
        );

        dailyTitle.textContent =
            "Imagem temporariamente indisponível";

        dailyDescription.textContent =
            "Não foi possível acessar a publicação da NASA. " +
            "Verifique sua conexão e tente novamente.";

        dailyDate.textContent =
            "DATA: INDISPONÍVEL";

        dailyImage.innerHTML = `
            <div class="daily-loading">
                <span>✦</span>
                <p>CONEXÃO INDISPONÍVEL</p>
            </div>
        `;

    }

}


// =====================================
// ACONTECIMENTOS CELESTES
// NASA DONKI
// =====================================

function criarURLDonki(tipo, inicio, fim) {

    return (
        `${NASA_DONKI_URL}/${tipo}` +
        `?startDate=${inicio}` +
        `&endDate=${fim}`
    );

}


async function buscarEvento(tipo, inicio, fim) {

    const dados = await consultarNASA(
        criarURLDonki(tipo, inicio, fim)
    );

    return Array.isArray(dados) ? dados : [];

}


function criarCartaoEvento(evento) {

    return `
        <article class="event-card">

            <div class="event-card-icon">
                ${evento.icone}
            </div>

            <span class="event-category">
                ${escaparHTML(evento.categoria)}
            </span>

            <h3>
                ${escaparHTML(evento.titulo)}
            </h3>

            <p>
                ${escaparHTML(evento.descricao)}
            </p>

            <p style="
                margin-top:15px;
                color:#75c8ff;
                font-size:9px;
                font-weight:800;
            ">
                ${escaparHTML(evento.data)}
            </p>

        </article>
    `;

}


async function carregarEventosEspaciais() {

    if (!eventsGrid || !eventsStatus) {

        console.error(
            "SPACE: elementos de eventos não encontrados."
        );

        return;

    }

    eventsStatus.textContent =
        "CONSULTANDO REGISTROS DA NASA...";

    eventsGrid.innerHTML = "";

    const hoje = new Date();

    const inicio = new Date(hoje);

    inicio.setUTCDate(
        inicio.getUTCDate() - 7
    );

    const dataInicio = obterDataUTC(inicio);
    const dataFim = obterDataUTC(hoje);

    try {

        const resultados = await Promise.allSettled([

            buscarEvento("FLR", dataInicio, dataFim),

            buscarEvento("CME", dataInicio, dataFim),

            buscarEvento("GST", dataInicio, dataFim)

        ]);

        const eventos = [];

        let consultasComErro = 0;

        resultados.forEach(resultado => {

            if (resultado.status === "rejected") {

                consultasComErro++;

                console.warn(
                    "SPACE: uma consulta DONKI falhou:",
                    resultado.reason
                );

            }

        });

        // EXPLOSÕES SOLARES

        if (resultados[0].status === "fulfilled") {

            resultados[0].value.forEach(item => {

                eventos.push({

                    categoria: "EXPLOSÃO SOLAR",

                    titulo:
                        `Explosão solar ${item.classType || ""}`,

                    descricao:
                        "Registro de uma erupção solar detectada " +
                        "pelos instrumentos de observação espacial.",

                    data: formatarData(item.beginTime),

                    dataOrdenacao: item.beginTime,

                    icone: "☀"

                });

            });

        }

        // EJEÇÕES DE MASSA CORONAL

        if (resultados[1].status === "fulfilled") {

            resultados[1].value.forEach(item => {

                eventos.push({

                    categoria: "ATIVIDADE SOLAR",

                    titulo: "Ejeção de massa coronal",

                    descricao:
                        "A NASA registrou uma ejeção de material " +
                        "da coroa solar. Esses eventos podem afetar " +
                        "o ambiente espacial.",

                    data: formatarData(item.startTime),

                    dataOrdenacao: item.startTime,

                    icone: "✦"

                });

            });

        }

        // TEMPESTADES GEOMAGNÉTICAS

        if (resultados[2].status === "fulfilled") {

            resultados[2].value.forEach(item => {

                eventos.push({

                    categoria: "TEMPESTADE GEOMAGNÉTICA",

                    titulo: "Atividade geomagnética",

                    descricao:
                        "Foi registrado um evento geomagnético " +
                        "relacionado à interação entre o vento solar " +
                        "e o campo magnético terrestre.",

                    data: formatarData(item.startTime),

                    dataOrdenacao: item.startTime,

                    icone: "🌍"

                });

            });

        }

        eventos.sort((a, b) => {

            return new Date(b.dataOrdenacao) -
                new Date(a.dataOrdenacao);

        });

        const eventosExibidos =
            eventos.slice(0, 6);

        if (eventosExibidos.length === 0) {

            if (consultasComErro === 3) {

                eventsGrid.innerHTML = `
                    <article class="event-card">

                        <div class="event-card-icon">⚠</div>

                        <span class="event-category">
                            CONEXÃO INDISPONÍVEL
                        </span>

                        <h3>Não foi possível obter os dados</h3>

                        <p>
                            As consultas à NASA não foram concluídas.
                            Tente novamente mais tarde.
                        </p>

                    </article>
                `;

                eventsStatus.textContent =
                    "FALHA NA CONSULTA DOS DADOS";

            } else {

                eventsGrid.innerHTML = `
                    <article class="event-card">

                        <div class="event-card-icon">✦</div>

                        <span class="event-category">
                            CONSULTA CONCLUÍDA
                        </span>

                        <h3>Nenhum registro encontrado</h3>

                        <p>
                            Não foram encontrados registros nessas
                            categorias no período consultado.
                        </p>

                    </article>
                `;

                eventsStatus.textContent =
                    "CONSULTA CONCLUÍDA · SEM REGISTROS";

            }

            return;

        }

        eventsGrid.innerHTML = eventosExibidos
            .map(criarCartaoEvento)
            .join("");

        eventsStatus.textContent =
            `DADOS DA NASA · ${eventosExibidos.length} REGISTROS EXIBIDOS`;

        if (consultasComErro > 0) {

            eventsStatus.textContent +=
                " · CONSULTA PARCIAL";

        }

        console.log(
            "SPACE: eventos espaciais carregados!",
            eventos
        );

    } catch (erro) {

        console.error(
            "SPACE: erro ao consultar eventos:",
            erro
        );

        eventsStatus.textContent =
            "NÃO FOI POSSÍVEL COMPLETAR A CONSULTA";

        eventsGrid.innerHTML = `
            <article class="event-card">

                <div class="event-card-icon">⚠</div>

                <span class="event-category">
                    CONEXÃO INDISPONÍVEL
                </span>

                <h3>Dados temporariamente indisponíveis</h3>

                <p>
                    Não foi possível consultar os registros
                    da NASA. Tente novamente mais tarde.
                </p>

            </article>
        `;

    }

}


// =====================================
// SISTEMA DOS PLANETAS
// =====================================

const planetas = {

    mercurio: {
        nome: "Mercúrio",
        ordem: "01",
        tipo: "Planeta rochoso",
        temperatura: "167 °C (média aproximada)",
        rotacao: "58,6 dias terrestres",
        translacao: "88 dias terrestres",
        luas: "0",
        descricao:
            "Mercúrio é o menor planeta do Sistema Solar " +
            "e o mais próximo do Sol. Sua superfície apresenta " +
            "muitas crateras."
    },

    venus: {
        nome: "Vênus",
        ordem: "02",
        tipo: "Planeta rochoso",
        temperatura: "465 °C (média aproximada)",
        rotacao: "243 dias terrestres (retrógrada)",
        translacao: "225 dias terrestres",
        luas: "0",
        descricao:
            "Vênus possui uma atmosfera muito densa, rica em " +
            "dióxido de carbono. Sua superfície apresenta " +
            "temperaturas extremamente elevadas."
    },

    terra: {
        nome: "Terra",
        ordem: "03",
        tipo: "Planeta rochoso",
        temperatura: "15 °C (média aproximada)",
        rotacao: "23 h 56 min",
        translacao: "365,25 dias",
        luas: "1",
        descricao:
            "A Terra é o nosso planeta. Possui água líquida " +
            "na superfície e, até onde sabemos, é o único " +
            "mundo conhecido que abriga vida."
    },

    marte: {
        nome: "Marte",
        ordem: "04",
        tipo: "Planeta rochoso",
        temperatura: "-65 °C (média aproximada)",
        rotacao: "24 h 37 min",
        translacao: "687 dias terrestres",
        luas: "2",
        descricao:
            "Marte é conhecido como planeta vermelho por causa " +
            "dos minerais ricos em ferro presentes em seu solo. " +
            "É um dos principais alvos da exploração espacial."
    },

    jupiter: {
        nome: "Júpiter",
        ordem: "05",
        tipo: "Gigante gasoso",
        temperatura: "-110 °C (aproximada)",
        rotacao: "9 h 56 min",
        translacao: "11,86 anos terrestres",
        luas: "Muitas luas conhecidas",
        descricao:
            "Júpiter é o maior planeta do Sistema Solar. " +
            "Sua atmosfera apresenta grandes tempestades, " +
            "incluindo a famosa Grande Mancha Vermelha."
    },

    saturno: {
        nome: "Saturno",
        ordem: "06",
        tipo: "Gigante gasoso",
        temperatura: "-140 °C (aproximada)",
        rotacao: "10 h 33 min (aproximada)",
        translacao: "29,4 anos terrestres",
        luas: "Muitas luas conhecidas",
        descricao:
            "Saturno é famoso por seu amplo sistema de anéis, " +
            "composto principalmente de partículas de gelo, " +
            "poeira e fragmentos rochosos."
    },

    urano: {
        nome: "Urano",
        ordem: "07",
        tipo: "Gigante de gelo",
        temperatura: "-195 °C (aproximada)",
        rotacao: "17 h 14 min (retrógrada)",
        translacao: "84 anos terrestres",
        luas: "Muitas luas conhecidas",
        descricao:
            "Urano possui uma coloração azul-esverdeada devido " +
            "ao metano em sua atmosfera. Seu eixo de rotação " +
            "é extremamente inclinado."
    },

    netuno: {
        nome: "Netuno",
        ordem: "08",
        tipo: "Gigante de gelo",
        temperatura: "-200 °C (aproximada)",
        rotacao: "16 h 6 min (aproximada)",
        translacao: "164,8 anos terrestres",
        luas: "Muitas luas conhecidas",
        descricao:
            "Netuno é um planeta distante e muito frio. " +
            "Sua atmosfera apresenta ventos extremamente rápidos."
    }

};


// =====================================
// MODAL DOS PLANETAS
// =====================================

function abrirDetalhesPlaneta(chave) {

    const planeta = planetas[chave];

    if (!planeta) return;

    const modalAntigo =
        document.getElementById("planetModal");

    if (modalAntigo) {
        modalAntigo.remove();
    }

    const modal = document.createElement("div");

    modal.id = "planetModal";

    modal.style.cssText = `
        position:fixed;
        inset:0;
        z-index:3000;
        display:flex;
        align-items:center;
        justify-content:center;
        padding:20px;
        background:rgba(2,5,15,.92);
        backdrop-filter:blur(12px);
    `;

    modal.innerHTML = `

        <div style="
            width:100%;
            max-width:550px;
            max-height:90vh;
            overflow-y:auto;
            padding:30px;
            background:#0d172d;
            border:1px solid rgba(54,168,255,.35);
            box-shadow:0 0 60px rgba(54,168,255,.12);
            position:relative;
        ">

            <button
                id="closePlanetModal"
                type="button"
                aria-label="Fechar"
                style="
                    position:absolute;
                    top:15px;
                    right:18px;
                    border:0;
                    background:none;
                    color:white;
                    font-size:28px;
                    cursor:pointer;
                "
            >
                ×
            </button>

            <span style="
                color:#36a8ff;
                font-size:10px;
                font-weight:900;
                letter-spacing:2px;
            ">
                PLANETA ${planeta.ordem} / SISTEMA SOLAR
            </span>

            <h2 style="
                font-family:'Barlow Condensed',sans-serif;
                font-size:48px;
                margin:15px 0;
            ">
                ${planeta.nome.toUpperCase()}.
            </h2>

            <p style="
                color:#aab8d0;
                font-size:12px;
                line-height:1.9;
                margin-bottom:25px;
            ">
                ${planeta.descricao}
            </p>

            <div style="
                display:grid;
                grid-template-columns:1fr 1fr;
                gap:12px;
            ">

                ${criarDadoPlaneta("TIPO", planeta.tipo)}

                ${criarDadoPlaneta("TEMPERATURA", planeta.temperatura)}

                ${criarDadoPlaneta("ROTAÇÃO", planeta.rotacao)}

                ${criarDadoPlaneta("TRANSLAÇÃO", planeta.translacao)}

                ${criarDadoPlaneta("SATÉLITES NATURAIS", planeta.luas)}

            </div>

            <p style="
                margin-top:20px;
                color:#7185a6;
                font-size:9px;
                line-height:1.7;
            ">
                Valores aproximados. Algumas características
                podem variar conforme o método de medição.
            </p>

        </div>

    `;

    document.body.appendChild(modal);

    document.body.style.overflow = "hidden";

    document.getElementById("closePlanetModal")
        .addEventListener("click", fecharDetalhesPlaneta);

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            fecharDetalhesPlaneta();
        }

    });

}


function criarDadoPlaneta(titulo, valor) {

    return `

        <div style="
            padding:15px;
            background:#111f39;
            border:1px solid rgba(130,170,255,.12);
        ">

            <span style="
                display:block;
                color:#36a8ff;
                font-size:8px;
                font-weight:900;
                letter-spacing:1px;
                margin-bottom:8px;
            ">
                ${escaparHTML(titulo)}
            </span>

            <strong style="
                color:white;
                font-size:12px;
                line-height:1.5;
            ">
                ${escaparHTML(valor)}
            </strong>

        </div>

    `;

}


function fecharDetalhesPlaneta() {

    const modal =
        document.getElementById("planetModal");

    if (modal) {
        modal.remove();
    }

    document.body.style.overflow = "";

}


// =====================================
// CLIQUES NOS PLANETAS
// =====================================

document.querySelectorAll(".planet-button")
    .forEach(botao => {

        botao.addEventListener("click", () => {

            abrirDetalhesPlaneta(
                botao.dataset.planet
            );

        });

    });


// =====================================
// MENU MOBILE
// =====================================

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const aberto =
            navbar.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(aberto)
        );

        menuToggle.textContent =
            aberto ? "×" : "☰";

    });

    navbar.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {

            navbar.classList.remove("open");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.textContent = "☰";

        });

    });

}


// =====================================
// TECLA ESC
// =====================================

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        fecharDetalhesPlaneta();

        if (navbar) {
            navbar.classList.remove("open");
        }

        if (menuToggle) {

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    }

});


// =====================================
// INICIALIZAÇÃO
// =====================================

async function iniciarSPACE() {

    console.log("SPACE: iniciando sistema...");

    // HORÁRIO DE BRASÍLIA

    atualizarRelogioUTC();

    setInterval(atualizarRelogioUTC, 1000);

    // RELÓGIO MUNDIAL

    iniciarRelogioMundial();

    // DADOS ASTRONÔMICOS

    await Promise.allSettled([

        carregarImagemDoDia(),

        carregarEventosEspaciais()

    ]);

    console.log(
        "SPACE: inicialização concluída!"
    );

}

iniciarSPACE();
