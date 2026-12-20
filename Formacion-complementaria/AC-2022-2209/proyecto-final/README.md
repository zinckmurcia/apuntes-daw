# Proyecto final · Gestión de taller

Aplicación de escritorio hecha en Python y Tkinter para una empresa ficticia llamada **Quirino Vallejera**. Incluye pantallas de clientes, vehículos, almacén, órdenes de trabajo y facturación. Es el proyecto final del curso AC-2022-2209.

## Qué hay aquí

- Código fuente de las once pantallas y módulos del proyecto.
- El logo y los iconos que usa la interfaz.
- `Taller.db` y `Clientes.db` como **bases de demostración**. Conservan la estructura y los registros de prueba, pero los correos, teléfonos, direcciones, documentos de identidad, matrículas, números de bastidor y enlaces se han sustituido por valores de ejemplo. Las rutas de las fotografías se han vaciado.

Las fotos de coches y recambios del ZIP original no se han subido porque no consta una licencia de uso para publicarlas. Las carpetas `vehiculos/` y `articulos/` se incluyen vacías para que el programa pueda guardar imágenes propias al probarlo. Los artículos y vehículos ya presentes en las bases de demostración no mostrarán foto.

## Para revisarlo o probarlo

Desde la carpeta del proyecto, en Windows, instala las dependencias externas que usa el código (Pillow, pandas, matplotlib, reportlab y una implementación compatible de `fpdf`) y ejecuta `python Menuprincipal.py`. Tkinter y SQLite forman parte normalmente de Python. El código usa rutas relativas y `creationflags` de Windows, así que hay que ejecutarlo desde esta carpeta y no está adaptado a otros sistemas.

No he hecho una prueba completa de todas las ventanas ni de la generación de facturas. Se conserva como trabajo de formación, no como aplicación comercial lista para usar. `creacion bases de datos.py` se incluye para mostrar cómo se diseñaron las tablas; las dos bases de demostración ya contienen el esquema y algunos registros.
