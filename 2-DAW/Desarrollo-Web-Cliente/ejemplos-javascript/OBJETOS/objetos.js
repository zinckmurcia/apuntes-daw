// OBJETO----------------------

// NOtación literal

const coche = {
  marca: "Seat",
  modelo: "Ibiza",
  matricula: "0000AAA",
  color: "Rojo",
  puertas: 5,
  damePuertas() {
    return this.puertas;
  },
};
console.log(coche.damePuertas());

coche.combustible = "Gasolina";

console.log(coche);

//Notacion New Objeto creado --> objet SE DESACONSEJA SU USO

//ECMAScript 5

function Coche(marca_, modelo_, matricula_, color_, puertas_) {
  this.marca = marca_;
  this.modelo = modelo_;
  this.matricula = matricula_;
  this.color = color_;
  this.puertas = puertas_;
}
Coche.damePuertas = function () {
  return this.puertas;
};

const Coche2 = new Coche("Renault", "Capture", "1111BBB", "amarillo", "5");

console.log(Coche2);

//ECMAScript 6 pl --> Persona --> Object

class Persona {
  constructor(nombre_, apellido_, edad_) {
    this.nombre = nombre_;
    this.apellido = apellido_;
    this.edad = edad_;
  }

  dameEdad() {
    return this.edad;
  }
}

const p1 = new Persona("Persona", "Ejemplo", 25);

console.log(p1);
