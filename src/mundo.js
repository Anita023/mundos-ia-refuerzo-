// Importar los módulos necesarios
const fs = require('fs');
const path = require('path');
const hash = require('object-hash');

// Función para crear y validar el mundo
function crearMundo(args) {

    // Verificar que lleguen exactamente 5 argumentos
    if (args.length !== 5) {
        throw new Error('Debes ingresar exactamente 5 argumentos.');
    }

    // Recorrer los argumentos y verificar que no estén vacíos
    for (let i = 0; i < args.length; i++) {
        if (args[i].trim() === '') {
            throw new Error('Ningún argumento puede estar vacío.');
        }
    }

    // Obtener la situación y el mundo sin espacios externos
    const situacion = args[0].trim();
    const mundo = args[1].trim();

    // Guardar los tres sentimientos en un arreglo
    const sentimientos = [
        args[2].trim(),
        args[3].trim(),
        args[4].trim()
    ];

    // Convertir los sentimientos a minúsculas para compararlos
    const s1 = sentimientos[0].toLowerCase();
    const s2 = sentimientos[1].toLowerCase();
    const s3 = sentimientos[2].toLowerCase();

    // Verificar que los sentimientos sean diferentes
    if (s1 === s2 || s1 === s3 || s2 === s3) {
        throw new Error('Los 3 sentimientos deben ser diferentes.');
    }

    // Verificar que los sentimientos no sean números
    for (const sentimiento of sentimientos) {
        if (!isNaN(sentimiento)) {
            throw new Error('Los sentimientos no pueden ser números.');
        }
    }

    // Generar un identificador de 8 caracteres
    // No se incluye la fecha para obtener siempre el mismo ID
    const id = hash({
        situacion,
        mundo,
        sentimientos
    }).slice(0, 8);

    // Retornar el objeto con toda la información del mundo
    return {
        id,
        situacion,
        mundo,
        sentimientos,
        creadoEn: new Date().toISOString()
    };
}

// Función para guardar el mundo en un archivo JSON
function guardarMundo(mundo) {

    // Construir la ruta de la carpeta data
    const carpeta = path.join(__dirname, '..', 'data');

    // Crear la carpeta si no existe
    fs.mkdirSync(carpeta, { recursive: true });

    // Construir la ruta del archivo JSON
    const ruta = path.join(
        carpeta,
        `mundo_${mundo.id}.json`
    );

    // Convertir el objeto a texto JSON y guardarlo
    fs.writeFileSync(
        ruta,
        JSON.stringify(mundo, null, 2),
        'utf-8'
    );

    // Retornar la ruta del archivo guardado
    return ruta;
}

// Función para leer el mundo guardado
function leerMundo(ruta) {

    // Leer el contenido del archivo como texto
    const contenido = fs.readFileSync(ruta, 'utf-8');

    // Convertir el texto JSON en un objeto JavaScript
    return JSON.parse(contenido);
}

// Exportar las funciones para utilizarlas en index.js
module.exports = {
    crearMundo,
    guardarMundo,
    leerMundo
};