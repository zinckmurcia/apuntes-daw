# UT3. Comparativa de dos modelos de lenguaje en local

**Alumno:** Diego A. Rodríguez Aguilera  
**Módulo:** Inteligencia Artificial Generativa — 2.º DAW  
**Alcance:** partes 1 a 4 (obligatorias) y partes 5 a 8 (voluntarias).

**Equipo de pruebas**

- **Sistema operativo:** Windows 11 Pro, versión 26H2, de 64 bits.
- **Procesador:** Intel Core i5-12400F de 12.ª generación (2,50 GHz).
- **RAM:** 16 GB instalados (15,8 GB utilizables).
- **Versión de llama.cpp:** `b12282-aa75ff323`.

## Objetivo

En esta práctica utilizo llama.cpp en Windows para ejecutar dos modelos Qwen2.5-Coder: 0.5B y 1.5B. Les doy el mismo ejercicio de JavaScript para comparar cuánto tardan, cuánta RAM usan y si el código y su explicación son correctos.

## 1. Preparación del entorno e instalación

Usé Windows y PowerShell. Antes de instalar nada, comprobé el espacio libre en la unidad C: y la versión de WinGet:

```powershell
Get-PSDrive -Name C
winget --version
```

La unidad C: tenía **317,78 GB libres** y la versión de WinGet era **v1.29.380**.

Después busqué e instalé el paquete de llama.cpp ya compilado para Windows:

```powershell
winget search llama.cpp --source winget
winget install --id ggml.llamacpp --exact --source winget
```

WinGet verificó el archivo e instaló correctamente la versión **b12282** del paquete `ggml.llamacpp`.

Volví a abrir PowerShell para que cargara el `PATH` actualizado, que es la lista de carpetas donde Windows busca los ejecutables. Después hice esta comprobación:

```powershell
llama-cli --help
```

El comando mostró las opciones de llama.cpp, así que confirmé que podía ejecutarlo desde PowerShell.

## 2. Descarga y comprobación de los modelos

Consulté las fichas oficiales de [Qwen2.5-Coder 0.5B](https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF) y [Qwen2.5-Coder 1.5B](https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF). Descargué ambos en formato GGUF, que puede abrir llama.cpp, y con la misma cuantización `Q4_K_M` para compararlos en las mismas condiciones.

Creé la carpeta `C:\modelos` y descargué los dos archivos desde PowerShell:

```powershell
New-Item -ItemType Directory -Force C:\modelos

Invoke-WebRequest -UseBasicParsing -Uri "https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF/resolve/main/qwen2.5-coder-0.5b-instruct-q4_k_m.gguf?download=true" -OutFile "C:\modelos\qwen-coder-0.5b-q4.gguf"

Invoke-WebRequest -UseBasicParsing -Uri "https://huggingface.co/Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF/resolve/main/qwen2.5-coder-1.5b-instruct-q4_k_m.gguf?download=true" -OutFile "C:\modelos\qwen-coder-1.5b-q4.gguf"
```

`Invoke-WebRequest` descarga el archivo de la dirección indicada en `-Uri`. Con `-OutFile` indiqué dónde guardarlo y qué nombre darle.

Después comprobé el nombre (`Name`) y el tamaño en bytes (`Length`) de cada archivo:

```powershell
Get-Item "C:\modelos\qwen-coder-0.5b-q4.gguf" | Select-Object Name, Length
Get-Item "C:\modelos\qwen-coder-1.5b-q4.gguf" | Select-Object Name, Length
```

| Modelo | Archivo guardado          | Tamaño en bytes |
| ------ | ------------------------- | --------------: |
| 0.5B   | `qwen-coder-0.5b-q4.gguf` |     491.400.064 |
| 1.5B   | `qwen-coder-1.5b-q4.gguf` |   1.117.320.768 |

## 3. Primera ejecución de los modelos

