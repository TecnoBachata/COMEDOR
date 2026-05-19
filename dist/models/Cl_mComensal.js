export default class Cl_mComensal {
    _nombre = "";
    _tipoComida = "";
    _cantidad = 0;
    _quiereJugo = false;
    constructor({ nombre, tipoComida, cantidad, quiereJugo, }) {
        this.nombre = nombre;
        this.tipoComida = tipoComida;
        this.cantidad = cantidad;
        this.quiereJugo = quiereJugo;
    }
    set nombre(value) {
        this._nombre = value;
    }
    get nombre() {
        return this._nombre;
    }
    set tipoComida(value) {
        this._tipoComida = value;
    }
    get tipoComida() {
        return this._tipoComida;
    }
    set cantidad(value) {
        this._cantidad = +value;
    }
    get cantidad() {
        return this._cantidad;
    }
    set quiereJugo(value) {
        this._quiereJugo = value;
    }
    get quiereJugo() {
        return this._quiereJugo;
    }
    calcularTotal() {
        const precioComida = this._tipoComida === "empanada" ? 20 : 10;
        let total = precioComida * this._cantidad;
        if (this._quiereJugo) {
            total += 5;
        }
        return total;
    }
}
//# sourceMappingURL=Cl_mComensal.js.map