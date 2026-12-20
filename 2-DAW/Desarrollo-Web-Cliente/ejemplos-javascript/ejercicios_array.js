//1-------------------------
/*
let tVector = [12, 21, 5, 34, 2, 19, 37];

//A
let tVectorOrdenado = tVector.toSorted(function (a, b) {
  return a - b;
});

console.log(tVectorOrdenado);
//B
let valorMinimo = tVector.reduce(dameElMenor, Infinity);
function dameElMenor(menor, value) {
  return value < menor ? value : menor;
}

console.log(valorMinimo);
//C
let minimo = Math.min(...tVector);
console.log(minimo);
*/

//2---------------------------------------
/*
let tVector2 = [12, 21, 5, 34, 2, 19, 37];
let valorBuscado = 5;

let posicion = tVector2.findIndex((value) => value === valorBuscado);

let posicion2 = tVector2.find((value, index) =>
  value === valorBuscado ? index : -1,
);

console.log(posicion);
console.log(posicion2);
*/

//3---------------------------------------
let tVector3 = [12, 21, 5, 34, 2, 19, 37];

let pares = tVector3.filter((value) => value % 2 === 0);
let impares = tVector3.filter((value) => value % 2 !== 0);

console.log(pares);
console.log(impares);

//5---------------------------------------


const EDADJUBILACION = 65

let persona = {
                nombre: "Persona",
                apellidos: "Ejemplo",
                edad: 25,
                
  jubilacion: function () {
                  return EDADJUBILACION - this.edad;
                }

}

console.log(persona.nombre + " " +
  persona.apellidos + " tiene " +
  persona.edad + " años y le queda " +
  persona.jubilacion() + " años para jubilarse");
