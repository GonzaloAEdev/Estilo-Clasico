/**
 * @jest-environment jsdom
 */

const { agendarse } = require('../../js/agenda.js');
const { reservas } = require('../../js/clases.js');

describe('Función agendarse()', () => {
  
  beforeEach(() => {
    // Limpiar el array de reservas
    reservas.length = 0;
    // También limpiar window.reservas
    if (typeof window !== 'undefined') {
      window.reservas = [];
    }

    document.body.innerHTML = `
      <input id="txtNombre" />
      <input id="emMail" />
      <input id="numTelefono" />
      <input id="calFecha" type="date" />
      <select id="slcHorario">
        <option value="10:00" selected>10:00</option>
      </select>
      <select id="slcBarbero"><option value="">Sin preferencia</option></select>
      <select id="slcEspecialidad"><option value="Corte clásico">Corte clásico</option></select>
      <div id="messageAgenda"></div>
      <form id="formAgenda"></form>
    `;
    
    // Establecer fecha futura válida (mañana)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const fechaFutura = tomorrow.toISOString().split('T')[0];
    document.getElementById('calFecha').value = fechaFutura;
  });

  test('con datos válidos, agrega una reserva y muestra mensaje de éxito', () => {
    document.getElementById('txtNombre').value = 'Usuario Test';
    document.getElementById('emMail').value = 'test@correo.com';
    document.getElementById('numTelefono').value = '099123456';

    agendarse();

    // Verificar que se agregó la reserva a window.reservas
    expect(window.reservas).toHaveLength(1);
    const nuevaReserva = window.reservas[0];
    expect(nuevaReserva.nombre).toBe('Usuario Test');
    expect(nuevaReserva.email).toBe('test@correo.com');
    
    const msg = document.getElementById('messageAgenda');
    expect(msg.className).toContain('alert-success');
    expect(msg.innerHTML).toContain('¡Cita agendada con éxito!');
  });

  test('con datos inválidos, no agrega reserva y muestra los errores correctos', () => {
    document.getElementById('txtNombre').value = '';
    document.getElementById('emMail').value = 'email-incorrecto';
    document.getElementById('numTelefono').value = 'no-es-un-numero';

    agendarse();

    // Verificar que NO se agregó reserva a window.reservas
    expect(window.reservas).toHaveLength(0);
    
    const msg = document.getElementById('messageAgenda');
    expect(msg.className).toContain('alert-danger');
    expect(msg.innerHTML).toContain('El nombre no puede estar vacío.');
    expect(msg.innerHTML).toContain('El formato del email no es válido.');
    expect(msg.innerHTML).toContain('El teléfono solo puede contener números.');
  });

  test('con fecha del día actual, no agrega reserva y muestra error', () => {
    // Establecer fecha del día actual
    const today = new Date();
    const fechaHoy = today.toISOString().split('T')[0];
    document.getElementById('calFecha').value = fechaHoy;
    
    document.getElementById('txtNombre').value = 'Usuario Test';
    document.getElementById('emMail').value = 'test@correo.com';
    document.getElementById('numTelefono').value = '099123456';

    agendarse();

    // Verificar que NO se agregó reserva a window.reservas
    expect(window.reservas).toHaveLength(0);
    
    const msg = document.getElementById('messageAgenda');
    expect(msg.className).toContain('alert-danger');
    expect(msg.innerHTML).toContain('No se pueden hacer reservas para el día actual o días pasados.');
  });
});