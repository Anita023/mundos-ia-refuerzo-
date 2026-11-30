async function generarVoz(verso) {

    if (!process.env.VOZ_API_KEY) {
        throw new Error('Falta configurar VOZ_API_KEY en el .env.');
    }

    const respuesta = await fetch(process.env.VOZ_URL, {

        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.VOZ_API_KEY}`
        },

        body: JSON.stringify({
            model: process.env.VOZ_MODELO,
            input: verso,
            voice: process.env.VOZ_NOMBRE,
            response_format: 'wav'
        }),

        signal: AbortSignal.timeout(60000)
    });

    // Manejo de errores HTTP
    if (!respuesta.ok) {

        const estado = respuesta.status;

        if (estado === 401 || estado === 403) {
            throw new Error(
                'API de voz: revisa la clave y los permisos.'
            );
        }

        if (estado === 402 || estado === 429) {

            const espera = respuesta.headers.get('retry-after');

            throw new Error(
                'API de voz: cuota o créditos agotados.' +
                (espera ? ` Retry-After: ${espera}` : '')
            );
        }

        if (estado === 404 || estado === 410) {
            throw new Error(
                'API de voz: revisa el modelo y la URL.'
            );
        }

        if (estado === 400) {
            throw new Error(
                'API de voz: revisa los parámetros y la habilitación del modelo.'
            );
        }

        throw new Error(`API de voz: error HTTP ${estado}.`);
    }

    const bytes = Buffer.from(
        await respuesta.arrayBuffer()
    );

    if (bytes.length === 0) {
        throw new Error('El audio recibido está vacío.');
    }

    if (bytes.toString('ascii', 0, 4) !== 'RIFF') {
        throw new Error('El archivo recibido no es un WAV válido.');
    }

    return bytes;
}

module.exports = {
    generarVoz
};