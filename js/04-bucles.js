// for, while, do-while

/*
while

while(condicion logica)
{
todas las lineas de codigo que quiero repetir varias veces
agregar una linea que tienda a que la condicion logica no se cumpla
}

*/ 

let bateria = 100

while( bateria > 0){
    console.log('el telefono sigue encendido ... '+ bateria)
    bateria = bateria - 5
}