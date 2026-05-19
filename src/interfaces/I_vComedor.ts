import Cl_mComensal from "../models/Cl_mComensal";

export interface I_vComedor {
  onNuevoComensal(callback: () => void): void;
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
  }): void;
}
