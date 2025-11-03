function normalizarCalificaciones(calificaciones) {
    let max = Math.max(...calificaciones);

    let normalizadas = calificaciones.map(nota => nota / max);

    console.log("Calificaciones originales: " + calificaciones);
    console.log("Calificación máxima: " + max);
    console.log("Calificaciones normalizadas (0-1): " + normalizadas);

    return normalizadas;
}

let notas = [12, 15, 18, 20, 10];
normalizarCalificaciones(notas);
