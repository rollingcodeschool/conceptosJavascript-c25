//Funcion tradicional sin parametros
function saludar(){
// aqui agrego todas las lineas de codigo que necesito
console.log('Hola mundo 🌎')
}
//funciones con parametros
// function calcularDescuento(precio, descuento){
//     const descuentoAplicado = (precio * descuento)/100
//     const precioFinal = precio - descuentoAplicado
//     console.log('precio final: $'+precioFinal)
//     return precioFinal
//     // console.log('este codigo no se ejecuta')
// }

//expresion de funcion
// const calcularDescuento = function (precio, descuento){ 
//     return precio - ((precio * descuento)/100)
//     // console.log('este codigo no se ejecuta')
// }
const calcularDescuento = (precio, descuento) => precio - ((precio * descuento)/100)

//funcion en forma de flecha



//invocar o llamar a la funcion
saludar()
const sumar = 10+3;
console.log('Resultado de la suma :'+ sumar)

saludar()

console.log('El resultado es $: '+ calcularDescuento(1000,10))
calcularDescuento(1000,25)
const precio = parseFloat(prompt('Ingresa el precio total del producto'))
const descuento = parseInt(prompt('Ingresa el descuento a aplicar'))

const precioConDescuento = calcularDescuento(precio, descuento)

console.log('Valor del precio con descuento fuera de la funcion $: '+precioConDescuento)

