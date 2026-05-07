
function isNumeroValido(valor) {
    return !isNaN(valor) && Number(valor) >= 0;
}

function isTextoValido(texto) {
    return typeof texto === "string" && texto.trim() !== "";
}


module.exports = {
    isNumeroValido,
    isTextoValido
};