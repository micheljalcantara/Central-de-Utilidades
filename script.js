// Projeto Integrador - Central de Utilidades
// Etapa 3: DOM, eventos e formulários (Tópicos 7, 8 e 9).

// Funções de cálculo reaproveitadas das etapas anteriores.
function calcularDesconto(preco, percentual) {
    return preco - (preco * percentual / 100);
}

function calcularParcela(valor, quantidade) {
    return valor / quantidade;
}

function calcularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;

    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporte;

        if (!Number.isFinite(saldo)) {
            return saldo;
        }
    }

    return saldo;
}

function somarDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return total;
}

function calcularValorPorPessoa(total, pessoas) {
    return total / pessoas;
}

function mostrarMensagem(elemento, texto, cor) {
    elemento.textContent = texto;
    elemento.style.color = cor;
}

// Usa operações aritméticas para exibir os valores com até duas casas decimais.
// O arredondamento acontece na apresentação, sem alterar os cálculos mensais.
function arredondarValor(valor) {
    const centavos = valor * 100;

    if (!Number.isFinite(centavos)) {
        return valor;
    }

    const resto = centavos % 1;
    let inteiro = centavos - resto;

    if (resto >= 0.5) {
        inteiro = inteiro + 1;
    } else if (resto <= -0.5) {
        inteiro = inteiro - 1;
    }

    return inteiro / 100;
}

// Calculadora de descontos.
const formularioDesconto = document.querySelector("#formulario-desconto");
const campoPreco = document.querySelector("#preco");
const campoPercentual = document.querySelector("#percentual");
const mensagemDesconto = document.querySelector("#mensagem-desconto");
const resultadoDesconto = document.querySelector("#resultado-desconto");

formularioDesconto.addEventListener("submit", function(event) {
    event.preventDefault();
    resultadoDesconto.textContent = "";
    mostrarMensagem(mensagemDesconto, "", "black");

    const preco = Number(campoPreco.value);
    const percentual = Number(campoPercentual.value);

    if (campoPreco.value.trim() === "" || !Number.isFinite(preco) || preco <= 0) {
        mostrarMensagem(mensagemDesconto, "Informe um preço válido, maior que zero.", "red");
        return;
    }

    if (campoPercentual.value.trim() === "" || !Number.isFinite(percentual) ||
        percentual < 0 || percentual > 100) {
        mostrarMensagem(mensagemDesconto, "Informe um desconto entre 0 e 100%.", "red");
        return;
    }

    const final = calcularDesconto(preco, percentual);
    const economia = preco - final;

    if (!Number.isFinite(final) || !Number.isFinite(economia)) {
        mostrarMensagem(mensagemDesconto, "Os valores informados são muito altos para este cálculo.", "red");
        return;
    }

    // Apenas valores numéricos validados são inseridos no HTML dos resultados.
    resultadoDesconto.innerHTML =
        "<p>Preço original: <strong>R$ " + arredondarValor(preco) + "</strong></p>" +
        "<p>Desconto: <strong>" + percentual + "%</strong></p>" +
        "<p>Valor economizado: <strong>R$ " + arredondarValor(economia) + "</strong></p>" +
        "<p>Preço final: <strong>R$ " + arredondarValor(final) + "</strong></p>";
});

// Calculadora de parcelas sem juros.
const formularioParcelas = document.querySelector("#formulario-parcelas");
const campoCompra = document.querySelector("#valor-compra");
const campoParcelas = document.querySelector("#quantidade-parcelas");
const mensagemParcelas = document.querySelector("#mensagem-parcelas");
const resultadoParcelas = document.querySelector("#resultado-parcelas");

