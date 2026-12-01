# Versos IA

## Descripción del proyecto

Versos IA es un programa de consola desarrollado con Node.js que permite crear mundos imaginarios a partir de una situación, un mundo y tres sentimientos diferentes.

El programa utiliza inteligencia artificial para generar un verso literario relacionado con la información ingresada y posteriormente convertirlo en un audio en formato WAV.

El proyecto fue desarrollado como parte de un taller de programación del SENA, aplicando los conocimientos adquiridos durante las sesiones de formación.

## Objetivos

- Recibir y validar argumentos desde la consola.
- Generar un identificador mediante object-hash.
- Crear, guardar y leer archivos JSON.
- Consumir APIs de inteligencia artificial mediante fetch.
- Generar versos literarios y archivos de audio.
- Controlar errores mediante mensajes claros.
- Ahorrar cuota reutilizando los archivos generados.
- Proteger las credenciales mediante variables de entorno.

## Tecnologías utilizadas

- JavaScript.
- Node.js.
- npm.
- Git y GitHub.
- CommonJS.
- Módulo nativo fs.
- Módulo nativo path.
- Paquete object-hash.
- Fetch nativo de Node.js.
- Variables de entorno.
- API de Groq.
- API de Groq Orpheus.

## Requisitos

Para ejecutar el proyecto se necesita:

- Node.js versión 20.12 o superior.
- npm.
- Git.
- Una clave de API de Groq con acceso a los modelos utilizados.
- Conexión a internet para generar nuevos versos y audios.
- Un reproductor compatible con archivos WAV.

## Instalación

### Paso 1. Clonar el repositorio

```bash
git clone https://github.com/Anita023/mundos-ia-refuerzo-.git
```

### Paso 2. Ingresar a la carpeta del proyecto

```bash
cd mundos-ia-refuerzo-
```

### Paso 3. Instalar las dependencias

```bash
npm install
```

### Paso 4. Configurar las variables de entorno

Copiar el archivo .env.example y crear un archivo llamado .env.

Desde Git Bash se puede utilizar el siguiente comando:

```bash
cp .env.example .env
```

Configurar las siguientes variables:

```env
TEXTO_API_KEY=TU_CLAVE_DE_GROQ
TEXTO_URL=https://api.groq.com/openai/v1/chat/completions
TEXTO_MODELO=openai/gpt-oss-20b

VOZ_API_KEY=TU_CLAVE_DE_GROQ
VOZ_URL=https://api.groq.com/openai/v1/audio/speech
VOZ_MODELO=canopylabs/orpheus-v1-english
VOZ_NOMBRE=hannah

VERSO_IDIOMA=English
```

Las claves reales deben guardarse únicamente en el archivo .env y nunca deben compartirse ni subirse a GitHub.

## Servicios utilizados

### Generación de texto

- Proveedor: Groq.
- Modelo: openai/gpt-oss-20b.
- Idioma: inglés.
- Documentación: https://console.groq.com/docs

### Generación de audio

- Proveedor: Groq Orpheus.
- Modelo: canopylabs/orpheus-v1-english.
- Voz: hannah.
- Idioma: inglés.
- Formato: WAV.
- Documentación: https://console.groq.com/docs/text-to-speech

## Ejecución del programa

El programa recibe exactamente cinco argumentos:

1. Una situación.
2. Un mundo imaginario.
3. Primer sentimiento.
4. Segundo sentimiento.
5. Tercer sentimiento.

### Ejemplo de ejecución

```bash
npm start -- "El sol pierde su luz" "Un reino de montañas doradas" miedo nostalgia esperanza
```

### Segundo ejemplo

```bash
npm start -- "El oceano comienza a brillar" "Una ciudad submarina de cristal" alegria sorpresa curiosidad
```

La situación y el mundo deben escribirse entre comillas para que el programa los reciba como argumentos individuales.

## Funcionamiento del programa

### Paso 1. Creación del mundo

El programa recibe los argumentos mediante process.argv y realiza las siguientes validaciones:

- Deben ingresar exactamente cinco argumentos.
- Ningún argumento puede estar vacío.
- Los tres sentimientos deben ser diferentes.
- Los sentimientos no pueden ser únicamente valores numéricos.

Después utiliza object-hash para generar un identificador de ocho caracteres y guarda la información en un archivo JSON dentro de la carpeta data.

### Paso 2. Generación del verso

El programa lee el archivo JSON y envía la información a la API de texto de Groq mediante fetch.

El modelo genera un verso literario en inglés de máximo 200 caracteres, el cual se guarda en un archivo TXT dentro de la carpeta versos.

