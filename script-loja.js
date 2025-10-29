document.addEventListener("DOMContentLoaded", () => {
    const lista = document.getElementById("lista-produtos");
  
    const produtos = [
      { nome: "Ração Golden Special Cães Adultos", imagem: "prod1.png", valor: 149.9 },
      { nome: "Ração Golden Gatos Castrados Frango", imagem: "prod2.png", valor: 29.9 },
      { nome: "Ração GranPlus Choice Gatos Adultos", imagem: "prod3.png", valor: 138.9 },
      { nome: "Ração Golden Gatos Castrados Salmão", imagem: "prod4.png", valor: 29.9 },
      { nome: "Ração Golden Formula Cães Pequenos", imagem: "prod5.png", valor: 20.9 },
      { nome: "Ração Golden Formula Cães Adultos", imagem: "prod6.png", valor: 120.9 },
      { nome: "Ração GranPlus Better Cães Pequenos", imagem: "prod7.png", valor: 80.9 },
      { nome: "Ração Golden Cães Pequenos Castrados", imagem: "prod8.png", valor: 130.9 }
    ];
  
    produtos.forEach((p) => {
      const card = document.createElement("div");
      card.className = "card";
  
      card.innerHTML = `
        <img src="${p.imagem}" alt="${p.nome}">
        <h3>${p.nome}</h3>
        <p class="preco">R$ ${p.valor.toFixed(2).replace(".", ",")}</p>
      `;
  
      card.onclick = () => {
        const carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
        carrinho.push(p);
        localStorage.setItem("carrinho", JSON.stringify(carrinho));
        alert("Produto adicionado ao carrinho.");
      };
  
      lista.appendChild(card);
    });
  });
  