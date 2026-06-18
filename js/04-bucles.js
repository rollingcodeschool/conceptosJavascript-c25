// for, while, do-while

/*
while

while(condicion logica)
{
todas las lineas de codigo que quiero repetir varias veces
agregar una linea que tienda a que la condicion logica no se cumpla
}

*/

// let bateria = -10

// while( bateria > 0){
//     console.log('el telefono sigue encendido ... '+ bateria)
//     bateria -= 5 //bateria = bateria - 5
// }

// do-while

/*

do{
    todas las lineas que queremos repetir varias veces
    alguna linea que haga que la condicion logica no se cumpla
}while(condicion-logica)

*/
// let saldo = 10000;

// do {
//   const opcion = prompt(
//     "Ingresa una opción:  1- consultar el saldo , 2- ingresar dinero, 3- extraer dinero",
//   );

//   switch (opcion) {
//     case "saldo":
//     case "1":
//       console.log(`Saldo disponible: $${saldo}`);
//       break;
//     case "2":
//       const deposito = parseFloat(
//         prompt("Agrega el dinero que quieres ingresar a tu cuenta"),
//       );
//       //incrementar el saldo
//       saldo += deposito; //saldo = saldo + deposito
//       console.log(`Saldo actual: $${saldo}`);
//       break;
//     case "3":
//       const montoExtraer = parseFloat(
//         prompt("Ingresa el monto que quieres extraer"),
//       );
//       if (montoExtraer <= saldo) {
//         saldo -= montoExtraer; // saldo = saldo - montoExtraer
//         console.log(
//           `Retiraste $${montoExtraer}, tu Saldo actual es: $${saldo}`,
//         );
//       } else {
//         console.log("Fondos insuficientes");
//       }
//       break;
//     default:
//       console.log("Ingresaste una opcion invalida");
//   }
// } while (confirm("¿Quieres realizar otra operación?"));

//bucle for

/*
for(let variableInicial = 0 ; condicion logica ; incrementar o decrementar la variable de la condicion ){
    todas las lineas de codigo que quiero repetir varias veces
}
*/

const cadena = prompt("Ingrese una frase");
const cadenaMinuscula = cadena.toLowerCase();
//Operador++
//caracter = caracter +1

// operador--
//caracter = caracter -1

const div = document.getElementById('pantalla')

for (let caracter = 0; caracter < cadena.length; caracter++) {
  if (
    cadenaMinuscula.charAt(caracter) === "a" ||
    cadenaMinuscula.charAt(caracter) === "e" ||
    cadenaMinuscula.charAt(caracter) === "i" ||
    cadenaMinuscula.charAt(caracter) === "o" ||
    cadenaMinuscula.charAt(caracter) === "u"
  ) {
    // document.writeln(cadenaMinuscula.charAt(caracter));
    // div.textContent = div.textContent + cadenaMinuscula.charAt(caracter)
    div.textContent += cadenaMinuscula.charAt(caracter)
  }
}
