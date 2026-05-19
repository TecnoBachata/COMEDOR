import { I_vComensal } from "../interfaces/I_vComensal.js";
import Cl_mComensal from "../models/Cl_mComensal.js";

export default class Cl_cComensal {
  private vista: I_vComensal;
  private callback!: (Comensal: Cl_mComensal | null) => void;
  constructor(vista: I_vComensal) {
    this.vista = vista;
    this.vista.onCancelar(() => this.btCancelarOnClick());
    this.vista.onAceptar(() => this.btAceptarOnClick());
  }
  solicitarComensal(callback: (Comensal: Cl_mComensal | null) => void) {
    this.callback = callback;
    this.vista.mostrar();
  }
  private btCancelarOnClick() {
    this.callback(null);
    this.vista.limpiarCampos();
    this.vista.ocultar();
  }
  private btAceptarOnClick() {
    this.callback(
      new Cl_mComensal({
        nombre: this.vista.nombre,
        tipoComida: this.vista.tipoComida,
        cantidad: this.vista.cantidad,
        quiereJugo: this.vista.quiereJugo,
      }),
    );
    this.vista.limpiarCampos();
    this.vista.ocultar();
  }
}
