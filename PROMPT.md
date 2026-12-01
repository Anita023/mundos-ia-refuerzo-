# PROMPT.md — Proyecto Versos IA

## Declaración del uso de inteligencia artificial

Usé IA: Sí.

Utilicé inteligencia artificial como herramienta de apoyo para desarrollar el proyecto, comprender el código, solucionar errores y realizar las pruebas de funcionamiento.

## Herramienta y modelo utilizado

- Herramienta: ChatGPT.
- Modelo: GPT-6.2.

## Prompt inicial


Quiero construir un programa de consola llamado "versos-ia" y comprender su funcionamiento durante el desarrollo.

**CONTEXTO:**

Solo conozco estos temas: process.argv, módulos con require, el módulo nativo fs (writeFileSync, readFileSync, existsSync, mkdirSync), path, npm (init, install, scripts), el paquete object-hash, variables de entorno con .env y process.loadEnvFile, async/await con try/catch y el fetch nativo de Node.

**OBJETIVO:**

1. Recibir por parámetros una situación, un mundo y tres sentimientos diferentes. Validar que ningún argumento esté vacío ni que los sentimientos se repitan.
2. Generar un identificador de ocho caracteres utilizando object-hash y guardar la información en un objeto JSON en `data/mundo_<id>.json`.
3. Leer ese JSON y enviarlo con fetch a la API de un modelo de lenguaje para que escriba un verso literario corto de máximo 200 caracteres. Guardarlo en `versos/mundo_<id>.txt`.
4. Enviar ese verso con fetch a la API de un modelo de texto a voz y guardar el audio en `audios/mundo_<id>.wav`.
5. Controlar los posibles errores de las APIs mediante mensajes claros y fáciles de entender.

**RESTRICCIONES:**

- No uses dotenv, axios, SDK de proveedores, librerías de audio, readline, commander ni frameworks.
- Utiliza código sencillo, organizado y con comentarios en español numerados ("Paso 1", "Paso 2"...).
- Las API keys deben leerse desde el archivo .env y nunca escribirse directamente en el código.
- Utiliza .gitignore para proteger las credenciales y excluir los archivos generados.
- Si el archivo .txt o el audio ya existen, reutilízalos para evitar consumir cuota innecesariamente.
- Divide el código en src/index.js, src/mundo.js, src/verso.js y src/voz.js.

**SERVICIOS:**

- Texto: Groq, utilizando el modelo openai/gpt-oss-20b.
- Voz: Groq Orpheus, utilizando el modelo canopylabs/orpheus-v1-english.
- Voz seleccionada: hannah.
- Idioma del verso y del audio: inglés.
- Formato del audio: WAV.

**FORMA DE RESPONDER:**

Guíame paso a paso, entrega un archivo a la vez y explica cada bloque de código de manera breve y sencilla.

Incluye ejemplos y comandos para comprobar el funcionamiento de cada etapa. Si aparece algún error, explica su causa y cómo solucionarlo.

Proporciona los comandos necesarios para realizar los commits y subir los avances a GitHub.

No utilices conocimientos que estén fuera del contexto indicado y espera a que confirme el funcionamiento de cada etapa antes de continuar con la siguiente.

## Prompts adicionales

Las siguientes solicitudes fueron organizadas y redactadas posteriormente a partir de las consultas realizadas durante el desarrollo del proyecto.

### Prompt 1 — Configuración de Git y GitHub

Ayúdame a conectar mi proyecto versos-ia con un repositorio de GitHub. Explícame paso a paso los comandos que debo utilizar desde Git Bash para configurar el repositorio remoto, realizar los commits y subir los avances del proyecto. Utiliza explicaciones sencillas porque estoy aprendiendo a trabajar con Git.

**Respuesta de la IA:** Me explicó cómo configurar el repositorio remoto y utilizar los comandos de Git para guardar y subir los cambios.

**Qué hice:** Ejecuté los comandos, corregí la configuración del repositorio remoto y subí los avances a GitHub.

### Prompt 2 — Solución de errores en la API de voz

Estoy intentando generar el audio WAV utilizando la API de Groq Orpheus, pero el programa presenta errores 401 y 400. Ayúdame a identificar sus causas y solucionarlos sin utilizar librerías adicionales ni mostrar mis claves privadas. Explícame cómo comprobar que la configuración del archivo .env y el modelo de voz sean correctos.

