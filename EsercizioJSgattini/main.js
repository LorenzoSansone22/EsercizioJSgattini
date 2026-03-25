

let gattiTotali = 44;
let gattiInFila = 6;


let numeroFile = Math.floor(gattiTotali / gattiInFila);

let gattiAvanzo = gattiTotali % gattiInFila;


let gattiMancanti = gattiInFila - gattiAvanzo;


console.log(`Ci sono ${numeroFile} file di gatti e ne mancano ${gattiMancanti} per una nuova fila, con un avanzo di ${gattiAvanzo}.`);