formularioParcelas.addEventListener("submit", function(event) {
    event.preventDefault();
    resultadoParcelas.textContent = "";
    mostrarMensagem(mensagemParcelas, "", "black");

    const valor = Number(campoCompra.value);
    const quantidade = Number(campoParcelas.value);

    if (campoCompra.value.trim() === "" || !Number.isFinite(valor) || valor <= 0) {
        mostrarMensagem(mensagemParcelas, "Informe um valor de compra válido, maior que zero.", "red");
        return;
    }

    if (campoParcelas.value.trim() === "" || !Number.isFinite(quantidade) ||
        quantidade <= 0 || quantidade % 1 !== 0) {
        mostrarMensagem(mensagemParcelas, "A quantidade de parcelas deve ser um número inteiro maior que zero.", "red");
        return;
    }

    const parcela = calcularParcela(valor, quantidade);
    resultadoParcelas.innerHTML =
        "<p>Total da compra: <strong>R$ " + arredondarValor(valor) + "</strong></p>" +
        "<p>Quantidade de parcelas: <strong>" + quantidade + "</strong></p>" +
        "<p>Valor por parcela: <strong>R$ " + arredondarValor(parcela) + "</strong></p>";
});

// Simulador de investimentos: primeiro o rendimento, depois o aporte mensal.
const formularioInvestimento = document.querySelector("#formulario-investimento");
const campoInicial = document.querySelector("#inicial");
const campoAporte = document.querySelector("#aporte");
const campoTaxa = document.querySelector("#taxa");
const campoMeses = document.querySelector("#meses");
const mensagemInvestimento = document.querySelector("#mensagem-investimento");
const resultadoInvestimento = document.querySelector("#resultado-investimento");

formularioInvestimento.addEventListener("submit", function(event) {
    event.preventDefault();
    resultadoInvestimento.textContent = "";
    mostrarMensagem(mensagemInvestimento, "", "black");

    const inicial = Number(campoInicial.value);
    const aporte = Number(campoAporte.value);
    const taxa = Number(campoTaxa.value);
    const meses = Number(campoMeses.value);

    if (campoInicial.value.trim() === "" || campoAporte.value.trim() === "" ||
        campoTaxa.value.trim() === "" || campoMeses.value.trim() === "") {
        mostrarMensagem(mensagemInvestimento, "Preencha os quatro campos do investimento.", "red");
        return;
    }

    if (!Number.isFinite(inicial) || !Number.isFinite(aporte) || !Number.isFinite(taxa) ||
        inicial < 0 || aporte < 0 || taxa < 0) {
        mostrarMensagem(mensagemInvestimento, "O valor inicial, o aporte e a taxa devem ser números iguais ou maiores que zero.", "red");
        return;
    }

    if (!Number.isFinite(meses) || meses <= 0 || meses % 1 !== 0) {
        mostrarMensagem(mensagemInvestimento, "O período deve ser um número inteiro de meses, maior que zero.", "red");
        return;
    }

    const saldoFinal = calcularInvestimento(inicial, aporte, taxa, meses);
    const totalInvestido = inicial + aporte * meses;
    const rendimento = saldoFinal - totalInvestido;

    if (!Number.isFinite(saldoFinal) || !Number.isFinite(totalInvestido) || !Number.isFinite(rendimento)) {
        mostrarMensagem(mensagemInvestimento, "Os valores informados são muito altos para esta simulação.", "red");
        return;
    }

    resultadoInvestimento.innerHTML =
        "<p>Saldo final: <strong>R$ " + arredondarValor(saldoFinal) + "</strong></p>" +
        "<p>Total investido: <strong>R$ " + arredondarValor(totalInvestido) + "</strong></p>" +
        "<p>Rendimento obtido: <strong>R$ " + arredondarValor(rendimento) + "</strong></p>";
});

