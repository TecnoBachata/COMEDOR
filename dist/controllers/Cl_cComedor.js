/**
 * EL COMEDOR
 * Se tienen cierta cantidad suficiente de empanadas (Bs.20 c/u), pastelitos (Bs.10 c/u)
 * y jugo (Bs.5 c/u). Los comensales piden sólo un tipo de comida, su cantidad y si quieren
 * o no jugo. Se desea conocer cuánto pagará el comensal. También se quiere saber cuánto
 * queda de cada comida al final y cuánto dinero recibió el cafetín.
 */
import Cl_mComedor from "../models/Cl_mComedor.js";
import Cl_mComensal from "../models/Cl_mComensal.js";
export default class Cl_cComedor {
    mComedor = new Cl_mComedor();
    vComedor;
    cComensal;
    constructor(vistaComedor, controladorComensal) {
        this.vComedor = vistaComedor;
        this.cComensal = controladorComensal;
        this.cargarComensalesIniciales();
        this.vComedor.onNuevoComensal(() => this.procesar1Comensal());
    }
    cargarComensalesIniciales() {
        const comensales = [
            { nombre: "Elvis", tipoComida: "pastelito", cantidad: 3, quiereJugo: false },
            { nombre: "Joao", tipoComida: "empanada", cantidad: 2, quiereJugo: true },
            { nombre: "Melisa", tipoComida: "empanada", cantidad: 5, quiereJugo: false },
            { nombre: "María", tipoComida: "pastelito", cantidad: 2, quiereJugo: true },
            { nombre: "Rosa", tipoComida: "empanada", cantidad: 10, quiereJugo: false },
        ];
        comensales.forEach((comensal) => {
            this.mComedor.agregarComensal(new Cl_mComensal({
                nombre: comensal.nombre,
                tipoComida: comensal.tipoComida,
                cantidad: comensal.cantidad,
                quiereJugo: comensal.quiereJugo,
            }));
        });
        this.vComedor.mostrarComensales({
            Comensales: this.mComedor.comensales,
            empanadasRestantes: this.mComedor.empanadasRestantes(),
            pastelitosRestantes: this.mComedor.pastelitosRestantes(),
            jugosRestantes: this.mComedor.jugosRestantes(),
            dineroRecibido: this.mComedor.dineroRecibido(),
        });
    }
    procesar1Comensal() {
        this.cComensal.solicitarComensal((Comensal) => {
            if (Comensal !== null) {
                const error = this.mComedor.validarDisponibilidad(Comensal);
                if (error !== "") {
                    alert(error);
                    return;
                }
                this.mComedor.agregarComensal(Comensal);
                this.vComedor.mostrarComensales({
                    Comensales: this.mComedor.comensales,
                    empanadasRestantes: this.mComedor.empanadasRestantes(),
                    pastelitosRestantes: this.mComedor.pastelitosRestantes(),
                    jugosRestantes: this.mComedor.jugosRestantes(),
                    dineroRecibido: this.mComedor.dineroRecibido(),
                });
            }
        });
    }
}
//# sourceMappingURL=Cl_cComedor.js.map