Para comprobar que los dos modelos funcionaban, les hice la misma pregunta sobre las variables en JavaScript. Ejecuté un comando cada vez y, al terminar cada respuesta, escribí `/exit` para volver a PowerShell.

```powershell
llama-cli -m "C:\modelos\qwen-coder-0.5b-q4.gguf" -c 1024 -t 2 -n 1024 -ngl 0 -p "Explica qué es una variable en JavaScript con un ejemplo sencillo."

llama-cli -m "C:\modelos\qwen-coder-1.5b-q4.gguf" -c 1024 -t 2 -n 1024 -ngl 0 -p "Explica qué es una variable en JavaScript con un ejemplo sencillo."
```

`-m` selecciona el archivo y `-p` indica la pregunta. Usé un contexto de 1024 tokens (`-c 1024`), dos hilos (`-t 2`) y un máximo de 1024 tokens de salida (`-n 1024`). Con `-ngl 0`, ninguna capa del modelo se cargó en la GPU.

| Modelo | Procesamiento de la pregunta (tokens/s) | Generación de la respuesta (tokens/s) |
| ------ | --------------------------------------: | ------------------------------------: |
| 0.5B   |                                     9,6 |                                  30,4 |
| 1.5B   |                                    18,1 |                                  24,8 |

Los dos modelos respondieron, pero al revisar sus ejemplos aparecieron imprecisiones:

- **0.5B:** el ejemplo funciona, pero imprime `Hello, Hello, World!!`. El modelo decía que imprimía `Hello, World!`.
- **1.5B:** el ejemplo muestra un número, un texto y una función. La explicación mezcla la declaración de variables con `let` y la declaración de la función con `function`. `console.log(miFuncion)` muestra la función sin ejecutarla.

## 4. Comparativa de los modelos

### 4.1. Cómo hice las pruebas

Hice tres ejecuciones por modelo. En las seis usé la misma pregunta, un contexto de 1024 tokens (`-c 1024`), un máximo de 200 tokens de salida (`-n 200`) y dos hilos (`-t 2`). Dejé la carga de capas en la GPU a cero (`-ngl 0`).

Este fue el bloque para el modelo 0.5B:

```powershell
Measure-Command {
    llama-cli -m "C:\modelos\qwen-coder-0.5b-q4.gguf" -c 1024 -t 2 -n 200 -ngl 0 --single-turn -p "Escribe una función JavaScript que reciba un array de números y devuelva otro array con los números pares ordenados de menor a mayor. Utiliza filter y sort. Explica el código." | Out-Host
} | Select-Object TotalSeconds
```

Para el 1.5B repetí el bloque con `-m "C:\modelos\qwen-coder-1.5b-q4.gguf"`.

`--single-turn` hace que el programa se cierre tras responder y `Out-Host` muestra la respuesta en PowerShell. `TotalSeconds` recoge el tiempo desde que se lanza el comando hasta que termina, incluida la carga del modelo.

En la primera pasada algunas tildes se veían mal. Lo corregí para las siguientes ejecuciones con `[Console]::OutputEncoding = [System.Text.Encoding]::UTF8`.

Para medir la RAM, miré el proceso `llama-cli.exe` en **Administrador de tareas → Detalles → Espacio de trabajo (memoria)** mientras el modelo respondía. Las cifras son lecturas aproximadas tomadas en ese momento.

### 4.2. Resultados de las pruebas finales

Comparé tres pasadas de cada modelo con la configuración del apartado 4.1. Repetí la serie del 0.5B para registrar el tiempo, la RAM y la respuesta en las tres ejecuciones.

