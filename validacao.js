const form = document.getElementById("meuFormulario");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    let erro = false;

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const idade = document.getElementById("idade").value;

    document.getElementById("erroNome").innerText = "";
    document.getElementById("erroEmail").innerText = "";
    document.getElementById("erroIdade").innerText = "";

    if (nome === "") {
        document.getElementById("erroNome").innerText = "Nome não pode estar vazio";
        erro = true;
    }

    if (!email.includes("@")) {
        document.getElementById("erroEmail").innerText = "Email inválido";
        erro = true;
    }

    if (idade <= 0 || idade === "") {
        document.getElementById("erroIdade").innerText = "Idade deve ser maior que 0";
        erro = true;
    }

    if (!erro) {
        alert("Formulário enviado com sucesso!");
    }
});