Si el archivo ya existe, el programa lo reutiliza sin realizar una nueva petición a la API.

### Paso 3. Generación del audio

El programa lee el verso almacenado y lo envía a la API de Groq Orpheus.

La respuesta se recibe como datos binarios y se convierte en un Buffer para guardar el audio en formato WAV dentro de la carpeta audios.

Si el audio ya existe, el programa lo reutiliza.

Finalmente, muestra el identificador del mundo y el tamaño del audio con dos decimales.

## Estructura del proyecto

```text
versos-ia/
│
├── src/
│   ├── index.js
│   ├── mundo.js
│   ├── verso.js
│   └── voz.js
│
├── data/
├── versos/
├── audios/
├── evidencias/
├── node_modules/
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── PROMPT.md
└── README.md
```

Las carpetas data, versos y audios se crean durante la ejecución del programa.

## Descripción de los módulos

| Archivo | Función |
|---|---|
| index.js | Controla la ejecución general del programa y organiza los tres pasos principales. |
| mundo.js | Valida los argumentos, genera el identificador y guarda o lee el archivo JSON. |
| verso.js | Realiza la petición a la API de texto y obtiene el verso literario. |
| voz.js | Realiza la petición a la API de voz y obtiene los datos binarios del audio. |

## Archivos generados

Cada mundo genera tres archivos que comparten el mismo identificador.

Por ejemplo:

```text
data/mundo_13c81c98.json
versos/mundo_13c81c98.txt
audios/mundo_13c81c98.wav
```

El archivo JSON contiene el identificador, la situación, el mundo, los sentimientos y la fecha de creación.

El archivo TXT contiene el verso generado por la inteligencia artificial.

El archivo WAV contiene la narración del verso.

## Ahorro de cuota

El programa utiliza fs.existsSync para verificar si los archivos de texto y audio ya existen.

Cuando se ejecuta nuevamente un comando con los mismos argumentos, se obtiene el mismo identificador y se reutilizan los archivos existentes.

De esta manera, se evita realizar peticiones innecesarias a las APIs y consumir la cuota gratuita.

## Manejo de errores

El programa utiliza try/catch para controlar los errores y mostrar mensajes claros al usuario.

| Error | Descripción |
|---|---|
| Argumentos incompletos | No se ingresaron exactamente cinco argumentos. |
| Argumentos vacíos | Alguno de los datos ingresados está vacío. |
| Sentimientos repetidos | Dos o más sentimientos son iguales. |
| Sentimientos numéricos | Se ingresó un número como sentimiento. |
| 400 | La solicitud enviada a la API no es válida. |
| 401 / 403 | Problemas de autenticación o permisos. |
| 402 / 429 | Límite de cuota o de peticiones alcanzado. |
| 404 / 410 | Modelo o recurso no disponible. |
| TypeError | Problemas de conexión con el servicio. |
| TimeoutError | El servicio superó el tiempo de espera. |

Cuando ocurre un error, el programa establece process.exitCode = 1 para indicar que la ejecución no finalizó correctamente.

## Mejoras realizadas

Durante el desarrollo del proyecto se realizaron tres modificaciones adicionales con apoyo de la inteligencia artificial.

### 1. Validación de sentimientos numéricos

Se agregó una validación mediante un ciclo for...of y la función isNaN para evitar que el usuario ingrese números como sentimientos.

### 2. Identificador del mundo

Se agregó un console.log para mostrar el identificador del mundo creado y facilitar la identificación de los archivos correspondientes.

### 3. Tamaño del audio

Se agregó una constante llamada tamanoAudio que obtiene la longitud del archivo de audio en bytes y la divide entre 1024.

Se utiliza toFixed(2) para mostrar el resultado con dos decimales. El programa presenta esta medida como KB, aunque técnicamente corresponde a KiB.

## Seguridad del proyecto

Para proteger las credenciales y evitar subir archivos innecesarios al repositorio, se utiliza un archivo .gitignore con el siguiente contenido:

```text
node_modules/
.env
data/
versos/
audios/
```

El archivo .env.example sí se incluye en el repositorio porque contiene la configuración necesaria, pero no contiene las claves privadas.

Las claves de las APIs no se muestran en los mensajes de consola ni se escriben directamente en el código.

## Experimento de publicación con npm

Para comprobar la importancia del archivo .gitignore, realicé dos simulaciones de publicación utilizando el siguiente comando:

```bash
npm publish --dry-run
```

### Prueba con .gitignore

