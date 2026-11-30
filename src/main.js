
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import generarParejas from "./utils/generador.js";
import medirRendimiento from "./experimentos/rendimiento.js";
import medirMemoria from "./experimentos/memoria.js";

// Obtener las rutas del proyecto.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const carpetaResultados = path.join(__dirname, "../resultados");

// Crear la carpeta resultados si no existe.
fs.mkdirSync(carpetaResultados, { recursive: true });


// --------------------------------------------------
// 1. GENERAR LAS PAREJAS DE CADENAS
// --------------------------------------------------

console.log("\nGenerando parejas de cadenas...");

const parejas = generarParejas();

parejas.forEach(p => {
    console.log(`Pareja ${p.id}: ${p.longitud} caracteres`);
});


// --------------------------------------------------
// 2. EJECUTAR LOS EXPERIMENTOS
// --------------------------------------------------

console.log("\nMidiendo rendimiento...");

const resultadosRendimiento = medirRendimiento(parejas);

console.log("Midiendo memoria...");

const resultadosMemoria = medirMemoria(parejas);


// --------------------------------------------------
// 3. EXPORTAR LOS RESULTADOS A CSV
// --------------------------------------------------

function guardarCSV(nombreArchivo, datos) {

    const columnas = Object.keys(datos[0]);

    const contenido = [
        columnas.join(";"),

        ...datos.map(fila =>
            columnas.map(columna => {
                const valor = fila[columna] ?? "";
                return `"${String(valor).replaceAll('"', '""')}"`;
            }).join(";")
        )

    ].join("\n");

    fs.writeFileSync(
        path.join(carpetaResultados, nombreArchivo),
        contenido,
        "utf8"
    );
}


// --------------------------------------------------
// 4. GENERAR TABLAS EN MARKDOWN
// --------------------------------------------------

function generarTabla(datos, titulo) {

    const columnas = Object.keys(datos[0]);

    let tabla = `# ${titulo}\n\n`;

    tabla += "| " + columnas.join(" | ") + " |\n";

    tabla += "| " +
        columnas.map(() => "---").join(" | ") +
        " |\n";

    for (const fila of datos) {

        tabla += "| " +
            columnas.map(columna => fila[columna] ?? "-").join(" | ") +
            " |\n";
    }

    return tabla;
}


// --------------------------------------------------
// 5. GUARDAR TODOS LOS RESULTADOS
// --------------------------------------------------

guardarCSV("rendimiento.csv", resultadosRendimiento);

guardarCSV("memoria.csv", resultadosMemoria);

const tablaRendimiento = generarTabla(
    resultadosRendimiento,
    "Resultados de rendimiento"
);

const tablaMemoria = generarTabla(
    resultadosMemoria,
    "Resultados de memoria"
);

fs.writeFileSync(
    path.join(carpetaResultados, "tabla_rendimiento.md"),
    tablaRendimiento,
    "utf8"
);

fs.writeFileSync(
    path.join(carpetaResultados, "tabla_memoria.md"),
    tablaMemoria,
    "utf8"
);


// --------------------------------------------------
// 6. FINALIZAR
// --------------------------------------------------

console.log("\n----------------------------------");
console.log("EXPERIMENTOS FINALIZADOS");
console.log("----------------------------------");

console.log("Resultados guardados en:", carpetaResultados);
