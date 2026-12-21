/* =========================================================
   LISTA DE MOTIVOS
========================================================= */

const listaDeMotivos = {
    "101": "Doença / Tratamento de saúde com atestado médico",
    "102": "Falta não justificada pela família/responsável",
    "103": "Mudança de residência / Transferência escolar",/* =========================================================
   LISTA DE MOTIVOS
========================================================= */

const listaDeMotivos = {
    "101": "Doença / Tratamento de saúde com atestado médico",
    "102": "Falta não justificada pela família/responsável",
    "103": "Mudança de residência / Transferência escolar",
    "104": "Problemas de transporte / Acesso à escola",
    "105": "Suspensão ou medida disciplinar escolar",
    "atestado": "Doença / Tratamento de saúde com atestado médico",
    "doença": "Doença / Tratamento de saúde com atestado médico"
};

let contadorConsultas = 0;


/* =========================================================
   MENSAGEM INICIAL DO PAINEL DE RESULTADO
========================================================= */

function mostrarResultadoVazio() {

    document.getElementById('detalhesMeses').innerHTML = `
        <div class="resultado-vazio">
            <div>
                <div class="icone">📋</div>
                <strong>O resultado aparecerá aqui</strong>
                <br>
                <span>
                    Digite os dias letivos e as faltas e clique em
                    <strong>Verificar Situação</strong>.
                </span>
            </div>
        </div>
    `;
}


/* =========================================================
   CRIA OS CAMPOS DOS MESES
========================================================= */

function renderizarCamposMeses() {

    const qtdMeses = parseInt(document.getElementById('periodo').value);
    const container = document.getElementById('containerMeses');

    container.innerHTML = '';

    // Ao mudar o período, o resultado volta para a mensagem inicial.
    mostrarResultadoVazio();

    for (let i = 1; i <= qtdMeses; i++) {

        const row = document.createElement('div');
        row.className = 'mes-row';

        row.innerHTML = `
            <div class="mes-col">
                <label>Mês ${i} — Dias Letivos</label>
                <input type="number" class="dias-input" placeholder="Ex: 21" min="1" value="21">
            </div>

            <div class="mes-col">
                <label>Mês ${i} — Faltas</label>
                <input type="number" class="faltas-input" placeholder="Ex: 2" min="0" value="0">
            </div>
        `;

        container.appendChild(row);
    }
}


/* =========================================================
   CALCULA A FREQUÊNCIA
========================================================= */

function calcularFrequencia() {

    const etapaValor = document.getElementById('etapa').value;
    const inputsDias = document.querySelectorAll('.dias-input');
    const inputsFaltas = document.querySelectorAll('.faltas-input');
    const painelResultado = document.getElementById('detalhesMeses');

    // Pré-Escolar = 60% | Demais etapas = 75%
    const minPresenca = etapaValor.includes('Pré-Escolar') ? 0.60 : 0.75;

    let htmlMeses = '';


    /* ---------- PRIMEIRO VALIDA OS DADOS ---------- */

    for (let i = 0; i < inputsDias.length; i++) {

        const dias = parseInt(inputsDias[i].value);
        const faltas = parseInt(inputsFaltas[i].value);

        if (isNaN(dias) || dias <= 0 || isNaN(faltas) || faltas < 0) {
            alert(`Por favor, preencha os valores corretamente para o Mês ${i + 1}.`);
            return;
        }

        if (faltas > dias) {
            alert(`No Mês ${i + 1}, as faltas (${faltas}) não podem superar os dias letivos (${dias}).`);
            return;
        }
    }


    /* ---------- EFEITO DE PISCAR ---------- */

    painelResultado.classList.remove('resultado-piscando');
    void painelResultado.offsetWidth; // reinicia a animação
    painelResultado.classList.add('resultado-piscando');
    painelResultado.innerHTML = '';


    /* ---------- CALCULA OS RESULTADOS ---------- */

    for (let i = 0; i < inputsDias.length; i++) {

        const dias = parseInt(inputsDias[i].value);
        const faltas = parseInt(inputsFaltas[i].value);

        const presencaMes = (dias - faltas) / dias;
        const percentualMes = (presencaMes * 100).toFixed(1);
        const maxFaltasMes = Math.floor(dias * (1 - minPresenca));
        const dentroDoLimiteMes = presencaMes >= minPresenca;

        htmlMeses += `
            <div class="mes-card-result ${dentroDoLimiteMes ? 'dentro' : 'fora'}">

                <strong>📌 Mês ${i + 1}:</strong>
                <br>
                <strong>${dentroDoLimiteMes ? '✅ Dentro do Limite' : '❌ Acima do Limite'}</strong>
                <br><br>

- Frequência do Mês: <strong>${percentualMes}%</strong>
                <br>
- Faltas: <strong>${faltas}</strong> de <strong>${dias}</strong> dias
                <br>
- Máx. permitido: <strong>${maxFaltasMes}</strong>

            </div>
        `;
    }


    /* ---------- MOSTRA O NOVO RESULTADO (após o piscar de 500 ms) ---------- */

    setTimeout(function () {
        painelResultado.innerHTML = htmlMeses;
        painelResultado.classList.remove('resultado-piscando');
    }, 500);


    /* ---------- CONTADOR DE CONSULTAS ---------- */

    contadorConsultas++;

    // A cada 3 verificações aparece o modal.
    if (contadorConsultas % 3 === 0) {
        setTimeout(function () {
            document.getElementById('modalAnuncio').style.display = 'flex';
        }, 550);
    }
}


/* =========================================================
   CONSULTA DE MOTIVOS
========================================================= */

function buscarMotivo() {

    const termo = document.getElementById('inputMotivo').value.trim().toLowerCase();
    const divResultado = document.getElementById('resultadoBusca');

    if (termo === '') {
        divResultado.style.display = 'none';
        return;
    }

    divResultado.style.display = 'block';

    if (Object.prototype.hasOwnProperty.call(listaDeMotivos, termo)) {

        divResultado.className = 'search-result encontrado';
        divResultado.innerHTML = `
            📌 <strong>Motivo Encontrado:</strong>
            <br>
            ${listaDeMotivos[termo]}
        `;

    } else {

        divResultado.className = 'search-result nao-encontrado';
        divResultado.innerText = 'Não existente';
    }
}


/* =========================================================
   FECHAR MODAL
========================================================= */

function fecharAnuncio() {
    document.getElementById('modalAnuncio').style.display = 'none';
}


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

document.getElementById('periodo').addEventListener('change', renderizarCamposMeses);
document.getElementById('btnVerificar').addEventListener('click', calcularFrequencia);
document.getElementById('inputMotivo').addEventListener('input', buscarMotivo);
document.getElementById('btnFecharModal').addEventListener('click', fecharAnuncio);

renderizarCamposMeses();
    "104": "Problemas de transporte / Acesso à escola",
    "105": "Suspensão ou medida disciplinar escolar",
    "atestado": "Doença / Tratamento de saúde com atestado médico",
    "doença": "Doença / Tratamento de saúde com atestado médico"
};

