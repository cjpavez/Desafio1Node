const { registrar, leer } = require("./operaciones");

const [operacion, ...argumentos] = process.argv.slice(2);

if (operacion === "registrar") {
	const [nombre, edad, tipo, color, enfermedad] = argumentos;

	if (nombre && edad && tipo && color && enfermedad) {
		registrar(nombre, edad, tipo, color, enfermedad);
	} else {
		console.log(
			"Faltan argumentos. Uso: node index.js registrar <nombre> <edad> <tipo> <color> <enfermedad>"
		);
	}
} else if (operacion === "leer") {
	leer();
} else {
	console.log("Operación no válida. Usa: registrar o leer");
}
