// Función asíncrona para generar el verso con inteligencia artificial
async function escribirVerso(mundo) {

    // Instrucciones que debe seguir el modelo de texto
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

    // Verificar que exista la clave de la API
    if (!process.env.TEXTO_API_KEY) {
        throw new Error('Falta configurar TEXTO_API_KEY en el .env.');
    }

    // Realizar la petición a la API de texto
    const respuesta = await fetch(process.env.TEXTO_URL, {

        // POST permite enviar información al servicio
        method: 'POST',

        // Indicar el formato de los datos y enviar la clave
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${process.env.TEXTO_API_KEY}`
        },

        // Convertir la información de la petición a JSON
        body: JSON.stringify({

            // Modelo de inteligencia artificial
            model: process.env.TEXTO_MODELO,

            // Mensajes que recibe el modelo
            messages: [
                {
                    // Instrucciones para generar el verso
                    role: 'system',
                    content: mensajeSistema
                },
                {
                    // Información del mundo creado
                    role: 'user',
                    content: JSON.stringify(mundo)
                }
            ]
        }),

        // Cancelar la petición si supera los 30 segundos
        signal: AbortSignal.timeout(30000)
    });

    // Verificar si la petición presentó algún error
    if (!respuesta.ok) {

        // Obtener el código HTTP de la respuesta
        const estado = respuesta.status;

        // Error de autenticación o permisos
        if (estado === 401 || estado === 403) {
            throw new Error(
                'API de texto: revisa la clave y los permisos.'
            );
        }

        // Error relacionado con la cuota o los créditos
        if (estado === 402 || estado === 429) {

            // Obtener el tiempo de espera si está disponible
            const espera = respuesta.headers.get('retry-after');

            throw new Error(
                'API de texto: cuota o créditos agotados.' +
                (espera ? ` Retry-After: ${espera}` : '')
            );
        }

        // Error relacionado con el modelo o la URL
        if (estado === 404 || estado === 410) {
            throw new Error(
                'API de texto: revisa el modelo y la URL.'
            );
        }

        // Error por parámetros incorrectos
        if (estado === 400) {
            throw new Error(
                'API de texto: solicitud incorrecta. Revisa los parámetros.'
            );
        }

        // Mostrar cualquier otro error HTTP
        throw new Error(`API de texto: error HTTP ${estado}.`);
    }

    // Obtener la respuesta de la API en formato JSON
    const datos = await respuesta.json();

    // Extraer el contenido del verso generado
    const contenido = datos.choices?.[0]?.message?.content;

    // Verificar que el contenido sea texto y no esté vacío
    if (typeof contenido !== 'string' || contenido.trim() === '') {
        throw new Error('El modelo devolvió un verso vacío o inválido.');
    }

    // Eliminar los espacios al principio y al final
    let verso = contenido.trim();

    // Verificar que el verso no supere los 200 caracteres
    if (verso.length > 200) {

        // Recortar el verso a los primeros 200 caracteres
        verso = verso.slice(0, 200);

        // Informar al usuario sobre el recorte
        console.log('El verso fue recortado.');
    }

    // Retornar el verso generado
    return verso;
}

// Exportar la función para utilizarla en index.js
module.exports = {
    escribirVerso
};