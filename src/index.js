const fs = require('fs');
const path = require('path');

const {
    crearMundo,
    guardarMundo,
    leerMundo
} = require('./mundo');

const { escribirVerso } = require('./verso');
const { generarVoz } = require('./voz');

async function main() {

    try {

        // Paso 1: Crear y guardar el mundo
        const args = process.argv.slice(2);

        const mundo = crearMundo(args);

        const rutaMundo = guardarMundo(mundo);

        console.log(
            `Paso 1: mundo guardado en data/mundo_${mundo.id}.json`
        );

        // Leer el JSON guardado
        const mundoGuardado = leerMundo(rutaMundo);

        // Paso 2: Preparar la carpeta de versos
        const carpetaVersos = path.join(
            __dirname, '..', 'versos'
        );

        fs.mkdirSync(carpetaVersos, {
            recursive: true
        });

        const rutaVerso = path.join(
            carpetaVersos,
            `mundo_${mundoGuardado.id}.txt`
        );

        // Paso 3: Preparar la carpeta de audios
        const carpetaAudios = path.join(
            __dirname, '..', 'audios'
        );

        fs.mkdirSync(carpetaAudios, {
            recursive: true
        });

        const rutaAudio = path.join(
            carpetaAudios,
            `mundo_${mundoGuardado.id}.wav`
        );

        // Cargar el .env si necesitamos alguna API
        if (!fs.existsSync(rutaVerso) ||
            !fs.existsSync(rutaAudio)) {

            process.loadEnvFile(
                path.join(__dirname, '..', '.env')
            );
        }

        // Paso 2: Generar o reutilizar el verso
        if (fs.existsSync(rutaVerso)) {

            console.log(
                'Paso 2: el verso ya existía, no se llamó al modelo de texto.'
            );

        } else {

            const verso = await escribirVerso(mundoGuardado);

            fs.writeFileSync(rutaVerso, verso, 'utf-8');

            console.log(
                `Paso 2: verso guardado en versos/mundo_${mundoGuardado.id}.txt`
            );
        }

        // Leer el verso desde el archivo TXT
        const versoGuardado = fs.readFileSync(
            rutaVerso, 'utf-8'
        );

        // Paso 3: Generar o reutilizar el audio
        if (fs.existsSync(rutaAudio)) {

            console.log(
                'Paso 3: el audio ya existía, no se llamó al modelo de voz.'
            );

        } else {

            const audio = await generarVoz(versoGuardado);

            fs.writeFileSync(rutaAudio, audio);

            console.log(
                `Paso 3: audio guardado en audios/mundo_${mundoGuardado.id}.wav`
            );
        }

        console.log('\nVerso generado:\n');
        console.log(versoGuardado);

        console.log('\nListo. Escucha la carpeta audios/');

        // Mostrar el identificador del mundo
        console.log("Identificador del mundo:", mundo.id);


        // Calcular el tamaño del audio en KB
        const tamanoAudio = fs.readFileSync(rutaAudio).length / 1024;

        console.log("Tamaño del audio:", tamanoAudio.toFixed(2), "KB");

    } catch (error) {

    if (error.name === 'TimeoutError') {

        console.error(
            'Error: se agotó el tiempo de espera de la API.'
        );

    } else if (error instanceof TypeError) {

        console.error(
            'Error: revisa la conexión a internet y la configuración de la API.'
        );

    } else {

        console.error('Error: ' + error.message);
    }

    console.log('Ejemplo de uso:');

    console.log(
        'npm start -- "Situación" "Mundo" nostalgia miedo esperanza'
    );

    process.exitCode = 1;
}
}



main();