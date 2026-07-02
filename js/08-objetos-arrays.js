// quiero que el usuario cargue canciones en una lista y luego quiero mostrar esa lista por pantalla

//titulo
//artista
//anio

const canciones = [];

do {
  const titulo = prompt("Ingresa el nombre de la canción");
  const artista = prompt("Ingresa el nombre del artista");
  const anio = prompt("Ingresa el año de la canción");

  //creo el objeto
  const cancion = {
    //props: clave: valor
    titulo: titulo,
    artista,
    anio,
  };
  canciones.push(cancion);

  console.log(cancion);
  console.log(canciones);
} while (confirm("¿Quieres ingresar otra canción?"));

console.log(canciones);
//mostrar el array por pantalla

const pantalla = document.getElementById('pantalla')
let texto = ''

pantalla.innerHTML= '<h2>Lista de canciones</h2>'

texto = canciones.map((cancion)=> `<p>Canción:${cancion.titulo} - Artista:${cancion.artista} - Año de publicación:${cancion.anio}  </p>`)

console.log(texto)

const textoFinal = texto.join('')
console.log(textoFinal)
pantalla.innerHTML += textoFinal