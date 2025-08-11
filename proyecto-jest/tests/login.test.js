/**
 * @jest-environment jsdom
 */

const { Login } = require('../../js/agenda.js');
const { reservas } = require('../../js/clases.js');
const Sistema = require('../../js/sistema.js');

jest.useFakeTimers();

describe('Función Login()', () => {

  beforeEach(() => {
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
    `;

    // Limpiar el array de reservas
    reservas.length = 0;
    
    // Crear nueva instancia del sistema
    new Sistema();
    
    // Limpiar mocks
    jest.clearAllMocks();
    
    // Mock de window.alert
    window.alert = jest.fn();
  });

  test('con credenciales correctas muestra sección admin y mensaje de éxito', () => {
    document.getElementById('inputUsuario').value = 'admin';
    document.getElementById('inputPassword').value = 'barberia';
    
    Login();
    
    const msg = document.getElementById('messageLogin');
    expect(msg.className).toContain('alert-success');
    expect(msg.innerHTML).toContain('¡Bienvenido, administrador!');
    
    // Verificar que se muestren las secciones correctas
    expect(document.getElementById('navPrincipal').style.display).toBe('block');
    expect(document.getElementById('seccionReservas').style.display).toBe('block');
  });

  test('con credenciales incorrectas muestra mensaje de error', () => {
    document.getElementById('inputUsuario').value = 'foo';
    document.getElementById('inputPassword').value = 'bar';
    
    Login();

    expect(window.alert).toHaveBeenCalledWith('Usuario o clave incorrectos');
    
    const msg = document.getElementById('messageLogin');
    expect(msg.className).toContain('alert-danger');
    expect(msg.innerHTML).toContain('Usuario o clave incorrectos');

    // Verificar que se muestre la sección de login
    expect(document.getElementById('seccionLogin').style.display).toBe('block');
  });
});