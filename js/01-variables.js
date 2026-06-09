// Comentario de una sola linea

/* 
Comentario de
multiples 
lineas */

// crear una variable (let, const, var)

const numero1 = 5
let nombre = 'julian'
console.log('Variable nombre:' + nombre)
// modificar el nombre
nombre = 'Samuel'

//mostrar un mensaje en consola
console.log('Variable nombre:' + nombre)

// como trabajamos con las constantes
// numero1 = 6 Esto no se puede hacer con las constantes

// Tipos de datos: valores primitivos, valores por referencia
const numeroEntero = 10 
const numeroDecimal = 10.50
console.log(typeof(numeroEntero), 'numeroEntero =' + numeroEntero) 
console.log(typeof(numeroDecimal), 'numeroDecimal = ' + numeroDecimal) 

const saludo = 'Hola mundo'
console.log(typeof(saludo), saludo)

let encendido = true
console.log(typeof(encendido), encendido)

let notaFinal
console.log(typeof(notaFinal))

let carrito = null
console.log(typeof(carrito), carrito)