Al ejecutar el comando en el proyecto original, comprobé que los siguientes archivos y carpetas no aparecían en la lista de publicación:

- .env
- node_modules/
- data/
- versos/
- audios/

Esto permite proteger las credenciales y evitar la publicación innecesaria de archivos generados.

### Prueba sin .gitignore

Realicé una segunda simulación en una carpeta independiente, utilizando un archivo .env con una clave ficticia y archivos de prueba en las carpetas data, versos y audios.

Al ejecutar el comando sin .gitignore, comprobé que estos archivos de prueba aparecían en la lista de publicación.

Utilicé una carpeta independiente para evitar exponer accidentalmente las credenciales reales del proyecto.

### Conclusión del experimento

Este experimento me permitió comprender la importancia del archivo .gitignore, ya que publicar un proyecto sin las exclusiones necesarias podría exponer información privada y archivos innecesarios.

Las pruebas fueron simulaciones. No se realizó ninguna publicación real en npm.

## Evidencias

En la carpeta evidencias se documentan las pruebas realizadas durante el desarrollo del proyecto:

- Ejecución completa de dos mundos diferentes.
- Generación de archivos JSON, TXT y WAV.
- Reutilización de archivos para ahorrar cuota.
- Validación de argumentos incompletos.
- Validación de sentimientos repetidos.
- Validación de argumentos vacíos.
- Error de autenticación.
- Error de modelo inexistente.
- Error de conexión.
- Funcionamiento final del programa.
- Simulación de publicación con .gitignore.
- Simulación de publicación sin .gitignore.
- Verificación de archivos incluidos en Git.
- Historial de commits.

## Preguntas de reflexión

### 1. ¿Por qué el id se calcula sin la fecha? ¿Qué pasaría si la incluyeras?

El identificador se calcula sin la fecha para que, al ingresar los mismos datos, se genere el mismo id. Si incluyera la fecha, el identificador cambiaría en cada ejecución y el programa no podría reutilizar los archivos generados anteriormente.

### 2. ¿Por qué el idioma del verso debe coincidir con el idioma de la voz?

Porque el modelo de voz está diseñado para pronunciar correctamente un idioma determinado. En mi proyecto utilicé el inglés tanto para el verso como para la voz. Si utilizara un verso en español con una voz en inglés, podría presentar errores de pronunciación.

### 3. ¿Qué diferencia hay entre una respuesta JSON de texto y una respuesta con los bytes de un audio? ¿Qué es base64?

Una respuesta JSON contiene información estructurada que podemos leer y convertir en objetos de JavaScript. Una respuesta de audio contiene datos binarios que debemos guardar como bytes. Base64 es una forma de representar datos binarios mediante caracteres de texto.

### 4. ¿Qué pasaría si guardas el audio con 'utf-8'? ¿Por qué?

Si convierto los bytes del audio a texto utilizando UTF-8 antes de guardarlos, podría alterar su información y dañar el archivo. Por eso utilizo Buffer para conservar los datos binarios originales del audio.

### 5. ¿Qué pasos consumen cuota gratuita y cómo evitaste repetirlos?

La generación del verso y la generación del audio consumen cuota porque realizan peticiones a las APIs de Groq. Para evitar repetir estas peticiones, utilicé fs.existsSync para comprobar si los archivos ya existen y reutilizarlos.

### 6. Si usaste IA: ¿qué fue lo más difícil de pedirle y qué parte tuviste que corregir tú?

Lo más difícil fue solicitar ayuda para solucionar los errores de la API de voz y mantener el código dentro de los conocimientos vistos en clase. Tuve que revisar la configuración de las variables de entorno, realizar pruebas y comprobar que las soluciones funcionaran correctamente.

## Uso de inteligencia artificial

Durante el desarrollo del proyecto utilicé ChatGPT como herramienta de apoyo para comprender el código, solucionar errores y realizar pruebas.

El proceso de utilización de la inteligencia artificial, los prompts, las modificaciones y los aprendizajes se encuentran documentados en el archivo PROMPT.md.

## Conclusión

El desarrollo de este proyecto me permitió fortalecer mis conocimientos de JavaScript y Node.js, aprender a consumir APIs de inteligencia artificial, trabajar con archivos JSON, TXT y WAV, controlar errores y proteger las credenciales de acceso.

También comprendí la importancia de organizar el código en módulos, reutilizar los archivos generados y utilizar Git y GitHub para llevar un control de los avances del proyecto.

## Autora

- GitHub: [Anita023](https://github.com/Anita023)
- Institución: SENA.
- Proyecto académico: Versos IA.
- Año: 2026.