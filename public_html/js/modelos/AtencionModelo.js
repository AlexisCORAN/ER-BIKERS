class AtencionModelo {

    constructor() {
        this.claveConsultas = 'erbikers_consultas';
        this.claveReclamaciones = 'erbikers_reclamaciones';
    }

    guardarConsulta(datos) {
        const datosAlmacenados = localStorage.getItem(this.claveConsultas);

        const historialConsultas = JSON.parse(datosAlmacenados) || [];

        const codigoConsulta = Date.now().toString().slice(-6);

        const fechaRegistro = new Date().toLocaleString('es-PE');

        datos.codigo = `SUG-${codigoConsulta}`;
        datos.fecha = fechaRegistro;

        historialConsultas.push(datos);

        const consultasConvertidas = JSON.stringify(historialConsultas);

        localStorage.setItem(this.claveConsultas, consultasConvertidas);

        return datos;
    }

    guardarReclamacion(datos) {
        const datosAlmacenados = localStorage.getItem(this.claveReclamaciones);

        const historialReclamaciones = JSON.parse(datosAlmacenados) || [];

        const numeroCorrelativo = historialReclamaciones.length + 1;

        let codigoCorrelativo = String(numeroCorrelativo);

        if (numeroCorrelativo < 10) {
            codigoCorrelativo = '000' + codigoCorrelativo;
        } else if (numeroCorrelativo < 100) {
            codigoCorrelativo = '00' + codigoCorrelativo;
        } else if (numeroCorrelativo < 1000) {
            codigoCorrelativo = '0' + codigoCorrelativo;
        }

        const fechaRegistro = new Date().toLocaleString('es-PE');

        datos.codigo = `LR-2026-${codigoCorrelativo}`;
        datos.fecha = fechaRegistro;

        historialReclamaciones.push(datos);

        const reclamacionesConvertidas = JSON.stringify(historialReclamaciones);

        localStorage.setItem(this.claveReclamaciones, reclamacionesConvertidas);

        return datos;
    }

    consultarUltimaReclamacion() {
        const datosAlmacenados = localStorage.getItem(this.claveReclamaciones);

        const historialReclamaciones = JSON.parse(datosAlmacenados) || [];

        if (historialReclamaciones.length > 0) {
            const ultimaPosicion = historialReclamaciones.length - 1;

            const ultimaReclamacion = historialReclamaciones[ultimaPosicion];

            return ultimaReclamacion;
        }

        return null;
    }
}