let profesores = [
		{id:1, nombre:"pardos"},
		{id:2, nombre:"matias"}
];

let aulas = [
	{id:100, planta:1},
	{id:202, planta:2}
];

let horario = [
	{nombre:"normal", inicio:"8:15", final:"14:30", duracion:"50"},
	{nombre:"jornada abiertas", inicio:"9:00", final:"12:30", duracion:"50"}
];

let contenedor = document.getElementById("mostrar_profesores");

let tamaño = profesores.length;
for (let i = 0; i < tamaño; i++)
{
	let li = document.createElement("li");
	li.textContent = profesores[i].id +  profesores[i].nombre;
	contenedor.appendChild(li);
}

tamaño = aulas.length;
for (let i = 0; i <tamaño; i++)
{
	let li = document.createElement("li");
	li.textContent = aulas[i].id + aulas[i].planta;
	contenedor.appendChild(li);
}

tamaño = horario.length;
for (let i = 0; i < tamaño; i++)
{
	let li = document.createElement("li");
	li.textContent = horario[i].nombre + horario[i].inicio + horario[i].final + horario[i].duracion;
	contenedor.appendChild(li);
}
