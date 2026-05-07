const meuCarrinho = [];

function adicionarItem(produto, quantidade, descontoPercentual) {
    
    const valorDesconto = produto.preco * (descontoPercentual / 100);

    const precoComDesconto = produto.preco - valorDesconto;

    const subtotal = precoComDesconto * quantidade;

    
    const itemCarrinho = {
        produto: produto.nome,
        precoOriginal: produto.preco,
        descontoPercentual,
        quantidade,
        subtotal
    };

    meuCarrinho.push(itemCarrinho);

    console.log(`\n${produto.nome} adicionado ao carrinho!`);
}

function exibirResumo() {
    console.log("\n===== RESUMO DO CARRINHO =====");

    if (meuCarrinho.length === 0) {
        console.log("O carrinho está vazio.");
        return;
    }

    let total = 0;

    meuCarrinho.forEach(item => {
        console.log(
            `${item.produto} | Quantidade: ${item.quantidade} | Subtotal: R$ ${item.subtotal.toFixed(2)}`
        );

        total += item.subtotal;
    });

    console.log("\n==============================");
    console.log(`TOTAL DA COMPRA: R$ ${total.toFixed(2)}`);
}

module.exports = {
    adicionarItem,
    exibirResumo
};