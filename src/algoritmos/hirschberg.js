function hirschberg(cadena1, cadena2){

     // Calcula las longitudes LCS utilizando una sola fila.
    function calcularLongitudes(cad1, cad2) {

        // 1. Crear un array inicializado a ceros. (almacena las longitudes de las subsecuencias comunes)
        let fila = new Array(cad2.length + 1).fill(0);
    
        // 2. Recorrer los caracteres de a.
        for(let i=0; i < cad1.length; i++){

            let diagonal = 0;

            for(let j=1; j <= cad2.length ; j++){

                let anterior = fila[j];

                cad1[i]===cad2[j-1] ? fila[j] = ++diagonal : fila[j] = Math.max(anterior, fila[j-1]);
                diagonal = anterior;
            }
        }
        return fila;
    }
    // Casos base: si alguna cadena está vacía, no hay subsecuencia.
    if (cadena1.length === 0 || cadena2.length === 0) {
        return "";
    }

    // Si la primera cadena tiene un solo carácter.
    if (cadena1.length === 1) {
        return cadena2.includes(cadena1) ? cadena1 : "";
    }

    // Si la segunda cadena tiene un solo carácter.
    if (cadena2.length === 1) {
        return cadena1.includes(cadena2) ? cadena2 : "";
    }

    // Dividimos la primera cadena en dos mitades.
    let mitad = Math.floor(cadena1.length / 2);

    let izquierda = cadena1.slice(0, mitad);
    let derecha = cadena1.slice(mitad);

    // Calculamos las longitudes de la parte izquierda.
    let longitudesIzquierda = calcularLongitudes(izquierda, cadena2);

    // Calculamos las longitudes de la parte derecha al revés.
    let derechaInvertida = derecha.split("").reverse().join("");
    let cadena2Invertida = cadena2.split("").reverse().join("");

    let longitudesDerecha = calcularLongitudes(
        derechaInvertida,
        cadena2Invertida
    );

    // Buscamos el punto óptimo para dividir la segunda cadena.
    let mejorPunto = 0;
    let mejorLongitud = -1;

    for (let j = 0; j <= cadena2.length; j++) {

        let longitud = longitudesIzquierda[j] +
                       longitudesDerecha[cadena2.length - j];

        if (longitud > mejorLongitud) {
            mejorLongitud = longitud;
            mejorPunto = j;
        }
    }

    // Dividimos la segunda cadena por el punto encontrado.
    let cadenaIzquierda = cadena2.slice(0, mejorPunto);
    let cadenaDerecha = cadena2.slice(mejorPunto);

    // Resolvemos cada mitad recursivamente y concatenamos.
    return hirschberg(izquierda, cadenaIzquierda) +
           hirschberg(derecha, cadenaDerecha);
}
export default hirschberg;
