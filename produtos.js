const catalogo = [];

function cadastrarProduto(id, nome, preco) {
    const produto = {
        id,
        nome,
        preco
    };

    catalogo.push(produto);
}

function listarProdutos() {
    console.log("\n===== CATÁLOGO DE PRODUTOS =====");

    if (catalogo.length === 0) {
        console.log("Nenhum produto cadastrado.");
        return;
    }

    catalogo.forEach(produto => {
        console.log(
            `ID: ${produto.id} | Produto: ${produto.nome} | Preço: R$ ${produto.preco.toFixed(2)}`
        );
    });
}

function buscarProdutoPorId(id) {
    return catalogo.find(produto => produto.id === id);
}

module.exports = {
    cadastrarProduto,
    listarProdutos,
    buscarProdutoPorId
};
