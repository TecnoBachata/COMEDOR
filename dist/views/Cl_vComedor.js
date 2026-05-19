const html = String.raw;
export default class Cl_vComedor {
    lblEmpanadasRestantes;
    lblPastelitosRestantes;
    lblJugosRestantes;
    lblDineroRecibido;
    btNuevoComensal;
    tbComensales;
    vista;
    constructor() {
        this.vista = document.getElementById("body");
        this.btNuevoComensal = document.getElementById("body_btNuevoComensal");
        this.lblEmpanadasRestantes = document.getElementById("body_lblEmpanadasRestantes");
        this.lblPastelitosRestantes = document.getElementById("body_lblPastelitosRestantes");
        this.lblJugosRestantes = document.getElementById("body_lblJugosRestantes");
        this.lblDineroRecibido = document.getElementById("body_lblDineroRecibido");
        this.tbComensales = document.getElementById("body_Comensales");
    }
    onNuevoComensal(callback) {
        this.btNuevoComensal.onclick = callback;
    }
    mostrarComensales({ Comensales, empanadasRestantes, pastelitosRestantes, jugosRestantes, dineroRecibido, }) {
        this.tbComensales.innerHTML = "";
        Comensales.forEach((Comensal) => {
            const tr = document.createElement("tr");
            tr.innerHTML = html `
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
//# sourceMappingURL=Cl_vComedor.js.map