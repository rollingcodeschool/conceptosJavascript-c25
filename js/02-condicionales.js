//Pedir la edad y decir si es mayor de edad: Crear un algoritmo que pida la edad del usuario y determine si es mayor de edad (18 años o más).

const edad = parseInt(prompt("Ingresa tu edad: "));
console.log(edad);
// > = sin el espacio
console.log(isNaN(edad)); // isNaN = true cuando pongo texto, es false cuando le pasamos un numero
// quiero preguntar si la edad es un valor correcto
// AND && , OR || , NOT !
//!false = true
//!true = false

// if (isNaN(edad) === false) {

if (!isNaN(edad)) {
  if (edad >= 18) {
    //aqui van todas las lineas de codigo que necesito si se cumple la condicion
    console.log("Sos mayor de edad");
    alert("Sos mayor de edad");
  } else {
    //aqui van todas las lineas de codigo que necesito si no se cumple la condicion
    alert("Sos menor de edad");
  }
} else {
  alert("Ingresaste un valor no numerico");
}

// Operadores para preguntar una igualdad == y ===
// if('10'=== 10){
//     alert('Es verdadero')
// }else{
//     alert('Es false')
// }
