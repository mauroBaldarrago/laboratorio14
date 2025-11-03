function gradosARadianes(grados) {
    let radianes = grados * (Math.PI / 180);

    let seno = Math.sin(radianes);
    let coseno = Math.cos(radianes);

    console.log("Ángulo en grados: " + grados);
    console.log("Equivalente en radianes: " + radianes);
    console.log("Seno: " + seno);
    console.log("Coseno: " + coseno);
}

function radianesAGrados(radianes) {
    let grados = radianes * (180 / Math.PI);
    console.log("Ángulo en radianes: " + radianes);
    console.log("Equivalente en grados: " + grados);
}

gradosARadianes(90);
radianesAGrados(Math.PI / 2);
