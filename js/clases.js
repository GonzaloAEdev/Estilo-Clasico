const barberos = [
    { id: 1, nombre: "Carlos Gómez" },
    { id: 2, nombre: "Miguel Sánchez" },
    { id: 3, nombre: "Luis Fernández" },
    { id: 4, nombre: "Jorge Martínez" },
    { id: 5, nombre: "Sofía Rodríguez" }
];

const especialidades = [
    { id: 1, nombre: "Corte clásico" },
    { id: 2, nombre: "Degradado" },
    { id: 3, nombre: "Barba y bigote" },
    { id: 4, nombre: "Afeitado tradicional" },
    { id: 5, nombre: "Tratamiento capilar" }
];

const reservas = [];

class Reserva {
    constructor(nombre, email, telefono, fecha, hora, especialidad, barbero) {
        this.nombre = nombre;
        this.email = email;
        this.telefono = telefono;
        this.fecha = fecha;
        this.hora = hora;
        this.especialidad = especialidad;
        this.barbero = barbero;
    }


    mostrarDetalles() {
        return `
    Reserva:
    Cliente: ${this.nombre}
    Email: ${this.email}
    Teléfono: ${this.telefono}
    Fecha: ${this.fecha}
    Hora: ${this.hora}
    Especialidad: ${this.especialidad}
    Barbero: ${this.barbero}
    `;
    }


}

module.exports = { Reserva, barberos, especialidades, reservas };