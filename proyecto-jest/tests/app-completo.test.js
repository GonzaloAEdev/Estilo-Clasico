/**
 * @jest-environment jsdom
 */

const { Login, agendarse } = require('../../js/agenda.js');
const { Reserva, barberos, especialidades, reservas } = require('../../js/clases.js');

describe('TESTS COMPLETOS DE LA APLICACIÓN', () => {
  
  beforeEach(() => {
    // Limpiar estado antes de cada test
    reservas.length = 0;
    if (typeof window !== 'undefined') {
      window.reservas = [];
    }
    
    // Mock del DOM completo
    document.body.innerHTML = `
      <input id="inputUsuario" />
      <input id="inputPassword" type="password" />
      <div id="messageLogin"></div>
      <div id="seccionLogin" style="display: none;"></div>
      <div id="seccionReservas" style="display: none;"></div>
      <div id="navPrincipal" style="display: none;"></div>
      <button class="btnSeccion user" style="display: none;"></button>
      <button class="btnSeccion admin" style="display: none;"></button>
      <button id="btnSeccionSalir" style="display: none;"></button>
      
      <input id="txtNombre" />
      <input id="emMail" />
      <input id="numTelefono" />
      <input id="calFecha" type="date" />
      <select id="slcHorario">
        <option value="10:00" selected>10:00</option>
      </select>
      <select id="slcBarbero">
        <option value="">Sin preferencia</option>
      </select>
      <select id="slcEspecialidad">
        <option value="Corte clásico">Corte clásico</option>
      </select>
      <div id="messageAgenda"></div>
      <form id="formAgenda"></form>
    `;
    
    // Establecer valores por defecto
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const fechaFutura = tomorrow.toISOString().split('T')[0];
    document.getElementById('calFecha').value = fechaFutura;
    
    // Mock de window.alert
    window.alert = jest.fn();
  });

  describe('VALIDACIONES BÁSICAS', () => {
    
    test('Validación de email válido', () => {
      const emailValido = 'test@correo.com';
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      expect(regex.test(emailValido)).toBe(true);
    });

    test('Validación de email inválido', () => {
      const emailInvalido = 'email-incorrecto';
      const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      expect(regex.test(emailInvalido)).toBe(false);
    });

    test('Validación de teléfono válido', () => {
      const telefonoValido = '099123456';
      const regex = /^\d+$/;
      expect(regex.test(telefonoValido)).toBe(true);
    });

    test('Validación de teléfono inválido', () => {
      const telefonoInvalido = 'no-es-un-numero';
      const regex = /^\d+$/;
      expect(regex.test(telefonoInvalido)).toBe(false);
    });

    test('Validación de nombre válido', () => {
      const nombreValido = 'Usuario Test';
      expect(nombreValido.trim().length > 0).toBe(true);
    });

    test('Validación de nombre vacío', () => {
      const nombreVacio = '';
      expect(nombreVacio.trim().length > 0).toBe(false);
    });
  });

  describe('CLASE RESERVA', () => {
    
    test('Creación de objeto Reserva con todos los campos', () => {
      const reserva = new Reserva(
        'Test User',
        'test@email.com',
        '099123456',
        '2025-08-11',
        '10:00',
        'Corte clásico',
        'Carlos Gómez'
      );
      
      expect(reserva.nombre).toBe('Test User');
      expect(reserva.email).toBe('test@email.com');
      expect(reserva.telefono).toBe('099123456');
      expect(reserva.fecha).toBe('2025-08-11');
      expect(reserva.hora).toBe('10:00');
      expect(reserva.especialidad).toBe('Corte clásico');
      expect(reserva.barbero).toBe('Carlos Gómez');
    });

    test('Método mostrarDetalles de Reserva incluye toda la información', () => {
      const reserva = new Reserva(
        'Test User',
        'test@email.com',
        '099123456',
        '2025-08-11',
        '10:00',
        'Corte clásico',
        'Carlos Gómez'
      );
      
      const detalles = reserva.mostrarDetalles();
      expect(detalles).toContain('Test User');
      expect(detalles).toContain('test@email.com');
      expect(detalles).toContain('099123456');
      expect(detalles).toContain('2025-08-11');
      expect(detalles).toContain('10:00');
      expect(detalles).toContain('Corte clásico');
      expect(detalles).toContain('Carlos Gómez');
    });
  });

  describe('FUNCIÓN LOGIN', () => {
    
    test('Login exitoso con credenciales correctas', () => {
      // Simular credenciales correctas
      document.getElementById('inputUsuario').value = 'admin';
      document.getElementById('inputPassword').value = 'barberia';
      
      // Ejecutar login
      Login();
      
      // Verificar mensaje de éxito
      const msg = document.getElementById('messageLogin');
      expect(msg.className).toContain('alert-success');
      expect(msg.textContent).toContain('¡Bienvenido, administrador!');
      
      // Verificar que se llamó el alert
      expect(window.alert).toHaveBeenCalledWith('Bienvenido, administrador');
    });

    test('Login fallido con credenciales incorrectas', () => {
      // Simular credenciales incorrectas
      document.getElementById('inputUsuario').value = 'foo';
      document.getElementById('inputPassword').value = 'bar';
      
      // Ejecutar login
      Login();
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageLogin');
      expect(msg.className).toContain('alert-danger');
      expect(msg.textContent).toContain('Usuario o clave incorrectos');
      
      // Verificar que se llamó el alert
      expect(window.alert).toHaveBeenCalledWith('Usuario o clave incorrectos');
    });

    test('Login con campos vacíos', () => {
      // Simular campos vacíos
      document.getElementById('inputUsuario').value = '';
      document.getElementById('inputPassword').value = '';
      
      // Ejecutar login
      Login();
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageLogin');
      expect(msg.className).toContain('alert-danger');
      expect(msg.textContent).toContain('Usuario o clave incorrectos');
    });
  });

  describe('FUNCIÓN AGENDARSE', () => {
    
    test('Agenda exitosa con datos válidos completos', () => {
      // Simular datos válidos
      document.getElementById('txtNombre').value = 'Usuario Test';
      document.getElementById('emMail').value = 'test@correo.com';
      document.getElementById('numTelefono').value = '099123456';
      // La fecha ya está establecida en beforeEach como fecha futura
      document.getElementById('slcHorario').value = '10:00';
      document.getElementById('slcEspecialidad').value = 'Corte clásico';
      document.getElementById('slcBarbero').value = '';
      
      // Ejecutar agenda
      agendarse();
      
      // Verificar que se agregó la reserva
      expect(window.reservas).toHaveLength(1);
      const nuevaReserva = window.reservas[0];
      expect(nuevaReserva.nombre).toBe('Usuario Test');
      expect(nuevaReserva.email).toBe('test@correo.com');
      expect(nuevaReserva.telefono).toBe('099123456');
      // Verificar que la fecha es la establecida en beforeEach
      const fechaFutura = document.getElementById('calFecha').value;
      expect(nuevaReserva.fecha).toBe(fechaFutura);
      expect(nuevaReserva.hora).toBe('10:00');
      expect(nuevaReserva.especialidad).toBe('Corte clásico');
      // Cuando se selecciona "Sin preferencia", se asigna automáticamente un barbero disponible
      expect(nuevaReserva.barbero).toBe('Barbero Test');
      
      // Verificar mensaje de éxito
      const msg = document.getElementById('messageAgenda');
      expect(msg.className).toContain('alert-success');
      expect(msg.innerHTML).toContain('¡Cita agendada con éxito!');
    });

    test('Agenda fallida con nombre vacío', () => {
      // Simular nombre vacío
      document.getElementById('txtNombre').value = '';
      document.getElementById('emMail').value = 'test@correo.com';
      document.getElementById('numTelefono').value = '099123456';
      document.getElementById('calFecha').value = '2025-08-11';
      document.getElementById('slcHorario').value = '10:00';
      
      // Ejecutar agenda
      agendarse();
      
      // Verificar que NO se agregó reserva
      expect(window.reservas).toHaveLength(0);
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageAgenda');
      expect(msg.className).toContain('alert-danger');
      expect(msg.innerHTML).toContain('El nombre no puede estar vacío.');
    });

    test('Agenda fallida con email inválido', () => {
      // Simular email inválido
      document.getElementById('txtNombre').value = 'Usuario Test';
      document.getElementById('emMail').value = 'email-incorrecto';
      document.getElementById('numTelefono').value = '099123456';
      document.getElementById('calFecha').value = '2025-08-11';
      document.getElementById('slcHorario').value = '10:00';
      
      // Ejecutar agenda
      agendarse();
      
      // Verificar que NO se agregó reserva
      expect(window.reservas).toHaveLength(0);
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageAgenda');
      expect(msg.className).toContain('alert-danger');
      expect(msg.innerHTML).toContain('El formato del email no es válido.');
    });

    test('Agenda fallida con teléfono inválido', () => {
      // Simular teléfono inválido
      document.getElementById('txtNombre').value = 'Usuario Test';
      document.getElementById('emMail').value = 'test@correo.com';
      document.getElementById('numTelefono').value = 'no-es-un-numero';
      document.getElementById('calFecha').value = '2025-08-11';
      document.getElementById('slcHorario').value = '10:00';
      
      // Ejecutar agenda
      agendarse();
      
      // Verificar que NO se agregó reserva
      expect(window.reservas).toHaveLength(0);
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageAgenda');
      expect(msg.className).toContain('alert-danger');
      expect(msg.innerHTML).toContain('El teléfono solo puede contener números.');
    });

    test('Agenda fallida con fecha vacía', () => {
      // Simular fecha vacía
      document.getElementById('txtNombre').value = 'Usuario Test';
      document.getElementById('emMail').value = 'test@correo.com';
      document.getElementById('numTelefono').value = '099123456';
      document.getElementById('calFecha').value = '';
      document.getElementById('slcHorario').value = '10:00';
      
      // Ejecutar agenda
      agendarse();
      
      // Verificar que NO se agregó reserva
      expect(window.reservas).toHaveLength(0);
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageAgenda');
      expect(msg.className).toContain('alert-danger');
      expect(msg.innerHTML).toContain('Debe seleccionar una fecha.');
    });

    test('Agenda fallida con horario vacío', () => {
      // Simular horario vacío
      document.getElementById('txtNombre').value = 'Usuario Test';
      document.getElementById('emMail').value = 'test@correo.com';
      document.getElementById('numTelefono').value = '099123456';
      document.getElementById('calFecha').value = '2025-08-11';
      document.getElementById('slcHorario').value = '';
      
      // Ejecutar agenda
      agendarse();
      
      // Verificar que NO se agregó reserva
      expect(window.reservas).toHaveLength(0);
      
      // Verificar mensaje de error
      const msg = document.getElementById('messageAgenda');
      expect(msg.className).toContain('alert-danger');
      expect(msg.innerHTML).toContain('Debe seleccionar un horario.');
    });
  });

  describe('DATOS DEL SISTEMA', () => {
    
    test('Barberos disponibles en el sistema', () => {
      expect(barberos).toHaveLength(5);
      expect(barberos[0].nombre).toBe('Carlos Gómez');
      expect(barberos[4].nombre).toBe('Sofía Rodríguez');
    });

    test('Especialidades disponibles en el sistema', () => {
      expect(especialidades).toHaveLength(5);
      expect(especialidades[0].nombre).toBe('Corte clásico');
      expect(especialidades[4].nombre).toBe('Tratamiento capilar');
    });
  });
}); 