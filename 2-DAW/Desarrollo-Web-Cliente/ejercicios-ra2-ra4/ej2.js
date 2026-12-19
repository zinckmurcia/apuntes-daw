// EJERCICIO 2

// CLASE LIBRO
class Libro {
  constructor(titulo, autor, anioPublicacion, disponible) {
    this.titulo = titulo;
    this.autor = autor;
    this.anioPublicacion = anioPublicacion;
    this.disponible = disponible;
  }

  prestar() {
    this.disponible = false;
  }
  devolver() {
    this.disponible = true;
  }
  datosLibro() {
    let estado;

    if (this.disponible) {
      estado = "DISPONIBLE";
    } else {
      estado = "NO DISPONIBLE";
    }
    return `${this.titulo}-${this.autor}-${this.anioPublicacion}: ${estado}`;
  }
}
// CLASE BIBLIOTECA
class Biblioteca {
  constructor(nombre) {
    this.nombre = nombre;
    this.libros = [];
  }
  agregar(libro) {
    this.libros.push(libro);
  }
  buscar(titulo) {
    for (const libro of this.libros) {
      if (libro.titulo === titulo) {
        return true;
      }
    }
    return false;
  }
  mostrarDisponibles() {
    let disponibles = [];
    for (const libro of this.libros) {
      if (libro.disponible) {
        disponibles.push(libro.datosLibro());
      }
    }
    return disponibles;
  }
  mostrarPublicacion(orden) {
    let librosOrdenados = [...this.libros];
    if (orden === "ascendente") {
      librosOrdenados.sort(function (a, b) {
        return a.anioPublicacion - b.anioPublicacion;
      });
    } else {
      librosOrdenados.sort(function (a, b) {
        return b.anioPublicacion - a.anioPublicacion;
      });
    }
    let resultado = [];
    for (const libro of librosOrdenados) {
      resultado.push(libro.datosLibro());
    }
    return resultado;
  }
}

// PROGRAMA PRINCIPAL
const biblioteca = new Biblioteca("Biblioteca Municipal");

const libro1 = new Libro(
  "El nombre del viento",
  "Patrick Rothfuss",
  2007,
  true,
);
const libro2 = new Libro("1984", "George Orwell", 1949, true);
const libro3 = new Libro("Dune", "Frank Herbert", 1965, true);

biblioteca.agregar(libro1);
biblioteca.agregar(libro2);
biblioteca.agregar(libro3);

console.log("COLECCIÓN COMPLETA:");
console.log(biblioteca.libros);

console.log("Estado inicial: ", libro1.datosLibro());

libro1.prestar();
console.log("Después de prestar: ", libro1.datosLibro());

libro1.devolver();
console.log("Libro devuelto: ", libro1.datosLibro());

libro2.prestar();
console.log("Libros disponibles: ", biblioteca.mostrarDisponibles());

console.log(
  "Libros ordenados por año de publicación de manera descendente: ",
  biblioteca.mostrarPublicacion("descendente"),
);

console.log("Búsqueda de Dune: ", biblioteca.buscar("Dune"));

console.log("Búsqueda de Don Quijote: ", biblioteca.buscar("Don Quijote"));
