
import { performance } from "node:perf_hooks";

import recursivo from "../algoritmos/recursivo.js";
import hirschberg from "../algoritmos/hirschberg.js";
import dinamica from "../algoritmos/dinamica.js";

function medirRendimiento(parejas) {

    const resultados = [];

    const algoritmos = [
        { nombre: "Recursivo", funcion: recursivo },
        { nombre: "Hirschberg", funcion: hirschberg },
        { nombre: "Dinamica", funcion: dinamica }
    ];

    for (const pareja of parejas) {

        for (const algoritmo of algoritmos) {

            let tiempo = null;
            let estado = "Ejecutado";
            let resultado = "";

            // Evitar tiempos excesivos en la recursión directa.
            if (
                algoritmo.nombre === "Recursivo" &&
                pareja.longitud > 8
            ) {

                estado = "No ejecutado (tamaño excesivo)";

            } else {

                const inicio = performance.now();

                resultado = algoritmo.funcion(
                    pareja.cadena1,
                    pareja.cadena2
                );

                const fin = performance.now();

                tiempo = Number((fin - inicio).toFixed(4));
            }

            resultados.push({
                pareja: pareja.id,
                longitud: pareja.longitud,
                algoritmo: algoritmo.nombre,
                tiempo_ms: tiempo,
                longitud_lcs: resultado.length,
                estado: estado
            });
        }
    }

    return resultados;
}

export default medirRendimiento;
