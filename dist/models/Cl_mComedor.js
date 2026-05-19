export default class Cl_mComedor {
    comensales = [];
    _empanadasIniciales = 20;
    _pastelitosIniciales = 15;
    _jugosIniciales = 10;
    agregarComensal(Comensal) {
        this.comensales.push(Comensal);
    }
    validarDisponibilidad(Comensal) {
        if (Comensal.tipoComida === "empanada" && Comensal.cantidad > this.empanadasRestantes()) {
            return `No hay suficientes empanadas. Solo quedan ${this.empanadasRestantes()}.`;
        }
        if (Comensal.tipoComida === "pastelito" && Comensal.cantidad > this.pastelitosRestantes()) {
            return `No hay suficientes pastelitos. Solo quedan ${this.pastelitosRestantes()}.`;
        }
        if (Comensal.quiereJugo && this.jugosRestantes() <= 0) {
            return `No hay jugos disponibles.`;
        }
        return "";
    }
    empanadasRestantes() {
        let consumidas = 0;
        this.comensales.forEach((Comensal) => {
            if (Comensal.tipoComida === "empanada") {
                consumidas += Comensal.cantidad;
            }
        });
        return this._empanadasIniciales - consumidas;
    }
    pastelitosRestantes() {
        let consumidos = 0;
        this.comensales.forEach((Comensal) => {
            if (Comensal.tipoComida === "pastelito") {
                consumidos += Comensal.cantidad;
            }
        });
        return this._pastelitosIniciales - consumidos;
    }
    jugosRestantes() {
        let consumidos = 0;
        this.comensales.forEach((Comensal) => {
            if (Comensal.quiereJugo) {
                consumidos++;
            }
        });
        return this._jugosIniciales - consumidos;
    }
    dineroRecibido() {
        let total = 0;
        this.comensales.forEach((Comensal) => {
            total += Comensal.calcularTotal();
        });
        return total;
    }
}
//# sourceMappingURL=Cl_mComedor.js.map