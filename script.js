function entrar() {
  let senha = document.getElementById("senha").value;

  if (senha === "skokka") {
    document.getElementById("login").style.display = "none";
    document.getElementById("site").style.display = "block";
  } else {
    document.getElementById("erro").innerText = "Senha errada!";
  }
}

// copiar número
function copiarNumero() {
  navigator.clipboard.writeText("(91) 99999-9999");
  alert("Número copiado!");
}