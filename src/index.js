// Importar los módulos para manejar archivos y rutas
const fs = require('fs');
const path = require('path');

// Importar las funciones del archivo mundo.js
const {
    crearMundo,
    guardarMundo,
    leerMundo
} = require('./mundo');

// Importar la función para generar el verso
const { escribirVerso } = require('./verso');

// Importar la función para generar el audio
const { generarVoz } = require('./voz');

// Función principal del programa
async function main() {

    // Ejecutar el programa y controlar los posibles errores
    try {

        // PASO 1: CREAR Y GUARDAR EL MUNDO

        // Obtener los argumentos ingresados por el usuario
        const args = process.argv.slice(2);

        // Crear el objeto con la información del mundo
        const mundo = crearMundo(args);

        // Guardar el mundo en un archivo JSON
        const rutaMundo = guardarMundo(mundo);

        // Informar que el mundo fue guardado
        console.log(
            `Paso 1: mundo guardado en data/mundo_${mundo.id}.json`
        );

        // Leer el mundo desde el archivo JSON guardado
        const mundoGuardado = leerMundo(rutaMundo);


        // PASO 2: PREPARAR LA CARPETA DE VERSOS

        // Construir la ruta de la carpeta versos
        const carpetaVersos = path.join(
            __dirname, '..', 'versos'
        );

        // Crear la carpeta si no existe
        fs.mkdirSync(carpetaVersos, {
            recursive: true
        });

        // Construir la ruta del archivo TXT
        const rutaVerso = path.join(
            carpetaVersos,
            `mundo_${mundoGuardado.id}.txt`
        );


        // PASO 3: PREPARAR LA CARPETA DE AUDIOS

        // Construir la ruta de la carpeta audios
        const carpetaAudios = path.join(
            __dirname, '..', 'audios'
        );

        // Crear la carpeta si no existe
        fs.mkdirSync(carpetaAudios, {
            recursive: true
        });

        // Construir la ruta del archivo WAV
        const rutaAudio = path.join(
            carpetaAudios,
            `mundo_${mundoGuardado.id}.wav`
        );


        // Cargar el archivo .env solamente si necesitamos una API
        if (!fs.existsSync(rutaVerso) ||
            !fs.existsSync(rutaAudio)) {

            // Cargar las variables de entorno
            process.loadEnvFile(
                path.join(__dirname, '..', '.env')
            );
        }


        // PASO 2: GENERAR O REUTILIZAR EL VERSO

        // Verificar si el archivo TXT ya existe
        if (fs.existsSync(rutaVerso)) {

            // Reutilizar el verso para ahorrar cuota
            console.log(
                'Paso 2: el verso ya existía, no se llamó al modelo de texto.'
            );

        } else {

            // Solicitar un verso a la API de texto
            const verso = await escribirVerso(mundoGuardado);

            // Guardar el verso en un archivo TXT
            fs.writeFileSync(rutaVerso, verso, 'utf-8');

            // Informar que el verso fue guardado
            console.log(
                `Paso 2: verso guardado en versos/mundo_${mundoGuardado.id}.txt`
            );
        }

        // Leer el verso desde el archivo TXT
        const versoGuardado = fs.readFileSync(
            rutaVerso, 'utf-8'
        );


        // PASO 3: GENERAR O REUTILIZAR EL AUDIO

        // Verificar si el archivo WAV ya existe
        if (fs.existsSync(rutaAudio)) {

            // Reutilizar el audio para ahorrar cuota
            console.log(
                'Paso 3: el audio ya existía, no se llamó al modelo de voz.'
            );

        } else {

            // Enviar el verso a la API de voz
            const audio = await generarVoz(versoGuardado);

            // Guardar los bytes del audio sin convertirlos a texto
            fs.writeFileSync(rutaAudio, audio);

            // Informar que el audio fue guardado
            console.log(
                `Paso 3: audio guardado en audios/mundo_${mundoGuardado.id}.wav`
            );
        }


        // MOSTRAR LOS RESULTADOS

        // Mostrar el verso generado en la consola
        console.log('\nVerso generado:\n');
        console.log(versoGuardado);

        // Informar que el proceso terminó
        console.log('\nListo. Escucha la carpeta audios/');

        // Mostrar el identificador del mundo
        console.log('Identificador del mundo:', mundo.id);

        // Obtener el tamaño del audio y convertirlo de bytes a KB
        const tamanoAudio = fs.readFileSync(rutaAudio).length / 1024;

        // Mostrar el tamaño del audio
        console.log('Tamaño del audio:', Math.round(tamanoAudio * 100) / 100, 'KB');


    } catch (error) {

        // MANEJO DE ERRORES

        // Verificar si se agotó el tiempo de espera
        if (error.name === 'TimeoutError') {

            console.error(
                'Error: se agotó el tiempo de espera de la API.'
            );

        // Verificar si ocurrió un posible error de conexión
        } else if (error instanceof TypeError) {

            console.error(
                'Error: revisa la conexión a internet y la configuración de la API.'
            );

        } else {

            // Mostrar el mensaje de cualquier otro error
            console.error('Error: ' + error.message);
        }

        // Mostrar un ejemplo de ejecución correcta
        console.log('Ejemplo de uso:');

        console.log(
            'npm start -- "Situación" "Mundo" nostalgia miedo esperanza'
        );

        // Indicar que el programa terminó con un error
        process.exitCode = 1;
    }
}

// Ejecutar la función principal
main();