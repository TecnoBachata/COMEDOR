export default class Cl_mComensal {
  private _nombre: string = "";
  private _tipoComida: string = "";
  private _cantidad: number = 0;
  private _quiereJugo: boolean = false;

  constructor({
    nombre,
    tipoComida,
    cantidad,
    quiereJugo,
  }: {
    nombre: string;
    tipoComida: string;
    cantidad: number;
    quiereJugo: boolean;
  }) {
    this.nombre = nombre;
    this.tipoComida = tipoComida;
    this.cantidad = cantidad;
    this.quiereJugo = quiereJugo;
  }

  set nombre(value: string) {
    this._nombre = value;
  }
  get nombre(): string {
    return this._nombre;
  }

  set tipoComida(value: string) {
    this._tipoComida = value;
  }
  get tipoComida(): string {
    return this._tipoComida;
  }

  set cantidad(value: number) {
    this._cantidad = +value;
  }
  get cantidad(): number {
    return this._cantidad;
  }

  set quiereJugo(value: boolean) {
    this._quiereJugo = value;
  }
  get quiereJugo(): boolean {
    return this._quiereJugo;
  }

  calcularTotal(): number {
    const precioComida = this._tipoComida === "empanada" ? 20 : 10;
    let total = precioComida * this._cantidad;
    if (this._quiereJugo) {
      total += 5;
    }
    return total;
  }
}
