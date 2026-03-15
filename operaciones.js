const fs = require("fs");
const path = require("path");

const rutaCitas = path.join(__dirname, "citas.json");

const obtenerCitas = () => {
	try {
		const contenido = fs.readFileSync(rutaCitas, "utf8");
		return JSON.parse(contenido);
	} catch (error) {
		return [];
	}
};

const registrar = (nombre, edad, tipo, color, enfermedad) => {
	const citas = obtenerCitas();
	const nuevaCita = {
		nombre,
		edad,
		tipo,
		color,
		enfermedad,
	};

	citas.push(nuevaCita);
	fs.writeFileSync(rutaCitas, JSON.stringify(citas, null, 2));
	return nuevaCita;
};

const leer = () => {
	const citas = obtenerCitas();
	console.log(citas);
};

module.exports = {
	registrar,
	leer,
};
