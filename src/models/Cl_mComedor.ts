import Cl_mComensal from "./Cl_mComensal.js";

export default class Cl_mComedor {
  public comensales: Cl_mComensal[] = [];
  private _empanadasIniciales: number = 20;
  private _pastelitosIniciales: number = 15;
  private _jugosIniciales: number = 10;

  agregarComensal(Comensal: Cl_mComensal) {
    this.comensales.push(Comensal);
  }

  validarDisponibilidad(Comensal: Cl_mComensal): string {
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

  empanadasRestantes(): number {
    let consumidas = 0;
    this.comensales.forEach((Comensal) => {
      if (Comensal.tipoComida === "empanada") {
        consumidas += Comensal.cantidad;
      }
    });
    return this._empanadasIniciales - consumidas;
  }

  pastelitosRestantes(): number {
    let consumidos = 0;
    this.comensales.forEach((Comensal) => {
      if (Comensal.tipoComida === "pastelito") {
        consumidos += Comensal.cantidad;
      }
    });
    return this._pastelitosIniciales - consumidos;
  }

  jugosRestantes(): number {
    let consumidos = 0;
    this.comensales.forEach((Comensal) => {
      if (Comensal.quiereJugo) {
        consumidos++;
      }
    });
    return this._jugosIniciales - consumidos;
  }

  dineroRecibido(): number {
    let total = 0;
    this.comensales.forEach((Comensal) => {
      total += Comensal.calcularTotal();
    });
    return total;
  }
}
