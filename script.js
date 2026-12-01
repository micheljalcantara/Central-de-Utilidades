// Projeto Integrador - Central de Utilidades
// Etapa 2: arrays, objetos e funções

// Verifica se o texto tem algum caractere além de espaços.
function textoPreenchido(texto) {
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] !== " " && texto[i] !== "\t" &&
            texto[i] !== "\n" && texto[i] !== "\r") {
            return true;
        }
    }

    return false;
}

// Um número finito menos ele mesmo resulta em zero.
function numeroValido(numero) {
    return numero - numero === 0;
}

function calcularDesconto(preco, percentual) {
    return preco - (preco * percentual / 100);
}

function executarDesconto() {
    const textoPreco = prompt("Preço original do produto (use ponto para decimais):");
    if (textoPreco === null) {
        return;
    }

    const preco = Number(textoPreco);
    if (!textoPreenchido(textoPreco) || !numeroValido(preco) || !(preco > 0)) {
        alert("Informe um preço válido, maior que zero.");
        return;
    }

    const textoPercentual = prompt("Percentual de desconto:");
    if (textoPercentual === null) {
        return;
    }

    const percentual = Number(textoPercentual);
    if (!textoPreenchido(textoPercentual) || !numeroValido(percentual) ||
        !(percentual >= 0 && percentual <= 100)) {
        alert("O desconto deve estar entre 0 e 100.");
        return;
    }

    const final = calcularDesconto(preco, percentual);
    const economia = preco - final;

    alert("CALCULADORA DE DESCONTOS\n" +
          "Preço original: R$ " + preco + "\n" +
          "Desconto: " + percentual + "%\n" +
          "Valor economizado: R$ " + economia + "\n" +
          "Preço final: R$ " + final);
}

function calcularParcela(valor, quantidade) {
    return valor / quantidade;
}

function executarParcelas() {
    const textoValor = prompt("Valor total da compra:");
    if (textoValor === null) {
        return;
    }

    const valor = Number(textoValor);
    if (!textoPreenchido(textoValor) || !numeroValido(valor) || !(valor > 0)) {
        alert("Informe um valor de compra válido.");
        return;
    }

    const textoQuantidade = prompt("Quantidade de parcelas:");
    if (textoQuantidade === null) {
        return;
    }

    const quantidade = Number(textoQuantidade);
    if (!textoPreenchido(textoQuantidade) || !numeroValido(quantidade) ||
        !(quantidade > 0) || quantidade % 1 !== 0) {
        alert("A quantidade de parcelas deve ser um número inteiro maior que zero.");
        return;
    }

    const parcela = calcularParcela(valor, quantidade);
    alert("CALCULADORA DE PARCELAS\n" +
          "Total da compra: R$ " + valor + "\n" +
          "Quantidade de parcelas: " + quantidade + "\n" +
          "Valor por parcela: R$ " + parcela);
}

function calcularInvestimento(inicial, aporte, taxa, meses) {
    let saldo = inicial;

    for (let mes = 1; mes <= meses; mes++) {
        saldo = saldo + (saldo * taxa / 100);
        saldo = saldo + aporte;
    }

    return saldo;
}

function executarInvestimento() {
    const textoInicial = prompt("Investimento inicial:");
    if (textoInicial === null) {
        return;
    }

    const textoAporte = prompt("Aporte mensal:");
    if (textoAporte === null) {
        return;
    }

    const textoTaxa = prompt("Taxa de rendimento mensal (%):");
    if (textoTaxa === null) {
        return;
    }

    const textoMeses = prompt("Período do investimento em meses:");
    if (textoMeses === null) {
        return;
    }

    const inicial = Number(textoInicial);
    const aporte = Number(textoAporte);
    const taxa = Number(textoTaxa);
    const meses = Number(textoMeses);

    if (!textoPreenchido(textoInicial) || !textoPreenchido(textoAporte) ||
        !textoPreenchido(textoTaxa) || !textoPreenchido(textoMeses) ||
        !numeroValido(inicial) || !numeroValido(aporte) ||
        !numeroValido(taxa) || !numeroValido(meses) ||
        !(inicial >= 0) || !(aporte >= 0) || !(taxa >= 0) ||
        !(meses > 0) || meses % 1 !== 0) {
        alert("Informe valores válidos. O período deve ser um número inteiro maior que zero.");
        return;
    }

    const saldoFinal = calcularInvestimento(inicial, aporte, taxa, meses);
    const totalInvestido = inicial + aporte * meses;
    const rendimento = saldoFinal - totalInvestido;

    alert("SIMULADOR DE INVESTIMENTOS\n" +
          "Saldo final: R$ " + saldoFinal + "\n" +
          "Total investido: R$ " + totalInvestido + "\n" +
          "Rendimento obtido: R$ " + rendimento);
}

