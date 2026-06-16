// Cree un programa al estilo de un cajero automatico con las siguientes opciones:
// 1- consultar el saldo , 2- ingresar dinero, 3- extraer dinero

const opcion = prompt(
  "Ingresa una opción:  1- consultar el saldo , 2- ingresar dinero, 3- extraer dinero",
);

// if (opcion === "1") {
//   console.log("Aqui debo mostrar el saldo");
// } else if (opcion === "2") {
//   console.log("Aqui debes ingresar el saldo");
// } else if (opcion === "3") {
//   console.log("Aqui debes extraer el saldo");
// } else {
//   console.log("Ingresaste una opcion invalida");
// }
let saldo = 10000;
switch (opcion) {
  case 'saldo':
  case "1":
    // console.log('Saldo disponible: $'+ saldo + ' actualmente');
    // console.log("Saldo disponible: $"+ saldo + ' actualmente');
    console.log(`Saldo disponible: $${saldo}`);
    break;
  case "2":
    const deposito = parseFloat(
      prompt("Agrega el dinero que quieres ingresar a tu cuenta"),
    );
    //incrementar el saldo
    saldo += deposito; //saldo = saldo + deposito
    console.log(`Saldo actual: $${saldo}`);
    break;
  case "3":
    const montoExtraer = parseFloat(
      prompt("Ingresa el monto que quieres extraer"),
    );
    if (montoExtraer <= saldo) {
      saldo -= montoExtraer; // saldo = saldo - montoExtraer
      console.log(`Retiraste $${montoExtraer}, tu Saldo actual es: $${saldo}`);
    } else {
      console.log("Fondos insuficientes");
    }
    break;
  default:
    console.log("Ingresaste una opcion invalida");
}
