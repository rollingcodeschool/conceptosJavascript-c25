// quiero que el usuario cargue canciones en una lista y luego quiero mostrar esa lista por pantalla

//titulo
//artista
//anio

const titulo = prompt('Ingresa el nombre de la canción')
const artista = prompt('Ingresa el nombre del artista')
const anio = prompt('Ingresa el año de la canción')

//creo el objeto
const cancion ={
    //props: clave: valor
    titulo: titulo,
    artista,
    anio
}

const canciones = []
canciones.push(cancion)

console.log(cancion)
console.log(canciones)