// Divisor de despesas: os dados continuam em um array de objetos.
let despesas = [];
const formularioDespesa = document.querySelector("#formulario-despesa");
const campoDescricao = document.querySelector("#descricao-despesa");
const campoValorDespesa = document.querySelector("#valor-despesa");
const mensagemDespesa = document.querySelector("#mensagem-despesa");
const listaDespesas = document.querySelector("#lista-despesas");
const listaVazia = document.querySelector("#lista-vazia");
const campoPessoas = document.querySelector("#pessoas");
const mensagemPessoas = document.querySelector("#mensagem-pessoas");
const quantidadeDespesas = document.querySelector("#quantidade-despesas");
const totalDespesas = document.querySelector("#total-despesas");
const valorPorPessoa = document.querySelector("#valor-por-pessoa");

function atualizarDivisao() {
    const total = somarDespesas(despesas);
    const pessoas = Number(campoPessoas.value);

    quantidadeDespesas.textContent = despesas.length;
    totalDespesas.textContent = "R$ " + arredondarValor(total);

    if (campoPessoas.value.trim() === "") {
        mostrarMensagem(mensagemPessoas, "", "black");
        valorPorPessoa.textContent = "Informe a quantidade de pessoas.";
        return;
    }

    if (!Number.isFinite(pessoas) || pessoas <= 0 || pessoas % 1 !== 0) {
        mostrarMensagem(mensagemPessoas, "Informe uma quantidade inteira de pessoas, maior que zero.", "red");
        valorPorPessoa.textContent = "Quantidade de pessoas inválida.";
        return;
    }

    mostrarMensagem(mensagemPessoas, "", "black");
    valorPorPessoa.textContent = "R$ " + arredondarValor(calcularValorPorPessoa(total, pessoas));
}

function atualizarDespesas() {
    listaDespesas.textContent = "";
    listaVazia.textContent = "";

    if (despesas.length === 0) {
        listaVazia.textContent = "Nenhuma despesa cadastrada.";
    }

    for (let i = 0; i < despesas.length; i++) {
        const item = document.createElement("li");
        const texto = document.createElement("span");
        const botaoRemover = document.createElement("button");

        // textContent exibe a descrição como texto, sem interpretar HTML.
        texto.textContent = despesas[i].descricao + ": R$ " + arredondarValor(despesas[i].valor);
        botaoRemover.textContent = "Remover";
        botaoRemover.setAttribute("type", "button");
        botaoRemover.setAttribute("aria-label", "Remover despesa: " + despesas[i].descricao);
        botaoRemover.addEventListener("click", function() {
            removerDespesa(i);
        });

        item.appendChild(texto);
        item.appendChild(botaoRemover);
        listaDespesas.appendChild(item);
    }

    atualizarDivisao();
}

function removerDespesa(indice) {
    const despesasRestantes = [];

    // Reconstrói o array com for e push, mantendo as demais despesas.
    for (let i = 0; i < despesas.length; i++) {
        if (i !== indice) {
            despesasRestantes.push(despesas[i]);
        }
    }

    despesas = despesasRestantes;
    atualizarDespesas();
    mostrarMensagem(mensagemDespesa, "Despesa removida.", "green");
}

formularioDespesa.addEventListener("submit", function(event) {
    event.preventDefault();

    const descricao = campoDescricao.value.trim();
    const valor = Number(campoValorDespesa.value);

    if (descricao === "") {
        mostrarMensagem(mensagemDespesa, "Informe a descrição da despesa.", "red");
        return;
    }

    if (campoValorDespesa.value.trim() === "" || !Number.isFinite(valor) || valor <= 0) {
        mostrarMensagem(mensagemDespesa, "Informe um valor de despesa válido, maior que zero.", "red");
        return;
    }

    if (!Number.isFinite(somarDespesas(despesas) + valor)) {
        mostrarMensagem(mensagemDespesa, "O valor informado é muito alto para somar às despesas.", "red");
        return;
    }

    const despesa = {
        descricao: descricao,
        valor: valor
    };

    despesas.push(despesa);
    atualizarDespesas();
    mostrarMensagem(mensagemDespesa, "Despesa adicionada.", "green");
    formularioDespesa.reset();
});

campoPessoas.addEventListener("input", function() {
    atualizarDivisao();
});
