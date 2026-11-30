const {
    crearMundo,
    guardarMundo,
    leerMundo
} = require('./mundo');

async function main() {

    try {

        // Paso 1: Recibir los argumentos
        const args = process.argv.slice(2);

        // Paso 2: Crear el mundo
        const mundo = crearMundo(args);

        // Paso 3: Guardar el JSON
        const ruta = guardarMundo(mundo);

        console.log(
            `Paso 1: mundo guardado en data/mundo_${mundo.id}.json`
        );

        // Paso 4: Leer el JSON guardado
        const mundoGuardado = leerMundo(ruta);

        console.log('Contenido del JSON:');
        console.log(mundoGuardado);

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