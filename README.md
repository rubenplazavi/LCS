IMPLEMENTACIÓN Y COMPARACIÓN DE ALGORITMOS LCS
1. Introducción
La subsecuencia común más larga (LCS - Longest Common Subsequence) consiste en encontrar la secuencia de caracteres más larga que aparece en dos cadenas, manteniendo el mismo orden, teniendo en cuenta que los caracteres no tienen por qué ser adyacentes, puede haber saltos, pero lo que realmente importa es que haya un orden secuencial.
Se han comparado tres algoritmos diferentes: un algoritmo recursivo directo, el algoritmo de Hirschberg y un algoritmo basado en programación dinámica. 
El objetivo es medir cuánto tardan y cuánta memoria gastan al aumentar la longitud de las cadenas, y ver si los resultados coinciden con lo que predice la teoría.

2. Metodología
La implementación se ha realizado utilizando JavaScript con Node.js, sin utilizar librerías externas para resolver el problema.
Se han desarrollado tres algoritmos:
•	Recursivo directo: resuelve el problema mediante llamadas recursivas, probando las distintas posibilidades. No utiliza memoria adicional para guardar resultados anteriores, por lo que puede necesitar mucho tiempo de ejecución.
•	Hirschberg: utiliza la estrategia de divide y vencerás. Divide las cadenas en partes más pequeñas y permite obtener la subsecuencia común utilizando menos memoria que una matriz completa. Para este caso, ha sido de una fila, trabajando con variables auxiliares.
•	Programación dinámica: utiliza una matriz para almacenar los resultados de los subproblemas y, posteriormente, reconstruye la subsecuencia común más larga.
Para realizar las pruebas se han generado cinco parejas de cadenas aleatorias, con longitudes crecientes de 5, 8, 20, 100 y 1000 caracteres.
En cada prueba se han ejecutado los algoritmos y se han recogido los datos de tiempo y memoria. Debido al elevado coste del algoritmo recursivo directo, se ha limitado su ejecución a las cadenas de menor tamaño, evitando así tiempos de espera excesivos.
Los experimentos se ejecutan desde un programa principal (main.js), que genera las cadenas, realiza las mediciones y guarda los resultados en archivos CSV y tablas en formato Markdown.

3. Resultados
Los resultados obtenidos se guardan automáticamente en la carpeta resultados, dentro del proyecto.
Se generan los siguientes archivos:
•	rendimiento.csv: contiene los tiempos de ejecución de cada algoritmo.
•	memoria.csv: contiene las mediciones de memoria.
•	tabla_rendimiento.md: presenta los resultados de rendimiento en forma de tabla.
•	tabla_memoria.md: presenta los resultados de memoria en forma de tabla.
A partir de estos archivos se pueden consultar y comparar los resultados de las distintas pruebas.
En cuanto al tiempo de ejecución, se espera que el algoritmo recursivo directo sea el que peor comportamiento presente al aumentar el tamaño de las cadenas, debido a que realiza numerosas llamadas recursivas. Por otro lado, Hirschberg y programación dinámica tienen un comportamiento temporal del orden de O(n · m).
Respecto a la memoria, la programación dinámica necesita almacenar una matriz de resultados, mientras que Hirschberg utiliza filas de almacenamiento auxiliares de menor tamaño.







Tablas de resultados: 
- Rendimiento:
 
- Memoria:
 
4. Discusión
Al comparar los tres algoritmos se pueden observar diferencias importantes.
El algoritmo recursivo directo es sencillo de entender e implementar, pero tiene un inconveniente muy grande, el número de llamadas recursivas crece mucho cuando aumenta el tamaño de las cadenas. Por este motivo, no resulta adecuado para entradas grandes.
El algoritmo de programación dinámica mejora considerablemente el rendimiento, ya que evita repetir cálculos almacenando los resultados en una matriz. Sin embargo, esta solución necesita bastante memoria cuando las cadenas son grandes.
Por último, Hirschberg consigue mantener un tiempo de ejecución del mismo orden que la programación dinámica, pero reduce considerablemente el espacio auxiliar necesario. Por tanto, resulta una alternativa interesante cuando se trabaja con cadenas de mayor tamaño y la memoria disponible es un factor importante.
Hay que tener en cuenta que los tiempos obtenidos pueden variar entre ejecuciones, ya que las cadenas se generan aleatoriamente y también pueden influir las características del equipo donde se ejecuta el programa.

5. Conclusiones
Después de implementar y comparar los tres algoritmos, se puede concluir que no todos son adecuados para los mismos tamaños de entrada.
El algoritmo recursivo directo permite comprender fácilmente cómo se resuelve el problema, pero su coste computacional hace que deje de ser práctico con cadenas relativamente pequeñas.
La programación dinámica ofrece una solución eficiente en tiempo, aunque necesita almacenar una matriz completa. Hirschberg, por su parte, consigue reducir el consumo de memoria manteniendo una complejidad temporal similar.
En mi opinión, Hirschberg ofrece un buen equilibrio entre tiempo y memoria, especialmente cuando se trabaja con cadenas grandes. La programación dinámica también es una buena opción cuando se dispone de memoria suficiente y se busca una implementación más directa.

6. Ejecución del proyecto
El proyecto está desarrollado en Node.js y puede ejecutarse localmente sin necesidad de instalar librerías externas adicionales.

La estructura principal del proyecto es la siguiente:
 
Para ejecutar el proyecto es necesario tener instalado Node.js.
Los pasos son:
1.	Descargar o clonar el repositorio del proyecto.
2.	Abrir una terminal en la carpeta principal LCS.
3.	Ejecutar el siguiente comando:
npm start
El programa realizará automáticamente los experimentos y guardará los resultados en la carpeta resultados.
De esta forma, se pueden repetir las pruebas y consultar los archivos generados sin tener que ejecutar cada algoritmo por separado.
