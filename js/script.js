let numero = -7;
let result = "<h2>Tabla de multiplicar del " + numero + "</h2>";
for (let i = 1; i <= 10; i++) {
    let linea = numero + " x " + i + " = " + (numero * i);
    result += linea + "<br>";
}
document.getElementById("resultado").innerHTML = result;