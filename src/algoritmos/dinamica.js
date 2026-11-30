function dinamica(cadena1, cadena2) {

    // Crear una matriz inicializada a ceros.
    let matriz = Array.from(
        { length: cadena1.length + 1 },
        () => new Array(cadena2.length + 1).fill(0)
    );

    // Rellenar la matriz.
    for (let i = 1; i <= cadena1.length; i++) {
        for (let j = 1; j <= cadena2.length; j++) {

            if (cadena1[i - 1] === cadena2[j - 1]) {
                matriz[i][j] = matriz[i - 1][j - 1] + 1;
            } else {
                matriz[i][j] = Math.max(
                    matriz[i - 1][j],
                    matriz[i][j - 1]
                );
            }
        }
    }

    // Reconstruir la subsecuencia común.
    let i = cadena1.length;
    let j = cadena2.length;
    let resultado = [];

    while (i > 0 && j > 0) {

        if (cadena1[i - 1] === cadena2[j - 1]) {
            resultado.push(cadena1[i - 1]);
            i--;
            j--;
        } else if (matriz[i - 1][j] >= matriz[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }

    return resultado.reverse().join("");
}

export default dinamica;