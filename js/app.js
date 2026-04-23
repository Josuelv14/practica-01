'use strict';

// --- PASO 2: Variables y tipos de datos ---
const nombre = "Josué";
const apellido = "Valdez";
let edad = 21; 
const carrera = "Computación";
let semestre = 6;
const activo = true;
const materias = ["Programación Web", "Redes", "Sistemas Operativos"];
const direccion = {
    ciudad: "Cuenca",
    provincia: "Azuay"
};

console.log("--- Paso 2: Datos del Estudiante ---");
console.table({ nombre, apellido, carrera, semestre, activo });
console.log("Materias:", materias);

// --- PASO 3: Funciones de utilidad ---
const calcularPromedio = (notas) => notas.reduce((acc, n) => acc + n, 0) / notas.length;

const esMayorDeEdad = (edad) => edad >= 18;

const formatearNombre = (nom, ape) => `${ape.toUpperCase()}, ${nom}`;

const generarSaludo = (nombre) => {
    const hora = new Date().getHours();
    if (hora < 12) return `Buenos días, ${nombre}`;
    if (hora < 18) return `Buenas tardes, ${nombre}`;
    return `Buenas noches, ${nombre}`;
};

// --- PASO 4: Operaciones con arrays ---
const estudiantes = [
    { nombre: 'Ana', nota: 85, activo: true },
    { nombre: 'Luis', nota: 42, activo: true },
    { nombre: 'Maria', nota: 93, activo: false },
    { nombre: 'Carlos', nota: 67, activo: true },
    { nombre: 'Sofia', nota: 78, activo: true }
];

const aprobados = estudiantes.filter(e => e.nota >= 70);
const nombresEstudiantes = estudiantes.map(e => e.nombre);
const promedioGeneral = estudiantes.reduce((acc, e) => acc + e.nota, 0) / estudiantes.length;
const notaMasAlta = [...estudiantes].sort((a, b) => b.nota - a.nota)[0];

console.log("--- Paso 4: Resultados de Arrays ---");
console.log("Aprobados:", aprobados);
console.log("Promedio General:", promedioGeneral.toFixed(2));

// --- PASO 5: Mostrar resultados en el HTML ---
const app = document.getElementById('info-estudiante'); // Asegúrate de tener este ID en tu HTML

if (app) {
    app.innerHTML = `
        <h2>${generarSaludo(nombre)}</h2>
        <div class="card">
            <p><strong>Estudiante:</strong> ${formatearNombre(nombre, apellido)}</p>
            <p><strong>Carrera:</strong> ${carrera}</p>
            <p><strong>Estado:</strong> ${activo ? 'Matriculado' : 'Inactivo'}</p>
            <p><strong>Promedio del curso:</strong> ${promedioGeneral.toFixed(2)}</p>
            <p><strong>Mejor nota:</strong> ${notaMasAlta.nombre} (${notaMasAlta.nota})</p>
        </div>
    `;
}