| Modelo | Pasada | Tiempo total (s) | Prompt (tokens/s) | Generación (tokens/s) | Lectura de RAM |
| ------ | -----: | ---------------: | ----------------: | --------------------: | -------------: |
| 0.5B   |      1 |        5,8729135 |             575,9 |                  52,4 |      ≈ 536.840 |
| 0.5B   |      2 |        5,3201521 |             654,5 |                  55,6 |      ≈ 537.176 |
| 0.5B   |      3 |        5,1967747 |             636,0 |                  55,2 |      ≈ 536.976 |
| 1.5B   |      1 |       10,5444946 |             427,0 |                  24,7 |    ≈ 1.132.676 |
| 1.5B   |      2 |        9,4941149 |             419,1 |                  25,1 |    ≈ 1.132.776 |
| 1.5B   |      3 |        9,6701775 |             409,0 |                  24,7 |    ≈ 1.132.934 |

Las cifras de RAM son lecturas aproximadas de la columna **Espacio de trabajo (memoria)** del Administrador de tareas. Anoté los valores tal como aparecían; la unidad no quedó registrada.

| Modelo | Tiempo medio (s) | Mediana (s) | Generación media (tokens/s) | Lectura media de RAM |
| ------ | ---------------: | ----------: | --------------------------: | -------------------: |
| 0.5B   |             5,46 |        5,32 |                        54,4 |            ≈ 536.997 |
| 1.5B   |             9,90 |        9,67 |                        24,8 |          ≈ 1.132.795 |

La mediana es el valor central de los tres tiempos ordenados.

### 4.3. Validación del código generado

Preparé `pruebas-finales-ut3.html` en VS Code y ejecuté en Chrome el código de las seis respuestas con los datos de sus ejemplos originales. Consulté los resultados en la consola del navegador con F12. Usé `try...catch` para registrar el fallo de la segunda pasada del 1.5B y poder ejecutar la tercera.

| Modelo | Pasada | Resultado real en Chrome | Revisión de la respuesta                                                                     |
| ------ | -----: | ------------------------ | -------------------------------------------------------------------------------------------- |
| 0.5B   |      1 | `[2, 4, 8]`              | La función es correcta. El comentario indica `[2, 4, 6, 7, 8, 10]`.                          |
| 0.5B   |      2 | `[2, 4, 6]`              | La función es correcta. El comentario se corta e incluye dos `3`, que son impares.           |
| 0.5B   |      3 | `[2, 4, 8]`              | La función es correcta. El comentario indica `[2, 4, 5, 7, 8, 10]`.                          |
| 1.5B   |      1 | `[2, 4, 6, 8, 10]`       | La función es correcta. El comentario del resultado queda incompleto.                        |
| 1.5B   |      2 | `ReferenceError`         | Falta definir `ordenarPares`. Además, la salida propuesta (`[2, 3, 5, 8]`) contiene impares. |
| 1.5B   |      3 | `[2, 4, 8]`              | La función es correcta. El comentario indica `[2, 4, 6]`.                                    |

Las cinco funciones que dan el resultado correcto usan `filter` para seleccionar los pares y `sort((a, b) => a - b)` para ordenarlos como números. Varias explicaciones quedaron incompletas con el límite de 200 tokens. Ejecutar los ejemplos permitió detectar errores en los resultados anunciados, incluso cuando la función funcionaba bien.

En la consola de Chrome comprobé las seis salidas: cinco devolvieron los pares ordenados y una prueba falló con `ReferenceError: ordenarPares is not defined`. He omitido la captura de la versión pública.

### 4.4. Conclusión

Para este ejercicio me quedo con el **Qwen2.5-Coder 0.5B**. En mi equipo tarda una media de **5,46 segundos** frente a los **9,90 segundos** del 1.5B. También genera texto más rápido (54,4 frente a 24,8 tokens por segundo) y su lectura media de RAM es aproximadamente la mitad.

El código del 0.5B devuelve los pares ordenados en las tres pasadas. El 1.5B lo consigue en dos de tres: en la segunda llama a una función que no ha definido.