// Divisor de despesas - Etapa 2 (arrays, objetos e funções)
function calcularValorPorPessoa(total, pessoas) {
    return total / pessoas;
}

function somarDespesas(despesas) {
    let total = 0;

    for (let i = 0; i < despesas.length; i++) {
        total = total + despesas[i].valor;
    }

    return total;
}

function listarDespesas(despesas) {
    let lista = "";

    despesas.forEach(function(despesa) {
        lista = lista + despesa.descricao + ": R$ " + despesa.valor + "\n";
    });

    return lista;
}

function executarDivisor() {
    const despesas = [];
    let valor;

    do {
        const textoValor = prompt("Valor da despesa (0 para terminar):");
        if (textoValor === null) {
            return;
        }

        valor = Number(textoValor);
        if (!textoPreenchido(textoValor) || !numeroValido(valor) || !(valor >= 0)) {
            alert("Informe um valor válido, igual ou maior que zero.");
            valor = -1;
        } else if (valor > 0) {
            const descricao = prompt("Descrição da despesa:");
            if (descricao === null) {
                return;
            }

            if (!textoPreenchido(descricao)) {
                alert("A descrição da despesa não pode ficar vazia.");
            } else {
                const despesa = {
                    descricao: descricao,
                    valor: valor
                };
                despesas.push(despesa);
            }
        }
    } while (valor !== 0);

    if (despesas.length === 0) {
        alert("Nenhuma despesa foi cadastrada.");
        return;
    }

    const textoPessoas = prompt("Quantidade de pessoas:");
    if (textoPessoas === null) {
        return;
    }

    const pessoas = Number(textoPessoas);
    if (!textoPreenchido(textoPessoas) || !numeroValido(pessoas) ||
        !(pessoas > 0) || pessoas % 1 !== 0) {
        alert("A quantidade de pessoas deve ser um número inteiro maior que zero.");
        return;
    }

    const total = somarDespesas(despesas);
    const porPessoa = calcularValorPorPessoa(total, pessoas);
    const detalhamento = listarDespesas(despesas);

    alert("DIVISOR DE DESPESAS\n" +
          "Despesas cadastradas:\n" + detalhamento + "\n" +
          "Total das despesas: R$ " + total + "\n" +
          "Quantidade de pessoas: " + pessoas + "\n" +
          "Valor por pessoa: R$ " + porPessoa);
}

// Menu de escolha das quatro ferramentas
function iniciar() {
    let opcao;

    do {
        opcao = prompt("CENTRAL DE UTILIDADES\n" +
                       "1 - Calculadora de descontos\n" +
                       "2 - Calculadora de parcelas\n" +
                       "3 - Simulador de investimentos\n" +
                       "4 - Divisor de despesas\n" +
                       "0 - Sair\n\n" +
                       "Escolha uma opção:");

        if (opcao === null) {
            return;
        }

        switch (opcao) {
            case "1":
                executarDesconto();
                break;
            case "2":
                executarParcelas();
                break;
            case "3":
                executarInvestimento();
                break;
            case "4":
                executarDivisor();
                break;
            case "0":
                break;
            default:
                alert("Opção inválida. Escolha um número de 0 a 4.");
        }
    } while (opcao !== "0");
}
