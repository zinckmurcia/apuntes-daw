# RA4 · Parte del tiempo diario de Murcia (versión pública)

En esta práctica monté un flujo local de n8n que consulta el tiempo de Murcia cada mañana, redacta un parte breve y lo envía a un chat de Telegram. El documento original de entrega incluye capturas de configuración y del chat; aquí dejo el funcionamiento sin credenciales ni identificadores personales.

## Cómo funciona

1. **Schedule Trigger** inicia el flujo a las 08:00, con la zona horaria Europe/Madrid y la expresión `0 8 * * *`.
2. **HTTP Request** solicita a Open-Meteo los datos de Murcia. Recibe un JSON con temperatura, sensación térmica, humedad, viento, estado del cielo y máximas y mínimas del día. Para esta consulta pública no usé una clave de API.
3. **Edit Fields** reúne esos datos en un campo llamado `prompt_weather`. Las expresiones de n8n leen valores del JSON; por ejemplo, `{{ $json.current.temperature_2m }}`.
4. **Message a model** envía ese texto a Gemini para redactar el parte en español. La clave del servicio se guarda en las credenciales de n8n, fuera de este repositorio.
5. Otro **Edit Fields** recoge el texto generado desde `content.parts[0].text` y lo guarda como `resultado`.
6. El nodo de **Telegram** envía `resultado` al chat configurado. El token del bot y el identificador del chat se mantienen fuera del material público.

## Qué comprobé

Probé cada nodo por separado y después el flujo completo. En una ejecución de prueba del 27 de noviembre de 2026, Open-Meteo devolvió, entre otros datos, 17,8 °C de temperatura, 15,9 °C de sensación térmica y un 37 % de humedad. El prompt incorporó esos valores y Gemini produjo un párrafo; comprobé también que llegaba al chat.

El flujo se ejecuta en una instalación local de n8n con Docker. Para que el envío automático funcione a las 08:00, el equipo debe seguir encendido, con conexión a Internet, Docker y el contenedor en marcha.

## Lo que aprendí

Cada nodo recibe la salida del anterior. `HTTP Request` trae los datos, las expresiones `{{ ... }}` seleccionan los campos necesarios, la IA los transforma en un texto comprensible y Telegram se encarga de entregarlo. Conviene revisar que el texto final respeta las cifras de la API: un mensaje fluido también puede contener errores.

*Versión pública basada en mi trabajo RA4. He omitido las capturas del chat y de las credenciales.*