Incluso cuando el código funciona, el modelo puede equivocarse al decir qué resultado devuelve. Por ejemplo, en la primera pasada del 0.5B, el comentario incluye un `7`, pero al ejecutar el código obtengo `[2, 4, 8]`. Por eso compruebo los ejemplos en el navegador antes de dar una respuesta por buena.

Esta elección se basa en las seis pruebas de este ejercicio, con la misma configuración y un límite de 200 tokens. Otros ejercicios podrían dar resultados distintos.

## 5. Experimentos con los parámetros (voluntario)

### 5.1. Número de hilos

Repetí la prueba del apartado 4.1 con el modelo 0.5B. Mantuve la misma pregunta, un contexto de 1024 tokens y un límite de 200 tokens de salida. Solo cambié `-t`, que indica el número de hilos: hice una pasada con 1, otra con 2 y otra con 4.

| Hilos | Tiempo total (s) | Generación (tokens/s) |
| ----: | ---------------: | --------------------: |
|     1 |        8,1594697 |                  34,9 |
|     2 |         4,870566 |                  60,4 |
|     4 |        3,2623486 |                  84,9 |

En mi equipo, 4 hilos dieron la mayor velocidad de las opciones probadas. Al pasar de 2 a 4 hilos, la generación subió de 60,4 a 84,9 tokens/s: mejoró, aunque no llegó a duplicarse. El tiempo total incluye también la carga del modelo.

### 5.2. Tamaño del contexto

Repetí el comando del apartado 4.1 con el modelo 0.5B y solo cambié `-c`. Mantuve la misma pregunta, dos hilos y un límite de 200 tokens de salida.

| Contexto (`-c`) | Tiempo total (s) | Generación (tokens/s) | Lectura de RAM |
| --------------: | ---------------: | --------------------: | -------------: |
|             512 |        4,4052723 |                  60,0 |      ≈ 530.518 |
|            1024 |        4,4076053 |                  59,6 |      ≈ 537.344 |
|            2048 |        4,2463168 |                  59,2 |      ≈ 550.632 |

Tomé las lecturas de la columna «Espacio de trabajo (memoria)» de `llama-cli.exe` y anoté las cifras tal como aparecían, sin registrar la unidad.

En estas pruebas, el contexto más amplio usó más RAM y la velocidad se mantuvo entre 59,2 y 60,0 tokens/s. Los tres ajustes permitieron generar la función completa, aunque algún ejemplo o explicación quedó a medias. Como usé una pregunta corta y un límite de 200 tokens de salida, esta prueba no permite valorar la calidad con textos largos.

### 5.3. Límite de la respuesta

Repetí el comando del apartado 4.1 con el 0.5B y añadí `--seed 42` en las tres pasadas. Con la misma pregunta, un contexto de 1024 tokens y dos hilos, solo cambié el límite de salida (`-n`).

| Límite (`-n`) | Tiempo total (s) | Generación (tokens/s) | Lectura de RAM | Hasta dónde llegó                                               |
| ------------: | ---------------: | --------------------: | -------------: | --------------------------------------------------------------- |
|           100 |        2,5889657 |                  58,0 |      ≈ 537.432 | Función completa. El ejemplo se corta en `const evenNumbers =`. |
|           200 |        4,8342559 |                  53,2 |      ≈ 537.404 | Ejemplo completo. La explicación se corta al describir `sort`.  |
|           400 |        6,9691428 |                  54,5 |      ≈ 537.800 | Función, ejemplo y explicación completos.                       |

Con 400 tokens obtuve una respuesta más completa y la lectura de RAM apenas cambió. Aun así, la función devuelve `[2, 6, 8]` y el comentario incluye impares. La explicación también dice que `sort` crea un array nuevo. En realidad, `filter` crea el nuevo array y `sort` ordena ese mismo array.

### 5.4. Temperatura

Hice una pasada por temperatura con el modelo 0.5B. Mantuve la misma pregunta, el contexto de 1024 tokens, dos hilos, el límite de 400 tokens y la semilla `42`. Solo cambié `--temp`.

