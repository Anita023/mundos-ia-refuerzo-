// Función asíncrona para convertir el verso en audio
async function generarVoz(verso) {

    // Verificar que exista la clave de la API de voz
    if (!process.env.VOZ_API_KEY) {
        throw new Error('Falta configurar VOZ_API_KEY en el .env.');
    }

    // Realizar la petición a la API de voz
    const respuesta = await fetch(process.env.VOZ_URL, {

        // Método utilizado para enviar información
        method: 'POST',

        // Indicar el formato de los datos y enviar la clave
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.VOZ_API_KEY}`
        },

        // Información que se envía a la API
        body: JSON.stringify({

            // Modelo encargado de generar la voz
            model: process.env.VOZ_MODELO,

            // Texto que se convertirá en audio
            input: verso,

            // Nombre de la voz configurada
            voice: process.env.VOZ_NOMBRE,

            // Formato del archivo de audio
            response_format: 'wav'
        }),

        // Cancelar la petición si supera los 60 segundos
        signal: AbortSignal.timeout(60000)
    });

    // Verificar si ocurrió algún error en la petición
    if (!respuesta.ok) {

        // Obtener el código HTTP de la respuesta
        const estado = respuesta.status;

        // Error de autenticación o permisos
        if (estado === 401 || estado === 403) {
            throw new Error(
                'API de voz: revisa la clave y los permisos.'
            );
        }

        // Error relacionado con la cuota o los créditos
        if (estado === 402 || estado === 429) {

            // Obtener el tiempo de espera si está disponible
            const espera = respuesta.headers.get('retry-after');

            throw new Error(
                'API de voz: cuota o créditos agotados.' +
                (espera ? ` Retry-After: ${espera}` : '')
            );
        }

        // Error relacionado con el modelo o la URL
        if (estado === 404 || estado === 410) {
            throw new Error(
                'API de voz: revisa el modelo y la URL.'
            );
        }

        // Error relacionado con los parámetros del modelo
        if (estado === 400) {
            throw new Error(
                'API de voz: revisa los parámetros y la habilitación del modelo.'
            );
        }

        // Mostrar cualquier otro error HTTP
        throw new Error(`API de voz: error HTTP ${estado}.`);
    }

    // Recibir los datos binarios del audio
    const datosAudio = await respuesta.arrayBuffer();

    // Crear un Buffer con los bytes recibidos
    const bytes = Buffer.from(datosAudio);

    // Verificar que el audio no esté vacío
    if (bytes.length === 0) {
        throw new Error('El audio recibido está vacío.');
    }

    // Verificar que los primeros cuatro bytes sean RIFF
    // Esta es una comprobación básica del formato WAV
    if (bytes.toString('ascii', 0, 4) !== 'RIFF') {
        throw new Error('El archivo recibido no es un WAV válido.');
    }

    // Retornar los bytes del audio generado
    return bytes;
}

// Exportar la función para utilizarla en index.js
module.exports = {
    generarVoz
};