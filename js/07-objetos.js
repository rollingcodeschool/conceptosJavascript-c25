//usuario
//propiedades: nombre, mail, fecha nacimiento, provincia, contraseña, dni, direccion, contraseñaConfirmada: true
//metodos: login, logout, cambiarContraseña, cambiarDirección
const mostrarObjeto = ()=>{
datosObjeto += '<h3>Recorremos todo el objeto</h3>'
for(let clave in cancion){
    datosObjeto += `<p>${clave}: ${cancion[clave]}</p>`
}

pantalla.innerHTML += datosObjeto

}
//notación literal
const cancion = {
    //propiedades: clave: valor
    nombre: 'Waka waka - Shakira Mundial 2010',
    duracion: '03:23',
    artista: 'Shakira', 
    cantidadReproducciones: 2000,
    album: 'Sale el Sol',
    anioPublicacion: 2010
    //metodos
}

console.log(cancion)
const pantalla = document.getElementById('pantalla')

pantalla.innerHTML = cancion

let datosObjeto = `<h3>Datos de la canción</h3>
    <p>Nombre de canción: ${cancion.nombre} </p>
`
datosObjeto += `<p>Duración: ${ cancion['duracion'] } </p>`

pantalla.innerHTML += datosObjeto

// recorrer todo el objeto
mostrarObjeto()

console.log(cancion.hasOwnProperty('nombre'))
console.log(cancion.hasOwnProperty('publicado'))

//agregar propiedades o metodos al objeto existente
cancion.publicado = true
mostrarObjeto()

//modificar el valor de una propiedad
cancion.publicado = false 
mostrarObjeto()