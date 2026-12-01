# Versos IA

## Descripción

Versos IA es una aplicación de consola desarrollada con Node.js que permite crear mundos imaginarios, generar versos literarios utilizando inteligencia artificial y convertirlos en archivos de audio WAV.

## Tecnologías utilizadas

- JavaScript.
- Node.js.
- npm.
- object-hash.
- API de Groq.
- Git y GitHub.

## Requisitos

- Node.js 20.12 o superior.
- npm.
- Conexión a internet.
- Credenciales autorizadas para las APIs de texto y voz.

## Instalación

```bash
git clone https://github.com/Anita023/mundos-ia-refuerzo-.git
cd mundos-ia-refuerzo-
npm install
```

## Configuración

Crear un archivo `.env` tomando como referencia `.env.example` y configurar las variables correspondientes a las APIs de texto y voz.

Las claves son privadas y no deben subirse al repositorio.

## Ejecución

El programa recibe exactamente cinco argumentos:

1. Situación.
2. Mundo imaginario.
3. Primer sentimiento.
4. Segundo sentimiento.
5. Tercer sentimiento.

Ejemplo:

```bash
npm start -- "El sol pierde su luz" "Un reino de montañas doradas" miedo nostalgia esperanza
```

## Funcionamiento

El programa valida los argumentos y genera un identificador de ocho caracteres utilizando object-hash.

Posteriormente realiza tres pasos:

1. Guarda la información del mundo en un archivo JSON.
2. Lee el JSON y genera un verso literario mediante la API de texto.
3. Lee el verso y genera un archivo de audio WAV mediante la API de voz.

## Estructura del proyecto

```text
versos-ia/
├── src/
│   ├── index.js
│   ├── mundo.js
│   ├── verso.js
│   └── voz.js
├── data/
├── versos/
├── audios/
├── evidencias/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── PROMPT.md
└── README.md
```

Las carpetas data, versos y audios se generan durante la ejecución del programa.

## Manejo de errores

El programa controla argumentos incompletos, campos vacíos, sentimientos repetidos, errores de autenticación, modelos inexistentes, problemas de cuota, errores de conexión y tiempos de espera agotados.

## Ahorro de cuota

Si el verso o el audio ya existen, el programa reutiliza los archivos correspondientes sin realizar nuevamente las solicitudes a las APIs.

## Seguridad

Se utiliza `.gitignore` para evitar subir las credenciales privadas, las dependencias y los archivos generados al repositorio.

## Evidencias

La carpeta evidencias contiene capturas de las pruebas de funcionamiento, validaciones, errores y reutilización de archivos.

## Reflexión

Durante el desarrollo del proyecto aprendí a trabajar con argumentos de consola, archivos JSON, funciones asíncronas, APIs y archivos binarios.

Uno de los principales problemas fue la generación del audio, debido a errores de autenticación y a la habilitación del modelo de voz. Después de identificar sus causas, fue posible generar correctamente los archivos WAV.

También comprendí la importancia de proteger las claves privadas y reutilizar los archivos para evitar consumir innecesariamente la cuota de las APIs.

## Autora

Ana María Deossa Serna.