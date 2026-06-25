const mostrarCanciones = () => {
  let lista = `<h2 class='mt-4'>Array de canciones: elementos ${canciones.length}</h2>`;
  lista += '<ul class="list-group">';
  for (let i = 0; i < canciones.length; i++) {
    lista += `<li class="list-group-item">${canciones[i]}</li>`;
  }
  lista += "</ul>";

  console.log(lista);
  pantalla.innerHTML += lista;
};

// declarar un array vacio
const colores = [];

//declarar un array con datos

const canciones = [
  "Un'estate italiana - Gianna Nannini & Edoardo Bennato (Italia 1990)",
  1998,
  true,
  "La Copa de la Vida - Ricky Martin (Francia 1998)",
  "Waka Waka (This Time for Africa) - Shakira (Sudáfrica 2010)",
];

console.log(typeof canciones);
console.log(colores);
console.log(canciones);

const pantalla = document.getElementById("pantalla");

pantalla.textContent = "prueba de texto";
pantalla.innerHTML += "<h1>Practica de Arrays</h1>"; // pantalla.innerHTML = pantalla.innerHTML + '<p>prueba de texto</p>'

pantalla.innerHTML += `<p>Cantidad de elementos del array de canciones: ${canciones.length}</p>`;
pantalla.innerHTML += `<p>Cantidad de elementos del array de colores: ${colores.length}</p>`;

pantalla.innerHTML += `<p>${canciones}</p>`;

//mostrar un array con formato de lista
mostrarCanciones();

//agregar elementos en el array
canciones.unshift(
  "La La La - Shakira ft. Carlinhos Brown (Brasil 2014)",
  "We Are One (Ole Ola) - Pitbull ft. Jennifer Lopez (Brasil 2014)",
);
mostrarCanciones();

canciones.push("Live It Up - Nicky Jam ft. Will Smith (Rusia 2018)");
mostrarCanciones();

canciones.splice(3, 0, "Dai Dai - Shakira & Burna Boy (2026)");
mostrarCanciones();

//eliminar elementos del array
canciones.shift()
mostrarCanciones();

canciones.pop()
mostrarCanciones();

canciones.splice(4,1)  //este borra 1elemento desde la posicion 4
// canciones.splice(3,2) //este borra 2 los elementos desde la posicion 3
// canciones.splice(3) //este borra todos los elementos desde la posicion 3
mostrarCanciones();

//modificar un elemento del array
canciones[3] = "DNA (More Than a Game) - Andrea Bocelli & David Guetta (2026)"
mostrarCanciones();

//otros metodos para trabajar con arrays
canciones.push("Goals - LISA, Anitta & Rema (2026)",
  "Echo - Daddy Yankee & Shenseea (2026)",
  "Lighter - Jelly Roll & Carín León (2026)",
  "Champions - IShowSpeed (2026)")
  mostrarCanciones()

  //find() buscar un elemento en el array
  const wakaWaka = canciones.find((cancion)=> cancion === 'Waka Waka (This Time for Africa) - Shakira (Sudáfrica 2010)' )
  const cancionNoExiste = canciones.find((cancion)=> cancion === '2018' )

  console.log(wakaWaka)
  console.log(cancionNoExiste)
  console.log('Waka Waka (This Time for Africa) - Shakira (Sudáfrica 2010)'.includes('Waka') )
  console.log('Waka Waka (This Time for Africa) - Shakira (Sudáfrica 2010)'.includes('waka') )

  const cancionBuscada =  canciones.find((cancion)=> cancion.toLowerCase().includes('waka') )
  console.log(cancionBuscada)

  const canciones2026 = canciones.filter((item)=> item.includes('2026'))

  console.log(canciones2026)