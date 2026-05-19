export interface I_vComensal {
  get nombre(): string;
  get tipoComida(): string;
  get cantidad(): number;
  get quiereJugo(): boolean;
  mostrar(): void;
  ocultar(): void;
  onAceptar(callback: () => void): void;
  onCancelar(callback: () => void): void;
  limpiarCampos(): void;
}
