function calcularDistancias(x1, y1, x2, y2) {
    let distancia = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

    let distanciaPunto1 = Math.sqrt(Math.pow(x1, 2) + Math.pow(y1, 2));
    let distanciaPunto2 = Math.sqrt(Math.pow(x2, 2) + Math.pow(y2, 2));

    let sumaDistancias = distanciaPunto1 + distanciaPunto2;

    console.log(`Punto 1: (${x1}, ${y1})`);
    console.log(`Punto 2: (${x2}, ${y2})`);
    console.log(`Distancia entre los puntos: ${distancia}`);
    console.log(`Distancia del punto 1 al origen: ${distanciaPunto1}`);
    console.log(`Distancia del punto 2 al origen: ${distanciaPunto2}`);
    console.log(`Suma de distancias al origen: ${sumaDistancias}`);
}

calcularDistancias(3, 4, 6, 8);