| Temperatura | Tiempo total (s) | Generación (tokens/s) | Lectura de RAM | Qué observé                                                                                                                             |
| ----------: | ---------------: | --------------------: | -------------: | --------------------------------------------------------------------------------------------------------------------------------------- |
|         0,2 |        8,3956381 |                  54,1 |      ≈ 537.684 | Explica bien `filter` y `sort`. La función devuelve `[2, 4, 6]`; el comentario añade `8` y `10`.                                        |
|         0,6 |        8,4923461 |                  54,3 |      ≈ 537.688 | La función devuelve `[]` porque la entrada solo contiene impares. El comentario muestra pares y la explicación de `sort` es incorrecta. |
|         1,0 |        8,5054916 |                  54,0 |      ≈ 537.624 | La función devuelve `[2, 6, 8]`. El comentario da otro resultado, aparece texto en inglés y el último ejemplo queda incompleto.         |

El tiempo y la lectura de RAM apenas cambiaron. Las tres funciones filtran y ordenan bien, pero en los tres casos el resultado anunciado en el comentario es incorrecto. En estas pruebas, 0,2 dio la explicación más clara. Con una sola pasada por valor, la observación se limita a este ejercicio.

### 5.5. Penalización por repetición

Usé el 0.5B con la misma pregunta, temperatura `1.0`, semilla `42` y límite de 400 tokens. Solo cambié `--repeat-penalty`.

| Penalización | Tiempo total (s) | Generación (tokens/s) | Lectura de RAM | Qué observé                                                                           |
| -----------: | ---------------: | --------------------: | -------------: | ------------------------------------------------------------------------------------- |
|          1,0 |        8,5295585 |                  53,8 |      ≈ 537.692 | Repite el primer ejemplo y su resultado incorrecto. El segundo ejemplo queda cortado. |
|          1,1 |        7,1662786 |                  52,8 |      ≈ 537.394 | Da un solo ejemplo, con el resultado correcto, y termina la explicación en inglés.    |

No observé bucles en ninguna de las dos respuestas. Con `1.1`, el modelo dejó de repetir el primer ejemplo y completó la explicación. Es lo que observé en estas dos pasadas; para saber si se repite con otras preguntas tendría que hacer más pruebas.

### 5.6. Semilla fija

Tomé como referencia la pasada del apartado 5.5 con penalización `1.1` y repetí exactamente el mismo comando. Usé el mismo modelo 0.5B y la misma pregunta, con `--seed 42`, `--temp 1.0`, `-c 1024`, `-t 2` y `-n 400`.

| Pasada | Tiempo total (s) | Generación (tokens/s) | Lectura de RAM |
| ------ | ---------------: | --------------------: | -------------: |
| 1      |        7,1662786 |                  52,8 |      ≈ 537.394 |
| 2      |        7,2642819 |                  52,0 |      ≈ 537.628 |

Con la misma semilla y configuración obtuve dos veces el mismo texto: la función `getSortedEvenNumbers`, el ejemplo con resultado `[2, 4, 6, 8, 10]` y la misma explicación. Las mediciones variaron ligeramente aunque la respuesta fue idéntica.

### 5.7. Conclusiones de los experimentos

1. **El tamaño del modelo y los hilos influyen en la velocidad.** En la comparativa con dos hilos, el 0.5B respondió más rápido y usó menos RAM que el 1.5B. Al probar el 0.5B en mi equipo, pasar de uno a cuatro hilos subió la generación de 34,9 a 84,9 tokens/s. Cuatro fue el mejor valor de los que probé.

2. **Ampliar el contexto aumenta la memoria que usa el modelo.** Al pasar de 512 a 2048 tokens de contexto, la lectura de RAM subió de 530.518 a 550.632 y la velocidad se mantuvo cerca de 60 tokens/s. Para esta pregunta corta, el contexto de 512 ya permitió obtener la función completa.

