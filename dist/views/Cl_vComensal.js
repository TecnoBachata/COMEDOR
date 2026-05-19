export default class Cl_vComensal {
    inNombre;
    inTipoComida;
    inCantidad;
    inQuiereJugo;
    btCancelar;
    btAceptar;
    vista;
    constructor() {
        this.vista = document.getElementById("Comensal");
        this.inNombre = document.getElementById("Comensal_inNombre");
        this.inTipoComida = document.getElementById("Comensal_inTipoComida");
        this.inCantidad = document.getElementById("Comensal_inCantidad");
        this.inQuiereJugo = document.getElementById("Comensal_inQuiereJugo");
        this.btCancelar = document.getElementById("Comensal_btCancelar");
        this.btAceptar = document.getElementById("Comensal_btAceptar");
    }
    get nombre() {
        return this.inNombre.value.trim();
    }
    get tipoComida() {
        return this.inTipoComida.value;
    }
    get cantidad() {
        return parseInt(this.inCantidad.value.trim());
    }
    get quiereJugo() {
        return this.inQuiereJugo.checked;
    }
    onAceptar(callback) {
        this.btAceptar.onclick = callback;
    }
    onCancelar(callback) {
        this.btCancelar.onclick = callback;
    }
    mostrar() {
        if (this.vista === null)
            return;
        this.vista.hidden = false;
    }
    ocultar() {
        if (this.vista === null)
            return;
        this.vista.hidden = true;
    }
    limpiarCampos() {
        this.inNombre.value = "";
        this.inTipoComida.selectedIndex = 0;
        this.inCantidad.value = "";
        this.inQuiereJugo.checked = false;
    }
}
//# sourceMappingURL=Cl_vComensal.js.map