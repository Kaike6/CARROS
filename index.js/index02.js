// ===============================
// MENU HAMBÚRGUER (MOBILE)
// ===============================
const btnMenu = document.querySelector("#btnMenu");
const menu = document.querySelector(".menu ul");

btnMenu.addEventListener("click", () => {
  menu.classList.toggle("ativo");
});

// ===============================
// LOGIN (ABRIR / FECHAR)
// ===============================
const btnLogin = document.querySelector("#btnLogin");
const boxLogin = document.querySelector("#boxLogin");
const btnSair = document.querySelector("#btnSair");

btnLogin.addEventListener("click", (e) => {
  e.preventDefault();
  boxLogin.classList.toggle("ativo");
});

btnSair.addEventListener("click", ()=>{
  boxLogin.classList.remove("ativo");
})

// ===============================
// COMPRAS (MENU)
// ===============================
const btnMenuCompras = document.querySelector("#crp");
const listaCompras = document.querySelector("#listaCompras");

listaCompras.style.display = "none";

btnMenuCompras.addEventListener("click", (e) => {
  e.preventDefault();
  listaCompras.style.display =
    listaCompras.style.display === "none" ? "block" : "none";
});

// ===============================
// BOTÕES DE COMPRAR
// ===============================
const botoesComprar = document.querySelectorAll(".btnComprar");

botoesComprar.forEach((botao) => {
  botao.addEventListener("click", () => {
    alert("Comprado com sucesso!");

    const nome = botao.getAttribute("data-carro");
    const ano = botao.getAttribute("data-ano");
    const preco = botao.getAttribute("data-preco");

    if (!nome || !ano || !preco) {
      console.error("Erro: atributos data-* faltando");
      return;
    }

    const novoItem = document.createElement("p");
    novoItem.style.color = "black";
    novoItem.style.padding = "5px";
    novoItem.innerText = `🚗 ${nome} | Ano: ${ano} | ${preco}`;

    listaCompras.appendChild(novoItem);
    listaCompras.style.display = "block";
  });
});

const btnU = document.getElementById("btnUnico");
btnU.addEventListener("click", () => {
  const NOME = document.getElementById("nome").value;
  const EMAIL = document.getElementById("email").value;
    if (NOME === "" || EMAIL === "") {
    alert("Campos vazios, preencha tudo");
    return;
  }
  if (!EMAIL.includes("@") || !EMAIL.includes(".")) {
    alert("Email inválido");
    return;
  }

  alert("parabens "+NOME+" o cadastro foi salvo com sucesso!");
});

const btnA = document.getElementById("btnUnico")
btnA.addEventListener("click", ()=> {
const SENHA = document.getElementById("senha").value
if(SENHA === ""){
  alert("campo vazio")
  return
  }
  if(SENHA.length >6){
    alert("a senha deve ter ate 6 caracteres")
    return
    
  }
  })
