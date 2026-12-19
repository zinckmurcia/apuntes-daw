const modulo = {
  id: 104,
  nombre: "Desarrollo Web en Entorno Cliente",
  unidades_trabajo: [
    {
      id: 12,
      codigo: "UT1",
      titulo: "Introducción a JavaScript",
      horas: 30,
      activa: true,
      recursos: ["apuntes", "ejercicios", "examen"],
    },
    {
      id: 15,
      codigo: "UT2",
      titulo: "Programación Asíncrona",
      horas: 45,
      activa: true,
      recursos: ["apuntes", "ejercicios"],
    },
    {
      id: 20,
      codigo: "UT3",
      titulo: "Frameworks JavaScript",
      horas: 60,
      activa: false,
      recursos: ["apuntes", "proyecto", "examen"],
    },
  ],
  curso_academico: "2025/2026",
  horas_totales_curso: 135,

  // EJERCICIO 1 Objeto y sus datos
  // Ejercicio 1.1 método dameHorasTotales()
  dameHorasTotales() {
    let totalHoras = 0;

    for (const unidad of this.unidades_trabajo) {
      totalHoras += unidad.horas;
    }
    return totalHoras;
  },
  //Ejercicio 1.2 método dameUnidadTrabajo()
  dameUnidadTrabajo(codigoUT) {
    for (const unidad of this.unidades_trabajo) {
      if (unidad.codigo === codigoUT) {
        return unidad;
      }
    }
    return null;
  },
};

console.log(modulo.dameHorasTotales());
console.log(modulo.dameUnidadTrabajo("UT2"));
