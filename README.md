DESCRIPCIÓN DEL PROYECTO

Este proyecto consiste en una aplicación desarrollada en JavaScript que se ejecuta en la consola del navegador. Esta aplicación permite al usuario realizar operaciones matemáticas básicas mientras se aplican conceptos fundamentales del lenguaje como: variables, funciones, condicionales, ciclos, arreglos y objetos.

OBJETIVO

El objetivo principal de esta aplicación es que sea interactiva y permita al usuario:

1)Realizar operaciones matemáticas básicas.
2)Utilizar estructuras de control (if, switch, while).
3)Aplicar funciones para organizar el código.
4)Manipular arreglos y objetos.
5)Validar datos ingresados por el usuario.


FUNCIONALIDADES

Dentro de la interacción con el usuario se permite:

1)Solicitar el nombre y edad del usuario mediante prompt().
2)Muestra mensajes personalizados en consola y en pantalla (alert()).
3)Indica si el usuario es mayor o menor de edad.


OPERACIONES MATEMÁTICAS

El usuario puede elegir entre:

1)Suma
2)Resta
3)Multiplicación
4)División (con validación de división por 0)


Estas operaciones están separadas en las siguientes funciones: 

- sumar(a, b)
- restar(a, b)
- multiplicar(a, b)
- dividir(a, b)

CICLO DE EJECUCIÓN

- Se utiliza un ciclo while para permitir múltiples operaciones.
- El usuario decide si desea continuar mediante confirm().

MANEJO DE DATOS CON ARREGLOS

- Se utiliza un arreglo llamado historial para guardar resultados.
- Se recorren los datos con forEach() para mostrarlos en la consola.
- Se filtran resultados mayores a 10 usando filter().


USO DE OBJETOS

Se crea un objeto por cada operación con:

- Número 1
- Número 2
- Tipo de operación
- Resultado

Incluye el método mostrar () , que devuelve un mensaje descriptivo de la operación realizada.


VALIDACIONES

- Se valida que los datos ingresados sean números (isNaN).
- Se controla la división por cero.
- Se verifica que la opción ingresada sea válida.


TECNOLOGÍAS UTILIZADAS
- JavaScript
- Consola del Navegador
- Visual Studio Code (para su creación)

CÓMO EJECUTAR EL PROYECTO

1)Abrir el archivo index.html en el navegador.
2)Abrir la consola (F12).
3)Seguir las instrucciones que aparecerán en pantalla.


ANÁLISIS DEL PROYECTO

Este proyecto permitió aplicar de manera práctica los conceptos fundamentales de JavaScript, integrando estructuras como condicionales, ciclos, funciones, arreglos y objetos dentro de una misma aplicación.

Uno de los principales desafíos fue manejar correctamente la interacción con el usuario mediante prompt(), alert() y confirm(), además de validar los datos ingresados para evitar errores en la ejecución.

Se logró desarrollar una aplicación funcional para modularizar el código y el uso de un arreglo para almacenar el historial de resultados. 

Como mejora futura, se podría implementar una interfaz gráfica más amigable para el usuario, en lugar de utilizar solo la consola del navegador.

CONCLUSIÓN

Este proyecto me permitió reforzar mis habilidades en JavaScript, aplicando conceptos fundamentales de manera práctica y creando una aplicación interactiva funcional en la consola del navegador.