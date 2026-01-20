const lampada = document.getElementById("lampada");
const botao_ligar = document.getElementById("botao_ligar");
const botao_desligar = document.getElementById("botao_desligar");

function verificar_lampada(){
    return lampada.src.indexOf('quebrada') > -1;
}

function quebrar_lampada() {
  lampada.src = "./src/img/quebrada.jpg";
}

function ligar_lampada() {
  if (!verificar_lampada()) {
    lampada.src = "./src/img/ligada.jpg";
  }
}

function desligar_lampada() {
  if (!verificar_lampada()) {
    lampada.src = "./src/img/desligada.jpg";
  }
}

lampada.addEventListener("dblclick", quebrar_lampada);
lampada.addEventListener("mouseover", ligar_lampada);
lampada.addEventListener("mouseleave", desligar_lampada);
botao_ligar.addEventListener("click", ligar_lampada);
botao_desligar.addEventListener("click", desligar_lampada);
