
import recursivo from "../algoritmos/recursivo.js";
import hirschberg from "../algoritmos/hirschberg.js";
import dinamica from "../algoritmos/dinamica.js";

function medirMemoria(parejas) {

    const resultados = [];

    const algoritmos = [
        { nombre: "Recursivo", funcion: recursivo },
        { nombre: "Hirschberg", funcion: hirschberg },
        { nombre: "Dinamica", funcion: dinamica }
    ];

    for (const pareja of parejas) {

        for (const algoritmo of algoritmos) {

            let memoria = null;
            let estado = "Ejecutado";

            if (
                algoritmo.nombre === "Recursivo" &&
                pareja.longitud > 8
            ) {

                estado = "No ejecutado (tamaño excesivo)";

            } else {

                // Solicitar la recolección de basura.
                if (global.gc) {
                    global.gc();
                }

                const memoriaInicial =
                    process.memoryUsage().heapUsed;

                algoritmo.funcion(
                    pareja.cadena1,
                    pareja.cadena2
                );

                const memoriaFinal =
                    process.memoryUsage().heapUsed;

                memoria = Math.max(
                    0,
                    memoriaFinal - memoriaInicial
                );
            }

            resultados.push({
                pareja: pareja.id,
                longitud: pareja.longitud,
                algoritmo: algoritmo.nombre,
                memoria_bytes: memoria,
                estado: estado
            });
        }
    }

    return resultados;
}

export default medirMemoria;
