console.log("Bienvenidos a mi aplicación");

// pedir nombre abriendo una ventana para que el usuario escriba
let nombre = prompt("¿Cuál es tu nombre?");

// pedir la edad convertida a numero
let edad = parseInt(prompt("¿Qué edad tienes?"));

// Mensaje personalizado con concatenación de nombre y edad
console.log("Hola " + nombre + ", tienes " + edad + " años. Bienvenido/a")

// mostrar mensaje de bienvenida al usuario en pantalla
alert("¡Bienvenido/a " + nombre + "!");

// condicional
if (edad < 18) {
    console.log("Eres menor de edad");
} else {
    console.log("Eres mayor de edad");
};

// Funciones
function sumar(a, b) {
    return a + b;
}
function restar(a, b) {
    return a - b;
}
function multiplicar(a, b) {
    return a * b;
}
function dividir(a, b) {
    if (b == 0) {
        return "No se puede dividir por 0";
    }
    return a / b;
}

// funcion para filtrar resultados mayores a un numero
function filtrarResultados(arr, limite) {
    return arr.filter(num => num > limite);
}

// arreglo historial
let historial = [];
let resultado;

let continuar = true;
// mostrar mensaje al usuario en pantalla
alert("Ahora realizaremos operaciones matemáticas");

while (continuar) {
    // pedir numeros
    let num1 = parseFloat(prompt("Ingresa el PRIMER número para la operación"));
    let num2 = parseFloat(prompt("Ingresa el SEGUNDO número para la operación"));

    //evitar errores si el usuario escribe letras
    if (isNaN(num1) || isNaN(num2)) {
        console.log("Debes ingresar numeros válidos");
        continue;
    }

    // preguntar operación
    let opcion = prompt(
        "¿Qué operación quieres hacer?\n" +
        "1 = Sumar\n" +
        "2 = Restar\n" +
        "3 = Multiplicar\n" +
        "4 = Dividir"
    );

    // calcular
    switch (opcion) {
        case "1":
            resultado = sumar(num1, num2);
            break;
        case "2":
            resultado = restar(num1, num2);
            break;
        case "3":
            resultado = multiplicar(num1, num2);
            break;
        case "4":
            resultado = dividir(num1, num2);
            break;
        default:
            console.log("Opción Inválida");
            continue;
    }
    // mostrar resultado directo
    console.log("Resultado: " + resultado);

    // mostrar resultado en pantalla al usuario
    alert("Resultado: " + resultado);

    // guardar historial
    historial.push(resultado);

    // mostrar historial
    console.log("Historial:");
    historial.forEach((res, i) => {
        console.log(`Posición ${i}: ${res}`);
    });

    // filtrar resultados mayores a 10
    let mayores = filtrarResultados(historial, 10);
    console.log("Resultados mayores a 10:", mayores);

    // objeto con método
    let operacion = {
        numero1: num1,
        numero2: num2,
        tipo: opcion,
        resultado: resultado,
        mostrar: function () {
            return `Operación con ${this.numero1} y ${this.numero2} = ${this.resultado}`;
        }

    };

    //mostrar resultado
    console.log(operacion.mostrar());
    continuar = confirm("¿Quieres hacer alguna otra operación?");


}
