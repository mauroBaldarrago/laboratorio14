let precio = parseFloat(prompt("Ingresa el precio del producto:"));

let redondeoAbajo = Math.floor(precio);
let redondeoArriba = Math.ceil(precio);
let redondeoNormal = Math.round(precio);

console.log("Redondeo hacia abajo (Math.floor): " + redondeoAbajo);
console.log("Redondeo hacia arriba (Math.ceil): " + redondeoArriba);
console.log("Redondeo normal (Math.round): " + redondeoNormal);
