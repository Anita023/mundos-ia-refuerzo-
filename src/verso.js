async function escribirVerso(mundo) {

    const mensajeSistema = `
        Eres un poeta especializado en mundos imaginarios
        de videojuegos.

        Escribe un verso literario de 2 a 4 líneas.
        El idioma debe ser ${process.env.VERSO_IDIOMA}.
        Máximo 180 caracteres en total.

        Representa la situación y el mundo mediante metáforas.
        Expresa los tres sentimientos del JSON.

        No incluyas títulos, markdown, comillas,
        corchetes, emojis ni explicaciones.
    `;

    if (!process.env.TEXTO_API_KEY) {
        throw new Error('Falta configurar TEXTO_API_KEY en el .env.');
    }

    const respuesta = await fetch(process.env.TEXTO_URL, {
        method: 'POST',

        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.TEXTO_API_KEY}`
        },

        body: JSON.stringify({
            model: process.env.TEXTO_MODELO,

            messages: [
                {
                    role: 'system',
                    content: mensajeSistema
                },
                {
                    role: 'user',
                    content: JSON.stringify(mundo)
                }
            ]
        }),

        signal: AbortSignal.timeout(30000)
    });

    // Manejo de errores HTTP
    if (!respuesta.ok) {

        const estado = respuesta.status;

        if (estado === 401 || estado === 403) {
            throw new Error(
                'API de texto: revisa la clave y los permisos.'
            );
        }

        if (estado === 402 || estado === 429) {

            const espera = respuesta.headers.get('retry-after');

            throw new Error(
                'API de texto: cuota o créditos agotados.' +
                (espera ? ` Retry-After: ${espera}` : '')
            );
        }

        if (estado === 404 || estado === 410) {
            throw new Error(
                'API de texto: revisa el modelo y la URL.'
            );
        }

        if (estado === 400) {
            throw new Error(
                'API de texto: solicitud incorrecta. Revisa los parámetros.'
            );
        }

        throw new Error(`API de texto: error HTTP ${estado}.`);
    }

    const datos = await respuesta.json();

    const contenido = datos.choices?.[0]?.message?.content;

    if (typeof contenido !== 'string' || contenido.trim() === '') {
        throw new Error('El modelo devolvió un verso vacío o inválido.');
    }

    let verso = contenido.trim();

    if (verso.length > 200) {

        const ultimoSalto = verso.lastIndexOf('\n', 200);

        if (ultimoSalto > 0) {
            verso = verso.slice(0, ultimoSalto);
        } else {
            verso = verso.slice(0, 200);
        }

        console.log('Aviso: el verso fue recortado.');
    }

    return verso;
}

module.exports = {
    escribirVerso
};