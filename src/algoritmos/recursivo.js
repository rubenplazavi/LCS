function recursivo(cadena1, cadena2){
    //caso base, fin de la recursión
    if(cadena1.length === 0 || cadena2.length === 0){
        return "";
    }

    //recoger últimos carácteres para comparar
    let ultimo1 = cadena1.slice(-1);
    let ultimo2 = cadena2.slice(-1);

    //Si el último carácter coincide, lo sacamos para ir completando el LCS (Longest Commmon Subsequence) y volvemos al algoritmo recursivo
    if(ultimo1 === ultimo2){
        return algoritmoRecursivo(
            cadena1.slice(0,-1), 
            cadena2.slice(0,-1)
        ) + ultimo1;
    }

    // dos caminos, quitar el último caracter a una u otra cadena
    let opcion1 = algoritmoRecursivo(cadena1.slice(0,-1), cadena2);
    let opcion2 = algoritmoRecursivo(cadena1, cadena2.slice(0,-1));

    //Devolver la subsecuencia más larga
    return opcion1.length >= opcion2.length 
        ? opcion1 
        : opcion2;
}

export default recursivo;