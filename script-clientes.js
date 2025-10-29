document.addEventListener("DOMContentLoaded", function () {
  let listaClientes = document.getElementById("lista-clientes");
  let modal = document.getElementById("modal-cliente");
  let modalDetalhes = document.getElementById("modal-detalhes");
  let btnFechar = document.getElementById("modal-fechar");

  let clientes = JSON.parse(localStorage.getItem("clientes")) || [];

  if (clientes.length === 0) {
    listaClientes.innerHTML = "<p>Nenhum cliente cadastrado ainda.</p>";
    return;
  }

  clientes.forEach(function (cliente, i) {
    let card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
            <h3>${cliente.animal}</h3>
            <p>Data: ${formatarData(cliente.data)}</p>
        `;

    card.addEventListener("click", function () {
      modal.style.display = "flex";

      modalDetalhes.innerHTML = `
                <p><strong>Tutor:</strong> ${cliente.tutor}</p>
                <p><strong>Telefone:</strong> ${cliente.telefone}</p>
                <p><strong>Endereço:</strong> ${cliente.endereco}</p>
                <hr>
                <p><strong>Animal:</strong> ${cliente.animal}</p>
                <p><strong>Idade:</strong> ${cliente.idade}</p>
                <p><strong>Porte:</strong> ${cliente.porte}</p>
                <hr>
                <p><strong>Data Atendimento:</strong> ${formatarData(
                  cliente.data
                )}</p>

                <button id="btn-excluir" class="btn-excluir">Excluir Cliente</button>
            `;

      document.getElementById("btn-excluir").onclick = function () {
        if (confirm("Tem certeza que deseja excluir?")) {
          clientes.splice(i, 1);
          localStorage.setItem("clientes", JSON.stringify(clientes));
          location.reload();
        }
      };
    });

    listaClientes.appendChild(card);
  });

  btnFechar.addEventListener("click", function () {
    modal.style.display = "none";
  });

  window.addEventListener("click", function (e) {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });

  function formatarData(data) {
    let p = data.split("-");
    return p[2] + "/" + p[1] + "/" + p[0];
  }
});
