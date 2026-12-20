# 4. Diseño y tecnología

[Volver al proyecto](../README.md)

## Cómo se moverá la gente por la web

El plan propone accesos claros a **Explorar**, **Agenda** y **Mi ruta**. Desde una ficha se podrá ver el municipio, abrir lugares relacionados y añadir una parada al plan. Las fichas públicas tendrán direcciones estables; las cuentas, los planes privados y la administración requerirán acceso.

En móvil, la búsqueda, los filtros y el mapa deben seguir siendo cómodos. El mapa tendrá una lista equivalente. Los formularios mostrarán etiquetas y errores comprensibles, y las acciones se revisarán con teclado, zoom y lector de pantalla. Estos son objetivos de diseño que **habrá que probar**, no un cumplimiento de accesibilidad ya demostrado.

## Opciones técnicas del plan

| Parte | Propuesta que falta probar o confirmar |
| --- | --- |
| Servidor y datos | PHP y una base de datos SQL para fichas, cuentas, roles y planes. |
| Mapa | Leaflet y cartografía compatible, tras comprobar condiciones de uso y límites. |
| Servicios externos | Meteorología y cálculo de rutas a pie, con alternativas si fallan. |
| Uso sin conexión | PWA y descarga acotada de planes o zonas permitidas. |
| Publicación | Servidor con HTTPS, copias de seguridad y un modo de recuperar la aplicación. |

No hay un proveedor contratado ni una arquitectura final confirmada aquí. La elección dependerá de pruebas pequeñas, costes reales y permisos de las fuentes.