3. **Una respuesta más larga puede seguir teniendo errores.** Con 100 tokens se cortó el ejemplo; con 400 apareció la explicación completa, pero el resultado anunciado seguía siendo incorrecto. La semilla `42` me permitió repetir el mismo texto con la misma configuración. Para comprobar si lo que dice el modelo es correcto, sigo teniendo que revisar el código y ejecutarlo.

## 6. Despliegue local y validación

### 6.1. Arranque del servidor y prueba web

Arranqué el modelo 0.5B en PowerShell con este comando:

```powershell
llama-server -m "C:\modelos\qwen-coder-0.5b-q4.gguf" -c 1024 -t 2 -ngl 0 --host 127.0.0.1 --port 8080 --alias qwen-coder
```

Dejé la terminal abierta y entré en [el chat local](http://127.0.0.1:8080). Pregunté qué hace `filter()` en JavaScript. El modelo explicó que se comprueba cada elemento con una función, pero omitió que `filter()` devuelve un array nuevo con los elementos que cumplen la condición. El servidor registró 23,81 segundos para esta petición.

### 6.2. Validación con curl y Python

Con `curl`, el modelo generó una función de suma cuyo ejemplo, `5 + 3`, devuelve `8`.

Con `test_model.py`, el modelo respondió correctamente que `2 + 2` es `4` en 1,35 segundos. En la prueba de invertir una cadena, el servidor tardó 3,09 segundos. La función era correcta: devuelve `aloH` al recibir `Hola`. El modelo escribió `olah` en su ejemplo.

Como en el punto 3, el código puede funcionar aunque el modelo se equivoque al anunciar el resultado. Las preguntas eran distintas, así que estas pruebas no permiten afirmar que haya mejorado.

## 7. Miniaplicación web que consume la IA local

Creé `index.html` siguiendo el ejemplo del profesor. Al pulsar **Generar**, JavaScript lee la pregunta y la envía con `fetch()` a la API local de `llama-server`. La página muestra «Pensando...» mientras espera y coloca la respuesta debajo del botón.

Para probarla, dejé `llama-server` en marcha como en el apartado 6.1 y abrí `index.html` con **Open with Live Server** en VS Code. En mi prueba, Live Server sirvió la página en el puerto `5501` y la API atendió la petición en el puerto `8080`.

Escribí «Cuanto es 2 + 2?» y la aplicación mostró `2 + 2 = 4`. Así comprobé que la página envía la pregunta y muestra la respuesta del modelo.

## 8. Análisis crítico

### 8.1. ¿Por qué es útil compartir modelos cuantizados en formato GGUF?

Compartir modelos cuantizados en GGUF facilita que otros desarrolladores puedan probarlos en equipos con poca memoria. Al cuantizar el modelo, sus pesos ocupan menos espacio en disco y necesitan menos RAM al cargarse. Además, el archivo ya está listo para usar con `llama.cpp`. En mi práctica descargué el 0.5B, que ocupa unos 491 MB, y pude ejecutarlo directamente. Esto facilita probar modelos pequeños en un equipo con 4 GB de RAM.

### 8.2. ¿Qué pasaría con una cuantización más agresiva?

En la tabla de la sección 3.3.3, el modelo de referencia ocupa 3,80 GB con `Q4_K_M` y 3,07 GB con `Q3_K_M`. Al reducir el tamaño, el aumento de perplejidad pasa de +0,0532 a +0,2496. En esa prueba se ahorra espacio a cambio de perder precisión al predecir el texto.

Mi hipótesis es que, con `Q3_K_M` o una variante `IQ2`, los pesos de los Qwen ocuparían menos y necesitarían menos RAM al cargarse. A cambio, podrían aparecer más fallos en la validación, como una función que no cumple lo pedido o un ejemplo que anuncia un resultado incorrecto. Mis pruebas se hicieron con `Q4_K_M`, así que esto es lo que esperaría encontrar al repetirlas con otra cuantización.

### 8.3. ¿Qué modelo elegiría en un equipo con 4 GB de RAM?

Para este ejercicio elegiría el **0.5B**. Tardó **5,46 s de media** y sus tres funciones dieron el resultado correcto al ejecutarlas. El **1.5B** tardó **9,90 s de media**, usó algo más del doble de memoria y solo funcionaron dos de sus tres respuestas: una llamaba a una función que no estaba definida.

Las pruebas se hicieron en un equipo con **16 GB de RAM**. En uno de **4 GB**, empezaría con el 0.5B para ejercicios sencillos y dejaría más memoria libre para el sistema. Probaría el 1.5B para tareas de programación más complejas si hay memoria suficiente y, al comprobar sus respuestas, veo que resuelve mejor esas tareas.

### 8.4. ¿Qué ventajas e inconvenientes tiene alojar mi propio LLM frente a usar una API de pago?

| Aspecto       | Modelo local                                                                                    | API de pago                                                                                                                   |
| ------------- | ----------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Coste         | Con el modelo de la práctica no pago por consulta. El coste es el del equipo y la electricidad. | Pago según la tarifa del proveedor, por ejemplo, por los tokens que envío y recibo.                                           |
| Privacidad    | Las consultas de la práctica se quedan en mi ordenador.                                         | Las consultas se envían al proveedor para que las procese.                                                                    |
| Control       | Elijo el modelo y ajusto parámetros como el número de hilos o el contexto.                      | Elijo entre los modelos y los ajustes que ofrece el servicio.                                                                 |
| Rendimiento   | La velocidad y el tamaño del modelo que puedo cargar dependen de mi equipo.                     | Puedo probar modelos más grandes aunque mi equipo sea modesto, pero dependo de Internet y de que el servicio esté disponible. |
| Mantenimiento | Me encargo de instalar, actualizar y resolver los fallos del servidor.                          | El proveedor se encarga de mantener el servidor del modelo.                                                                   |

Para aprender y hacer pruebas como las de esta práctica, me quedo con el modelo local. Si necesito un modelo que mi equipo no puede ejecutar, una API de pago me permite probarlo sin cambiar de ordenador.

### 8.5. ¿Qué escenario requeriría una GPU o la nube?

En mi equipo de casa, los modelos cuantizados de 0.5B y 1.5B funcionaron usando solo la CPU. Si mi asistente tuviera que responder a varias personas a la vez y la CPU tardara demasiado, usaría mi RTX 3060 para acelerar las respuestas.

Si además necesito cargar en la GPU un modelo de 8.000 millones de parámetros en FP16, solo sus pesos ocupan unos 16 GB. Como mi tarjeta tiene 12 GB de memoria de vídeo, en ese caso recurriría a un servidor en la nube con una GPU que tenga memoria suficiente.

### 8.6. ¿Qué cambiaría si el servidor fuera público en Internet?

**Parte técnica.** El `fetch()` enviaría las consultas a una ruta de mi web pública, como `/api/chat`. El servidor web las reenviaría a `llama-server`, que seguiría escuchando en `127.0.0.1:8080`. Usaría HTTPS, controlaría quién puede acceder y limitaría las consultas por usuario para evitar que el servicio se sature. La clave de la API quedaría guardada en el servidor.

**Parte legal.** Si los mensajes o los registros contienen datos personales, necesito una base jurídica para tratarlos y debo informar a los usuarios del uso que hago de ellos y de cuánto tiempo los guardo. Recogería solo los datos necesarios y los protegería según el [RGPD, artículos 5, 6, 13 y 32](https://eur-lex.europa.eu/eli/reg/2016/679/2016-05-04/spa). También revisaría la [licencia Apache 2.0 del modelo Qwen 0.5B](https://huggingface.co/Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF) antes de ofrecer el servicio.
