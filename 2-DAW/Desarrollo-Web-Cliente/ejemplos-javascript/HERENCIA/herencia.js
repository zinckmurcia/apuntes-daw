//---------------------------------
// Herencia en JavaScript
//
//          Vehículo
//              |
//       ----------------
//       |              |
//     Coche           Moto
//---------------------------------

// ==================================================
// ECMAScript 6
// ==================================================

// Clase padre
class Vehiculo1 {
  constructor(marca_, modelo_, velocidad_) {
    this.marca = marca_;
    this.modelo = modelo_;
    this.velocidad = velocidad_;
  }

  acelerar() {
    this.velocidad += 10;
  }

  dameMarca() {
    return this.marca;
  }
}

// Clase hija Coche
class Coche1 extends Vehiculo1 {
  constructor(marca_, modelo_, velocidad_, numPuertas_) {
    super(marca_, modelo_, velocidad_);
    this.numPuertas = numPuertas_;
  }

  damePuertas() {
    return this.numPuertas;
  }
}

// Clase hija Moto
class Moto1 extends Vehiculo1 {
  constructor(marca_, modelo_, velocidad_, cilindrada_) {
    super(marca_, modelo_, velocidad_);
    this.cilindrada = cilindrada_;
  }

  dameCilindrada() {
    return this.cilindrada;
  }
}

// Creamos los objetos
const miCoche1 = new Coche1("Toyota", "Corolla", 120, 4);

const miMoto1 = new Moto1("Honda", "CBR", 180, 600);

// Mostramos los objetos
console.log("ECMAScript 6:");

console.log(miCoche1);
console.log(miMoto1);

// Aumentamos la velocidad
miCoche1.acelerar();
miMoto1.acelerar();

console.log(miCoche1.velocidad);
console.log(miMoto1.velocidad);

// Métodos heredados
console.log(miCoche1.dameMarca());
console.log(miMoto1.dameMarca());

// Métodos propios
console.log(miCoche1.damePuertas());
console.log(miMoto1.dameCilindrada());

// ==================================================
// ECMAScript 5
// ==================================================

// Función constructora padre
function Vehiculo(marca_, modelo_, velocidad_) {
  this.marca = marca_;
  this.modelo = modelo_;
  this.velocidad = velocidad_;
}

// Métodos de Vehiculo
Vehiculo.prototype.acelerar = function () {
  this.velocidad += 10;
};

Vehiculo.prototype.dameMarca = function () {
  return this.marca;
};

// Función constructora hija Coche
function Coche(marca_, modelo_, velocidad_, numPuertas_) {
  Vehiculo.call(this, marca_, modelo_, velocidad_);

  this.numPuertas = numPuertas_;
}

// Herencia de Coche
Coche.prototype = Object.create(Vehiculo.prototype);

Coche.prototype.constructor = Coche;

// Método propio de Coche
Coche.prototype.damePuertas = function () {
  return this.numPuertas;
};

// Función constructora hija Moto
function Moto(marca_, modelo_, velocidad_, cilindrada_) {
  Vehiculo.call(this, marca_, modelo_, velocidad_);

  this.cilindrada = cilindrada_;
}

// Herencia de Moto
Moto.prototype = Object.create(Vehiculo.prototype);

Moto.prototype.constructor = Moto;

// Método propio de Moto
Moto.prototype.dameCilindrada = function () {
  return this.cilindrada;
};

// Creamos los objetos
const miCoche = new Coche("Toyota", "Corolla", 120, 4);

const miMoto = new Moto("Honda", "CBR", 180, 600);

// Mostramos los objetos
console.log("ECMAScript 5:");

console.log(miCoche);
console.log(miMoto);

// Aumentamos la velocidad
miCoche.acelerar();
miMoto.acelerar();

console.log(miCoche.velocidad);
console.log(miMoto.velocidad);

// Métodos heredados
console.log(miCoche.dameMarca());
console.log(miMoto.dameMarca());

// Métodos propios
console.log(miCoche.damePuertas());
console.log(miMoto.dameCilindrada());
