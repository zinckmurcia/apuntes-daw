-- Ejercicio propio de DCL con PostgreSQL. Versión pública sin claves de ejemplo.
-- Los roles se crean sin contraseña: configura credenciales seguras en tu propio entorno antes de permitir conexiones.
-- Ejecutar solo en una base de datos de prácticas.

-- creación de la base de datos

CREATE DATABASE cinestream_db;

SELECT datname FROM pg_database;



-- 1. crear esquemas
select current_database(), current_user;
create schema if not exists catalogo;
create schema if not exists alquileres;
create schema if not exists reportes;


-- 2. creación de usuarios
select current_user;
create role  gestor_catalogo login createrole;
create role editor_peliculas login;
create role consultor_catalogo login valid until '2026-12-31';
create role supervisor_alquileres login connection limit 3;
create role operador_alquileres login;
create role analista_datos login;
create role cliente_web nologin;

-- comprobación de que están bien creados los roles
SELECT rolname, rolcanlogin, rolcreaterole, rolvaliduntil, rolconnlimit
FROM pg_roles
WHERE rolname IN ('gestor_catalogo','editor_peliculas','consultor_catalogo',
  'supervisor_alquileres','operador_alquileres','analista_datos','cliente_web')ORDER BY rolname;

-- 3. creación de los roles de grupo
create role equipo_catalogo nologin;
create role equipo_alquileres nologin;

-- 4. creación de las tablas

create table if not exists catalogo.peliculas (
id int generated always as identity primary key,
titulo varchar (250) not null,
director varchar (250),
anio int not null,
genero varchar (50),
duracion int,
precio_alquiler numeric(5,2) not null,
constraint chk_peliculas_anio check 
(anio between 1888 and extract(year from current_date))
);

create table if not exists catalogo.actores (
id int generated always as identity primary key,
nombre varchar(100),
apellidos varchar(150),
nacionalidad varchar(50));

create table if not exists alquileres.alquileres (
id int generated always as identity primary key,
cliente_email varchar(100),
pelicula_id int not null,
fecha_alquiler date not null,
fecha_devolucion date,
operador_id int,
constraint fk_alquiler_pelicula foreign key (pelicula_id)
	references catalogo.peliculas(id));

create table if not exists reportes.estadisticas_mensuales (
id int generated always as identity primary key,
mes int not null,
anio int not null,
total_alquileres int not null,
ingresos_totales numeric(10,2) not null,
constraint chk_mes check (mes between 1 and 12),
constraint uq_mes_anio unique (mes, anio));

select table_schema, table_name from information_schema."tables" 
where table_schema in ('catalogo','alquileres','reportes')
order by table_schema, table_name;


--5. asignación de propietarios

alter schema catalogo owner to gestor_catalogo;
alter schema alquileres owner to supervisor_alquileres;

ALTER TABLE catalogo.peliculas OWNER TO gestor_catalogo;
ALTER TABLE catalogo.actores  OWNER TO gestor_catalogo;
ALTER SCHEMA alquileres OWNER TO supervisor_alquileres;
ALTER TABLE alquileres.alquileres OWNER TO supervisor_alquileres;

GRANT USAGE ON SCHEMA catalogo TO editor_peliculas, consultor_catalogo, operador_alquileres, analista_datos, cliente_web;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA catalogo TO gestor_catalogo WITH GRANT OPTION;
GRANT SELECT, INSERT, UPDATE ON catalogo.peliculas TO editor_peliculas;
GRANT SELECT, INSERT, UPDATE ON catalogo.actores  TO editor_peliculas;
GRANT SELECT ON catalogo.peliculas TO consultor_catalogo;
GRANT SELECT ON catalogo.actores  TO consultor_catalogo;


GRANT equipo_catalogo TO editor_peliculas;

GRANT equipo_catalogo TO gestor_catalogo WITH ADMIN OPTION;


-- 6. PERMISOS ALQUILERES

GRANT USAGE ON SCHEMA alquileres TO supervisor_alquileres, operador_alquileres, analista_datos;

GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA alquileres TO supervisor_alquileres;

GRANT SELECT, INSERT, UPDATE ON alquileres.alquileres TO operador_alquileres;

GRANT SELECT ON catalogo.peliculas TO operador_alquileres;

GRANT equipo_alquileres TO operador_alquileres;

GRANT equipo_alquileres TO supervisor_alquileres WITH ADMIN OPTION;


-- 7. PERMISOS ANALISTA + CLIENTE_WEB (COLUMNAS)

GRANT USAGE ON SCHEMA catalogo, alquileres, reportes TO analista_datos;
GRANT SELECT ON ALL TABLES IN SCHEMA catalogo, alquileres, reportes TO analista_datos;

GRANT INSERT, UPDATE ON reportes.estadisticas_mensuales TO analista_datos;

GRANT USAGE ON SCHEMA catalogo TO cliente_web;
REVOKE ALL ON catalogo.peliculas FROM cliente_web;
GRANT SELECT (titulo, director, "anio", genero, duracion) ON catalogo.peliculas TO cliente_web;

-- 8) PERMISOS DE SECUENCIAS

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA catalogo TO editor_peliculas;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA alquileres TO operador_alquileres;

GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA reportes TO analista_datos;


-- 9) RESTRICCIONES Y REVOCACIONES

REVOKE CREATE ON SCHEMA public FROM PUBLIC;
GRANT  CREATE ON SCHEMA public TO postgres;

REVOKE CONNECT ON DATABASE cinestream_db FROM cliente_web;
