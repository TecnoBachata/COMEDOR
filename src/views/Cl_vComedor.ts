import { I_vComedor } from "../interfaces/I_vComedor";
import Cl_mComensal from "../models/Cl_mComensal";

const html = String.raw;

export default class Cl_vComedor implements I_vComedor {
  lblEmpanadasRestantes: HTMLLabelElement;
  lblPastelitosRestantes: HTMLLabelElement;
  lblJugosRestantes: HTMLLabelElement;
  lblDineroRecibido: HTMLLabelElement;
  btNuevoComensal: HTMLButtonElement;
  tbComensales: HTMLTableElement;
  vista: HTMLElement | null;
  constructor() {
    this.vista = document.getElementById("body");
    this.btNuevoComensal = document.getElementById(
      "body_btNuevoComensal",
    ) as HTMLButtonElement;
    this.lblEmpanadasRestantes = document.getElementById(
      "body_lblEmpanadasRestantes",
    ) as HTMLLabelElement;
    this.lblPastelitosRestantes = document.getElementById(
      "body_lblPastelitosRestantes",
    ) as HTMLLabelElement;
    this.lblJugosRestantes = document.getElementById(
      "body_lblJugosRestantes",
    ) as HTMLLabelElement;
    this.lblDineroRecibido = document.getElementById(
      "body_lblDineroRecibido",
    ) as HTMLLabelElement;
    this.tbComensales = document.getElementById(
      "body_Comensales",
    ) as HTMLTableElement;
  }
  onNuevoComensal(callback: () => void): void {
    this.btNuevoComensal.onclick = callback;
  }
  mostrarComensales({
    Comensales,
    empanadasRestantes,
    pastelitosRestantes,
    jugosRestantes,
    dineroRecibido,
  }: {
    Comensales: Cl_mComensal[];
    empanadasRestantes: number;
    pastelitosRestantes: number;
    jugosRestantes: number;
    dineroRecibido: number;
  }): void {
    this.tbComensales.innerHTML = "";
    Comensales.forEach((Comensal) => {
      const tr = document.createElement("tr");
      tr.innerHTML = html`
        <td>${Comensal.nombre}</td>
        <td>Bs.${Comensal.calcularTotal()}</td>
      `;
      this.tbComensales.appendChild(tr);
    });
    this.lblEmpanadasRestantes.innerHTML = empanadasRestantes.toString();
    this.lblPastelitosRestantes.innerHTML = pastelitosRestantes.toString();
    this.lblJugosRestantes.innerHTML = jugosRestantes.toString();
    this.lblDineroRecibido.innerHTML = dineroRecibido.toString();
  }
}
