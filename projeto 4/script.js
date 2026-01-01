const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let conta = "";

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const valor = btn.innerText;

    if (valor === "C") {
      conta = "";
      display.value = "";
    } 
    else if (valor === "=") {
      try {
        conta = eval(conta);
        display.value = conta;
      } catch {
        display.value = "Erro";
        conta = "";
      }
    } 
    else {
      conta += valor;
      display.value = conta;
    }
  });
});
