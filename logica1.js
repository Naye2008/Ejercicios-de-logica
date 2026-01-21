
/* el usuario ingresa los tres numeros */
let num1 = prompt("Ingresa el primer número:");
let num2 = prompt("Ingresa el segundo número:");
let num3 = prompt("Ingresa el tercer número:");

/* Revisar que si sean numeros */
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.log("Error: debes ingresar solo números");
} else if(num1 === num2 && num2 === num3){/* Revisar si los numeros son no son iguales */
    console.log("Los numeros son iguales");//imprime si que los numeros son iguales en caso de que lo sean
}else{
    //Si los numero no sol iguales empieza con el ordenamiento
let numeros = [num1, num2, num3];// se agregan a un arreglo para poderlos trabajar en un for y que sea mas facil

for (let j = 0; j<numeros.length; j++){// se inicia el primer for para que itere varias veces
    for(let i =0; i<numeros.length -1; i++){// este segundo for es para realizar las comparaciones por lo que se pone numeros.length - 1 ya que en la comparacion del siguiente if me marcaria erro.
        //es decor mi arreglo empieza desde 0, 1, 2, termina en 2 pero si terminara en 2 y mi if me dice que i+1 seria 2+1 = 3 por lo que nunca lo encontraria
    if(numeros[i] > numeros [i+1]){
        // si es 
        let tem;// se declara una variable para poder guarda temporalmente un dato
        tem =numeros[i];//se guarda el dato que desea cambiarse de lugar
        //cambia de lugar el dato
        numeros[i]=numeros[i+1]; 
        numeros[i+1] = tem;
    }

    }
}
/* Imprime los numeros en consola */
console.log("Mayor a menor:", numeros[2], numeros[1], numeros[0])
console.log("Menor a mayor:", numeros[0], numeros[1], numeros[2]);
}