let contadorConsultas = 0;


/* =========================================================
   MENSAGEM INICIAL DO PAINEL DE RESULTADO
========================================================= */

function mostrarResultadoVazio() {

    document.getElementById('detalhesMeses').innerHTML = `
        <div class="resultado-vazio">
            <div>
                <div class="icone">📋</div>
                <strong>O resultado aparecerá aqui</strong>
                <br>
                <span>
                    Digite os dias letivos e as faltas e clique em
                    <strong>Verificar Situação</strong>.
                </span>
            </div>
        </div>
    `;
}


/* =========================================================
   CRIA OS CAMPOS DOS MESES
========================================================= */

function renderizarCamposMeses() {

    const qtdMeses = parseInt(document.getElementById('periodo').value);
    const container = document.getElementById('containerMeses');

    container.innerHTML = '';

    // Ao mudar o período, o resultado volta para a mensagem inicial.
    mostrarResultadoVazio();

    for (let i = 1; i <= qtdMeses; i++) {

        const row = document.createElement('div');
        row.className = 'mes-row';

        row.innerHTML = `
            <div class="mes-col">
                <label>Mês ${i} — Dias Letivos</label>
                <input type="number" class="dias-input" placeholder="Ex: 21" min="1" value="21">
            </div>

            <div class="mes-col">
                <label>Mês ${i} — Faltas</label>
                <input type="number" class="faltas-input" placeholder="Ex: 2" min="0" value="0">
            </div>
        `;

        container.appendChild(row);
    }
}


/* =========================================================
   CALCULA A FREQUÊNCIA
========================================================= */

