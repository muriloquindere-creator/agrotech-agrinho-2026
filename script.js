const botao = document.querySelector("#botaoMensagem");
const mensagem = document.querySelector("#mensagem");

botao.addEventListener("click", () => {
  mensagem.textContent = "AgroTech é usar tecnologia para melhorar a vida no campo.";
});
