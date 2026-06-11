//Crear un simulador simple de login. El algoritmo debe pedir un usuario y una contraseña. 
//Si el usuario es "admin" y la contraseña es "1234", debe mostrar "Acceso concedido". 
//De lo contrario, debe mostrar "Usuario o contraseña incorrectos"
console.log('Hola MUNdo'.toLowerCase())
console.log('Hola MUNdo'.toUpperCase())
console.log('Hola MUNdo'.length)
console.log('Hola MUNdo'.substring(0,3))
console.log('Hola MUNdo'.chartAt(0))
const usuario = prompt('Ingresa tu nombre de usuario: ').toLowerCase()
const password = prompt('Ingresa tu contraseña: ')

if( usuario === 'admin' && password === '1234'){
    alert('¡Acceso concedido! Bienvenido al sistema.')
}else{
    alert('Usuario o contraseña incorrectos.')
}