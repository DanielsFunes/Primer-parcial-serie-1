function ingresarNotas() {
    let notas = [];
    let nota;
    let mayor7 = 0, regular = 0, reprobado = 0;

    while (true) {
        nota = parseFloat (prompt ("Ingrese una nota (0 para finalizar):"));
        
        if (nota === 0) {
            break;
        }

        if (nota < 0 || nota > 10) {
            alert("ERROR EN PROMEDIO");
            return;
        }

        notas.push(nota);
    }

    const totalNotas = notas.length;
    const sumaNotas = notas.reduce((a, b) => a + b, 0);
    const promedio = sumaNotas / totalNotas;

    if (promedio > 7 && promedio <= 10) {
        alert("PROMOCIONADO");
    } else if (promedio >= 4 && promedio <= 7) {
        alert("REGULAR");
    } else if (promedio < 4) {
        alert("REPROBADO");
    }

    // Contar notas
    notas.forEach(n => {
        if (n > 7) mayor7++;
        if (n >= 4 && n < 7) regular++;
        if (n < 4) reprobado++;
    });

    const resultadoDiv = document.getElementById("resultado");
    resultadoDiv.innerHTML = `
        <p>CANTIDAD DE NOTAS MAYORES A 7: ${mayor7}</p>
        <p>CANTIDAD DE NOTAS MAYORES O IGUALES A 4 Y MENORES A 7: ${regular}</p>
        <p>CANTIDAD DE NOTAS MENORES A 4: ${reprobado}</p>
    `;
}