**Respuesta de la IA:** Me explicó los errores de autenticación y me ayudó a identificar un problema relacionado con los términos de uso del modelo de voz.

**Qué hice:** Revisé la configuración, solucioné los inconvenientes y comprobé que los audios se generaran correctamente.

### Prompt 3 — Pruebas de funcionamiento y evidencias

Ayúdame a realizar las pruebas finales del programa versos-ia. Proporciona comandos para generar dos mundos diferentes, comprobar la creación de los archivos JSON, TXT y WAV, verificar el ahorro de cuota y provocar errores controlados. También indícame qué capturas de pantalla debo tomar y cómo nombrarlas para organizar la carpeta de evidencias del taller.

**Respuesta de la IA:** Me proporcionó comandos para realizar las pruebas y organizar las evidencias.

**Qué hice:** Ejecuté las pruebas, comprobé los resultados y guardé las capturas de pantalla correspondientes.

## Cambios realizados al código con apoyo de la IA

### Cambio 1 — Validación de los sentimientos

**Archivo modificado:** src/mundo.js.

Agregué una validación que recorre el arreglo de sentimientos mediante un ciclo for...of. Utilicé !isNaN para verificar si alguno de los sentimientos puede convertirse en un número. Si se cumple la condición, el programa lanza un error indicando que los sentimientos no pueden ser números.

**Código agregado:**

```javascript
for (const sentimiento of sentimientos) {
    if (!isNaN(sentimiento)) {
        throw new Error("Los sentimientos no pueden ser números.");
    }
}
```

**Motivo del cambio:** Mejorar la validación de los datos ingresados y evitar que se utilicen números como sentimientos.

### Cambio 2 — Mostrar el identificador del mundo

**Archivo modificado:** src/index.js.

Agregué un console.log que muestra el identificador del mundo creado mediante mundo.id.

**Código agregado:**

```javascript
console.log("Identificador del mundo:", mundo.id);
```

**Motivo del cambio:** Identificar más fácilmente el mundo creado y los archivos JSON, TXT y WAV correspondientes.

### Cambio 3 — Mostrar el tamaño del audio

**Archivo modificado:** src/index.js.

Creé una constante llamada tamanoAudio, la cual, por medio de fs.readFileSync, lee el archivo que se encuentra en rutaAudio. Después obtiene su longitud en bytes y divide esa cantidad entre 1024.

Finalmente, utilizo console.log para mostrar el tamaño del audio y toFixed(2) para presentar el resultado con dos decimales.

**Código agregado:**

```javascript
const tamanoAudio = fs.readFileSync(rutaAudio).length / 1024;

console.log("Tamaño del audio:", tamanoAudio.toFixed(2), "KB");
```

**Motivo del cambio:** Obtener información adicional sobre el archivo de audio generado y mostrar su tamaño de manera organizada.

Estas tres modificaciones fueron propuestas con apoyo de la inteligencia artificial. Las incorporé al proyecto y estudié su funcionamiento para comprenderlas y poder explicarlas.

## Explicación de una línea de código

La línea de código que no comprendía completamente al principio fue:

```javascript
tamanoAudio.toFixed(2)
```

No entendía qué significaba el número 2 dentro del método toFixed.

Después de solicitar una explicación, comprendí que este número indica la cantidad de decimales que quiero mostrar. En este caso, permite redondear y presentar el tamaño del audio con dos cifras decimales.

Por ejemplo, si el tamaño del audio es 245.83756, al utilizar toFixed(2) el resultado será 245.84.

## Error encontrado y solución

Durante el desarrollo del proyecto tuve problemas al intentar generar el audio con la API de Groq.

Inicialmente se presentó un error 401, relacionado con la autenticación. Después apareció un error 400 con el siguiente mensaje:

`model_terms_required`

Con ayuda de la inteligencia artificial, comprendí que este último error estaba relacionado con los términos de uso del modelo de voz.

Revisé las variables de entorno y los requisitos del modelo. Después de solucionar el problema, ejecuté nuevamente el programa y comprobé que los audios WAV se generaran correctamente.

Gracias a este error aprendí que no todos los problemas están relacionados con el código, sino que también pueden depender de la configuración y los requisitos de los servicios externos.