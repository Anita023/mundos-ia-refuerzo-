// Paso 1: Generar el audio del verso
async function generarVoz(verso) {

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

    // Paso 2: Validar la respuesta
    if (!respuesta.ok) {

    const detalle = await respuesta.text();

    throw new Error(
        `La API de voz respondió con el estado ${respuesta.status}: ${detalle}`
    );
}

    // Paso 3: Convertir la respuesta en bytes
    const bytes = Buffer.from(
        await respuesta.arrayBuffer()
    );

    // Paso 4: Comprobar que el audio no esté vacío
    if (bytes.length === 0) {
        throw new Error('El audio recibido está vacío.');
    }

    // Paso 5: Validar el formato WAV
    if (bytes.toString('ascii', 0, 4) !== 'RIFF') {
        throw new Error('El archivo recibido no es un audio WAV válido.');
    }

    return bytes;
}

module.exports = {
    generarVoz
};