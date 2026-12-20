let lista1 = [];
let lista2 = [2, 4, 6, 11, 15, 15, 28, 24];
let lista3 = ["Victor", "Antonio", "Luis"];
let lista4 = ["apple", 25, true, null];
let lista5 = [
  [3, 5],
  [9, 7],
  [4, "Luis"],
];

//console.table(lista3);
//console.log(lista3);

//length
//console.log("Tamaño", lista3.length);

//push
//lista3.push("Victor");

//pop
//lista3.pop();
//console.table(lista3);

//shift y unshift
//lista3.shift();
//console.table(lista3);

//lista3.unshift("Victor");
//console.table(lista3);

//splice(x, y), toSpliced() --> x posición inicial, e y es el tamaño de recorte

//lista3.splice(1, 1);
//console.table(lista3);

//console.table(lista3.toSpliced(1, 2));

//console.table(lista5);
//let listaAplanada = lista5.flat();
//console.table(listaAplanada);

console.table(lista2);
//indexof, lastIndexOf
let posicion = lista2.indexOf(28);
console.log("Posición del elemento 28", posicion);

let posicion2 = lista2.lastIndexOf(15);
console.log("Posición del elemento 15", posicion2);

//includes

let presente = lista2.includes(15);
console.log("El elemento 15 está presente?", presente);

//Metodos de ordenación
//sort
console.log(lista3.sort());
console.log(lista3);

//reverse y toReverse: igual a sort pero en orden inverso
console.log(lista3.reverse());
console.log(lista3);

//ordenación numerica
console.log(
  lista2.sort(function (a, b) {
    return a - b;
  }),
);

//Metodos de iteración
//forEach y map

let nombres = ["victor", "antonio", "luis"];
nombres.forEach(ponerMayusculas);

function ponerMayusculas(value, index, array) {
  array[index] = value.toUpperCase();
}

console.table(nombres);
