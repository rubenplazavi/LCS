function generarCadena(longitud) {

    const caracteres = "ABCDE";
    let cadena = "";

    for (let i = 0; i < longitud; i++) {
        let posicion = Math.floor(Math.random() * caracteres.length);
        cadena += caracteres[posicion];
    }

    return cadena;
}

function generarParejas() {

    const longitudes = [10, 50, 100, 500, 1000];

    return longitudes.map((longitud, index) => ({
        id: index + 1,
        longitud,
        cadena1: generarCadena(longitud),
        cadena2: generarCadena(longitud)
    }));
}

export default generarParejas;