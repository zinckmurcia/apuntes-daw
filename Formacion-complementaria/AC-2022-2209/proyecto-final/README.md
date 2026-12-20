# Proyecto final · Gestión de taller

Aplicación de escritorio hecha en Python y Tkinter. El menú principal da paso a las pantallas de clientes, vehículos, almacén, órdenes de trabajo y facturación. Los datos se guardaban en SQLite y el programa incluía imágenes para la interfaz.

Este repositorio conserva el código como trabajo académico. **No se han publicado las bases de datos originales**: contenían registros de prueba con campos de contacto, identificación y matrículas. Tampoco se han subido las fotografías de vehículos ni de artículos. Por eso esta copia sirve para revisar el código y la estructura del proyecto, pero no está verificada como aplicación lista para ejecutar desde cero.

Las dependencias que aparecen en el código incluyen Tkinter, Pillow, pandas, matplotlib, reportlab y fpdf. El código usa rutas relativas y se desarrolló principalmente para Windows. `creacion bases de datos.py` crea parte de las tablas; `ordenes.py` crea las tablas de órdenes cuando se inicia. Antes de probar el programa conviene revisar esas rutas y el esquema de datos.
