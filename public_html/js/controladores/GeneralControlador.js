/*
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

class GeneralControlador {

    constructor() {
        this.carritoModelo = new CarritoModelo();
        this.navegacionVista = new NavegacionVista();
    }

    iniciar() {
        const totalUnidades = this.carritoModelo.calcularTotalUnidades();
        this.navegacionVista.cargarComponentes(totalUnidades);
    }
}