function calcularFrequencia() {

    const etapaValor = document.getElementById('etapa').value;
    const inputsDias = document.querySelectorAll('.dias-input');
    const inputsFaltas = document.querySelectorAll('.faltas-input');
    const painelResultado = document.getElementById('detalhesMeses');

    // Pré-Escolar = 60% | Demais etapas = 75%
    const minPresenca = etapaValor.includes('Pré-Escolar') ? 0.60 : 0.75;

    let htmlMeses = '';


    /* ---------- PRIMEIRO VALIDA OS DADOS ---------- */

    for (let i = 0; i < inputsDias.length; i++) {

        const dias = parseInt(inputsDias[i].value);
        const faltas = parseInt(inputsFaltas[i].value);

        if (isNaN(dias) || dias <= 0 || isNaN(faltas) || faltas < 0) {
            alert(`Por favor, preencha os valores corretamente para o Mês ${i + 1}.`);
            return;
        }

        if (faltas > dias) {
            alert(`No Mês ${i + 1}, as faltas (${faltas}) não podem superar os dias letivos (${dias}).`);
            return;
        }
    }


    /* ---------- EFEITO DE PISCAR ---------- */

    painelResultado.classList.remove('resultado-piscando');
    void painelResultado.offsetWidth; // reinicia a animação
    painelResultado.classList.add('resultado-piscando');
    painelResultado.innerHTML = '';


    /* ---------- CALCULA OS RESULTADOS ---------- */

    for (let i = 0; i < inputsDias.length; i++) {

        const dias = parseInt(inputsDias[i].value);
        const faltas = parseInt(inputsFaltas[i].value);

        const presencaMes = (dias - faltas) / dias;
        const percentualMes = (presencaMes * 100).toFixed(1);
        const maxFaltasMes = Math.floor(dias * (1 - minPresenca));
        const dentroDoLimiteMes = presencaMes >= minPresenca;

        htmlMeses += `
            <div class="mes-card-result ${dentroDoLimiteMes ? 'dentro' : 'fora'}">

                <strong>📌 Mês ${i + 1}:</strong>
                <br>
                <strong>${dentroDoLimiteMes ? '✅ Dentro do Limite' : '❌ Acima do Limite'}</strong>
                <br><br>

- Frequência do Mês: <strong>${percentualMes}%</strong>
                <br>
- Faltas: <strong>${faltas}</strong> de <strong>${dias}</strong> dias
                <br>
- Máx. permitido: <strong>${maxFaltasMes}</strong>

            </div>
        `;
    }


    /* ---------- MOSTRA O NOVO RESULTADO (após o piscar de 500 ms) ---------- */

    setTimeout(function () {
        painelResultado.innerHTML = htmlMeses;
        painelResultado.classList.remove('resultado-piscando');
    }, 500);


    /* ---------- CONTADOR DE CONSULTAS ---------- */

    contadorConsultas++;

    // A cada 3 verificações aparece o modal.
    if (contadorConsultas % 3 === 0) {
        setTimeout(function () {
            document.getElementById('modalAnuncio').style.display = 'flex';
        }, 550);
    }
}


/* =========================================================
   CONSULTA DE MOTIVOS
========================================================= */

function buscarMotivo() {

    const termo = document.getElementById('inputMotivo').value.trim().toLowerCase();
    const divResultado = document.getElementById('resultadoBusca');

    if (termo === '') {
        divResultado.style.display = 'none';
        return;
    }

    divResultado.style.display = 'block';

    if (Object.prototype.hasOwnProperty.call(listaDeMotivos, termo)) {

        divResultado.className = 'search-result encontrado';
        divResultado.innerHTML = `
            📌 <strong>Motivo Encontrado:</strong>
            <br>
            ${listaDeMotivos[termo]}
        `;

    } else {

        divResultado.className = 'search-result nao-encontrado';
        divResultado.innerText = 'Não existente';
    }
}


/* =========================================================
   FECHAR MODAL
========================================================= */

function fecharAnuncio() {
    document.getElementById('modalAnuncio').style.display = 'none';
}


/* =========================================================
   INICIALIZAÇÃO
========================================================= */

document.getElementById('periodo').addEventListener('change', renderizarCamposMeses);
document.getElementById('btnVerificar').addEventListener('click', calcularFrequencia);
document.getElementById('inputMotivo').addEventListener('input', buscarMotivo);
document.getElementById('btnFecharModal').addEventListener('click', fecharAnuncio);

renderizarCamposMeses();
