document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-cadastro");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const tutor = document.getElementById("tutor-nome").value.trim();
    const tel = document.getElementById("tutor-telefone").value.trim();
    const end = document.getElementById("tutor-endereco").value.trim();
    const animal = document.getElementById("animal-nome").value.trim();
    const idade = document.getElementById("animal-idade").value.trim();
    const porte = document.getElementById("animal-porte").value;
    const data = document.getElementById("data-atendimento").value;

    if (!tutor || !tel || !animal || !data) {
      alert("Preencha todos os campos obrigatórios.");
      return;
    }

    const obj = {
      tutor,
      telefone: tel,
      endereco: end,
      animal,
      idade: idade || "Não informado",
      porte,
      data,
    };

    const lista = JSON.parse(localStorage.getItem("clientes")) || [];
    lista.push(obj);
    localStorage.setItem("clientes", JSON.stringify(lista));

    alert("Atendimento cadastrado com sucesso.");
    form.reset();
    location.href = "clientes.html";
  });
});
