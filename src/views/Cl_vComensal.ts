import { I_vComensal } from "../interfaces/I_vComensal";

export default class Cl_vComensal implements I_vComensal {
  inNombre: HTMLInputElement;
  inTipoComida: HTMLSelectElement;
  inCantidad: HTMLInputElement;
  inQuiereJugo: HTMLInputElement;
  btCancelar: HTMLButtonElement;
  btAceptar: HTMLButtonElement;
  vista: HTMLElement;
  constructor() {
    this.vista = document.getElementById("Comensal") as HTMLElement;
    this.inNombre = document.getElementById(
      "Comensal_inNombre",
    ) as HTMLInputElement;
    this.inTipoComida = document.getElementById(
      "Comensal_inTipoComida",
    ) as HTMLSelectElement;
    this.inCantidad = document.getElementById(
      "Comensal_inCantidad",
    ) as HTMLInputElement;
    this.inQuiereJugo = document.getElementById(
      "Comensal_inQuiereJugo",
    ) as HTMLInputElement;
    this.btCancelar = document.getElementById(
      "Comensal_btCancelar",
    ) as HTMLButtonElement;
    this.btAceptar = document.getElementById(
      "Comensal_btAceptar",
    ) as HTMLButtonElement;
  }
  get nombre(): string {
    return this.inNombre.value.trim();
  }
  get tipoComida(): string {
    return this.inTipoComida.value;
  }
  get cantidad(): number {
    return parseInt(this.inCantidad.value.trim());
  }
  get quiereJugo(): boolean {
    return this.inQuiereJugo.checked;
  }

  onAceptar(callback: () => void): void {
    this.btAceptar.onclick = callback;
  }
  onCancelar(callback: () => void): void {
    this.btCancelar.onclick = callback;
  }

  mostrar(): void {
    if (this.vista === null) return;
    this.vista.hidden = false;
  }
  ocultar(): void {
    if (this.vista === null) return;
    this.vista.hidden = true;
  }
  limpiarCampos(): void {
    this.inNombre.value = "";
    this.inTipoComida.selectedIndex = 0;
    this.inCantidad.value = "";
    this.inQuiereJugo.checked = false;
  }
}
