class Sistema {
    constructor() {
        // Precarga de reservas para el día actual
        if (typeof barberos !== 'undefined' && typeof especialidades !== 'undefined' && typeof reservas !== 'undefined') {
            // Obtener la fecha actual
            const hoy = new Date();
            
            // Verificar si es fin de semana
            const diaSemana = hoy.getDay();
            if (diaSemana === 0 || diaSemana === 6) {
                // Es fin de semana, no precargar reservas
                return;
            }
            
            // Formatear la fecha actual como YYYY-MM-DD
            const fechaActual = hoy.toISOString().split('T')[0];
            
            // Crear reservas precargadas para el día actual
            const reservasPrecargadas = [
                new Reserva('Juan Pérez', 'juan@mail.com', '099111111', fechaActual, '09:00', especialidades[0].nombre, barberos[0].nombre),
                new Reserva('Ana López', 'ana@mail.com', '099222222', fechaActual, '09:30', especialidades[1].nombre, barberos[1].nombre),
                new Reserva('Carlos Ruiz', 'carlos@mail.com', '099333333', fechaActual, '10:00', especialidades[0].nombre, barberos[2].nombre),
                new Reserva('Lucía Gómez', 'lucia@mail.com', '099444444', fechaActual, '10:30', especialidades[1].nombre, barberos[0].nombre),
                new Reserva('Pedro Silva', 'pedro@mail.com', '099555555', fechaActual, '11:00', especialidades[0].nombre, barberos[1].nombre),
                new Reserva('María Torres', 'maria@mail.com', '099666666', fechaActual, '11:30', especialidades[1].nombre, barberos[2].nombre),
                new Reserva('Sofía Díaz', 'sofia@mail.com', '099777777', fechaActual, '12:00', especialidades[0].nombre, barberos[0].nombre),
                new Reserva('Diego Castro', 'diego@mail.com', '099888888', fechaActual, '12:30', especialidades[1].nombre, barberos[1].nombre),
                new Reserva('Valentina Ríos', 'valen@mail.com', '099999999', fechaActual, '13:00', especialidades[0].nombre, barberos[2].nombre),
                new Reserva('Martín Sosa', 'martin@mail.com', '098111111', fechaActual, '13:30', especialidades[1].nombre, barberos[0].nombre),
                new Reserva('Agustina Méndez', 'agustina@mail.com', '098222222', fechaActual, '14:00', especialidades[0].nombre, barberos[1].nombre),
                new Reserva('Nicolás Ramos', 'nico@mail.com', '098333333', fechaActual, '14:30', especialidades[1].nombre, barberos[2].nombre),
                new Reserva('Camila Fernández', 'camila@mail.com', '098444444', fechaActual, '15:00', especialidades[0].nombre, barberos[0].nombre),
                new Reserva('Emilia Cabrera', 'emilia@mail.com', '098555555', fechaActual, '15:30', especialidades[1].nombre, barberos[1].nombre),
                new Reserva('Franco Pérez', 'franco@mail.com', '098666666', fechaActual, '16:00', especialidades[0].nombre, barberos[2].nombre),
                new Reserva('Julieta Viera', 'julieta@mail.com', '098777777', fechaActual, '16:30', especialidades[1].nombre, barberos[0].nombre),
                new Reserva('Tomás Cabrera', 'tomas@mail.com', '098888888', fechaActual, '17:00', especialidades[0].nombre, barberos[1].nombre),
                new Reserva('Micaela Suárez', 'mica@mail.com', '098999999', fechaActual, '17:30', especialidades[1].nombre, barberos[2].nombre),
                new Reserva('Rodrigo Costa', 'rodrigo@mail.com', '097111111', fechaActual, '18:00', especialidades[0].nombre, barberos[0].nombre),
            ];
            
            // Solo agregar si no existen reservas para esas fechas (evita duplicados)
            const claves = new Set(reservas.map(r => r.fecha + r.hora + r.barbero));
            reservasPrecargadas.forEach(r => { 
                if (!claves.has(r.fecha + r.hora + r.barbero)) {
                    reservas.push(r);
                    // También agregar a window.reservas para que se muestren en la interfaz
                    if (typeof window !== 'undefined' && !window.reservas) {
                        window.reservas = [];
                    }
                    if (typeof window !== 'undefined' && window.reservas) {
                        window.reservas.push(r);
                    }
                }
            });
        }
    }
}

module.exports = Sistema;   
