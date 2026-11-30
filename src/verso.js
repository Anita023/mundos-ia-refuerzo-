// Paso 1: Función para generar el verso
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

    // Paso 2: Consultar la API de texto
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

    // Paso 3: Validar la respuesta
    if (!respuesta.ok) {
        throw new Error(
            `La API de texto respondió con el estado ${respuesta.status}`
        );
    }

    const datos = await respuesta.json();

    let verso = datos.choices[0].message.content.trim();

    // Paso 4: Validar que el verso no esté vacío
    if (verso === '') {
        throw new Error('El modelo devolvió un verso vacío.');
    }

    // Paso 5: Controlar la longitud del verso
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