const fs = require('fs');
const path = require('path');

const {
    crearMundo,
    guardarMundo,
    leerMundo
} = require('./mundo');

const { escribirVerso } = require('./verso');

async function main() {

    try {

        // Paso 1: Crear y guardar el mundo
        const args = process.argv.slice(2);

        const mundo = crearMundo(args);

        const rutaMundo = guardarMundo(mundo);

        console.log(
            `Paso 1: mundo guardado en data/mundo_${mundo.id}.json`
        );

        // Leer el JSON desde el archivo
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

        // Comprobar si el verso ya existe
        if (fs.existsSync(rutaVerso)) {

            console.log(
                'Paso 2: el verso ya existía, no se llamó al modelo de texto.'
            );

        } else {

            // Cargar las variables de entorno
            process.loadEnvFile(
                path.join(__dirname, '..', '.env')
            );

            // Consultar la inteligencia artificial
            const verso = await escribirVerso(mundoGuardado);

            // Guardar el verso
            fs.writeFileSync(rutaVerso, verso, 'utf-8');

            console.log(
                `Paso 2: verso guardado en versos/mundo_${mundoGuardado.id}.txt`
            );
        }

        // Mostrar el verso guardado
        const versoGuardado = fs.readFileSync(
            rutaVerso, 'utf-8'
        );

        console.log('\nVerso generado:\n');
        console.log(versoGuardado);

    } catch (error) {

        console.log('Error: ' + error.message);

        console.log('Ejemplo de uso:');

        console.log(
            'npm start -- "Situación" "Mundo" nostalgia miedo esperanza'
        );

        process.exitCode = 1;
    }
}

main();