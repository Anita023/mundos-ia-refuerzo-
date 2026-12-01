const fs = require('fs');
const path = require('path');
const hash = require('object-hash');

// Paso 1: Crear y validar el mundo
function crearMundo(args) {

    if (args.length !== 5) {
        throw new Error('Debes ingresar exactamente 5 argumentos.');
    }

    // Validar que ningún argumento esté vacío
    for (let i = 0; i < args.length; i++) {
        if (args[i].trim() === '') {
            throw new Error('Ningún argumento puede estar vacío.');
        }
    }

    const situacion = args[0].trim();
    const mundo = args[1].trim();

    const sentimientos = [
        args[2].trim(),
        args[3].trim(),
        args[4].trim()
    ];

    // Validar que los sentimientos sean diferentes
    const s1 = sentimientos[0].toLowerCase();
    const s2 = sentimientos[1].toLowerCase();
    const s3 = sentimientos[2].toLowerCase();

    if (s1 === s2 || s1 === s3 || s2 === s3) {
        throw new Error('Los 3 sentimientos deben ser diferentes.');
    }

    // Validar que los sentimientos no sean números
    for (const sentimiento of sentimientos) {
        if (!isNaN(sentimiento)) {
            throw new Error("Los sentimientos no pueden ser números.");
        }
    }

    // Generar identificador único
    const id = hash({
        situacion,
        mundo,
        sentimientos
    }).slice(0, 8);

    // Crear el objeto
    return {
        id,
        situacion,
        mundo,
        sentimientos,
        creadoEn: new Date().toISOString()
    };
}

// Paso 2: Guardar el mundo en un archivo JSON
function guardarMundo(mundo) {

    const carpeta = path.join(__dirname, '..', 'data');

    fs.mkdirSync(carpeta, { recursive: true });

    const ruta = path.join(
        carpeta,
        `mundo_${mundo.id}.json`
    );

    fs.writeFileSync(
        ruta,
        JSON.stringify(mundo, null, 2),
        'utf-8'
    );

    return ruta;
}

// Paso 3: Leer el archivo JSON
function leerMundo(ruta) {

    const contenido = fs.readFileSync(ruta, 'utf-8');

    return JSON.parse(contenido);
}

// Exportar las funciones
module.exports = {
    crearMundo,
    guardarMundo,
    leerMundo
};