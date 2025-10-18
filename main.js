
const matriz = [
  ["1s^2", "", "", "", "", "", ""],
  ["2s^2", "2p^6", "", "", "", "", ""],
  ["3s^2", "3p^6", "3d^10", "", "", "", ""],
  ["4s^2", "4p^6", "4d^10", "4f^14", "", "", ""],
  ["5s^2", "5p^6", "5d^10", "5f^14", "", "", ""],
  ["6s^2", "6p^6", "6d^10", "6f^14", "", "", ""],
  ["7s^2", "7p^6", "7d^10", "7f^14", "", "", ""]
];


function tipoOrbital(valor) {
  if (valor.includes("s")) return "s";
  if (valor.includes("p")) return "p";
  if (valor.includes("d")) return "d";
  if (valor.includes("f")) return "f";
}


const contenedor = document.getElementById("contenedor");

for (let i = 0; i < matriz.length; i++) {
  for (let j = 0; j < matriz[i].length; j++) {
    const div = document.createElement("div");
    const valor = matriz[i][j];
    div.textContent = valor;
    div.classList.add("celda", tipoOrbital(valor));
    contenedor.appendChild(div);
  }
}

