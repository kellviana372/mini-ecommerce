const prompt = require("prompt-sync")();

const {
    isNumeroValido,
    isTextoValido
} = require("./validacoes");

const {
    cadastrarProduto,
    listarProdutos,
    buscarProdutoPorId
} = require("./produtos");

const {
    adicionarItem,
    exibirResumo
} = require("./carrinho");

let opcao;

while (opcao !== 0) {

    console.log("\n========== MINI E-COMMERCE ==========");
    console.log("[1] Cadastrar Produto");
    console.log("[2] Ver Catálogo");
    console.log("[3] Adicionar ao Carrinho");
    console.log("[4] Ver Resumo da Compra");
    console.log("[0] Sair");

    opcao = Number(prompt("Escolha uma opção: "));

    switch (opcao) {

        case 1:

            let id;
            let nome;
            let preco;

            do {
                id = prompt("Digite o ID do produto: ");

                if (!isNumeroValido(id)) {
                    console.log("❌ ID inválido. Digite um número válido.");
                }

            } while (!isNumeroValido(id));

            do {
                nome = prompt("Digite o nome do produto: ");

                if (!isTextoValido(nome)) {
                    console.log("❌ Nome inválido.");
                }

            } while (!isTextoValido(nome));

            do {
                preco = prompt("Digite o preço do produto: ");

                if (!isNumeroValido(preco)) {
                    console.log("❌ Preço inválido.");
                }

            } while (!isNumeroValido(preco));

            cadastrarProduto(
                Number(id),
                nome,
                Number(preco)
            );

            console.log("✅ Produto cadastrado com sucesso!");

            break;

        case 2:

            listarProdutos();

            break;

        case 3:

            let idProduto;
            let quantidade;
            let desconto;

            do {
                idProduto = prompt("Digite o ID do produto: ");

                if (!isNumeroValido(idProduto)) {
                    console.log("❌ ID inválido.");
                }

            } while (!isNumeroValido(idProduto));

            const produto = buscarProdutoPorId(Number(idProduto));

            if (!produto) {
                console.log("❌ Produto não encontrado.");
                break;
            }

            do {
                quantidade = prompt("Digite a quantidade: ");

                if (!isNumeroValido(quantidade) || Number(quantidade) === 0) {
                    console.log("❌ Quantidade inválida.");
                }

            } while (
                !isNumeroValido(quantidade) ||
                Number(quantidade) === 0
            );

            do {
                desconto = prompt("Digite o desconto (%): ");

                if (!isNumeroValido(desconto)) {
                    console.log("❌ Desconto inválido.");
                }

            } while (!isNumeroValido(desconto));

            adicionarItem(
                produto,
                Number(quantidade),
                Number(desconto)
            );

            break;

        case 4:

            exibirResumo();

            break;

        // SAIR
        case 0:

            console.log("👋 Encerrando o sistema...");
            break;

        default:

            console.log("❌ Opção inválida.");
    }
}