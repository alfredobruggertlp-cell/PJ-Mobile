// Dados dos destinos (cards). As fotos ficam na pasta /images
const destinos = [
  {
    id: 1,
    titulo: "Ouro Preto",
    categoria: "Cidades históricas",
    foto: "images/ouro-preto.jpg",
    resumo: "Centro histórico com igrejas barrocas e ladeiras de pedra.",
    descricao: "Antiga capital de Minas, Ouro Preto é Patrimônio Mundial da UNESCO e reúne igrejas, museus e casarões do período colonial.",
    info: ["Melhor época: abril a setembro", "Duração sugerida: 2 dias", "Ideal para: cultura e história"],
    local: "Ouro Preto, Minas Gerais"
  },
  {
    id: 2,
    titulo: "Tiradentes",
    categoria: "Cidades históricas",
    foto: "images/tiradentes.jpg",
    resumo: "Casarões coloniais, festivais e gastronomia charmosa.",
    descricao: "Cidade pequena e charmosa, conhecida pelos festivais de cultura e gastronomia e pelo passeio de Maria Fumaça até São João del-Rei.",
    info: ["Melhor época: o ano todo", "Duração sugerida: 1 a 2 dias", "Ideal para: casais e fim de semana"],
    local: "Tiradentes, Minas Gerais"
  },
  {
    id: 3,
    titulo: "Serra do Cipó",
    categoria: "Natureza",
    foto: "images/serra-do-cipo.jpg",
    resumo: "Trilhas, cachoeiras e paisagens de cerrado.",
    descricao: "Parque nacional com cachoeiras, trilhas e mirantes, ótimo para quem gosta de contato com a natureza.",
    info: ["Melhor época: maio a setembro", "Duração sugerida: 1 dia", "Dificuldade: moderada"],
    local: "Serra do Cipó, Minas Gerais"
  },
  {
    id: 4,
    titulo: "Capitólio",
    categoria: "Aventura",
    foto: "images/capitolio.jpg",
    resumo: "Cânions e lago para passeios de barco.",
    descricao: "Famosa pelos cânions de Furnas, a cidade oferece passeios de barco, cachoeiras e mirantes com vista para o lago.",
    info: ["Melhor época: maio a setembro", "Duração sugerida: 1 a 2 dias", "Ideal para: lazer na água"],
    local: "Capitólio, Minas Gerais"
  },
  {
    id: 5,
    titulo: "Cozinha Mineira",
    categoria: "Gastronomia",
    foto: "images/cozinha-mineira.jpg",
    resumo: "Feijão tropeiro, tutu, linguiça e pão de queijo.",
    descricao: "A culinária mineira é parte essencial da viagem: pratos de fogão a lenha, queijos artesanais e doces caseiros.",
    info: ["Pratos típicos: feijão tropeiro, tutu, frango com quiabo", "Dica: prove o queijo artesanal da região", "Faixa de preço: varia conforme o local"],
    local: "restaurante comida mineira, Minas Gerais"
  }
];

const lista = document.getElementById("lista");
const vazio = document.getElementById("vazio");
const busca = document.getElementById("busca");
const titulo = document.getElementById("titulo-secao");
const modal = document.getElementById("modal");

let categoriaAtual = "Todos";
let somenteFavoritos = false;
let favoritos = carregarFavoritos();

function carregarFavoritos() {
  try {
    return JSON.parse(localStorage.getItem("favoritos")) || [];
  } catch (e) {
    return [];
  }
}

function salvarFavoritos() {
  try {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));
  } catch (e) { /* ignora erro de armazenamento */ }
}

function alternarFavorito(id) {
  favoritos = favoritos.includes(id)
    ? favoritos.filter(f => f !== id)
    : [...favoritos, id];
  salvarFavoritos();
  renderizar();
}

function renderizar() {
  const termo = busca.value.trim().toLowerCase();
  const filtrados = destinos.filter(d =>
    (categoriaAtual === "Todos" || d.categoria === categoriaAtual) &&
    (!somenteFavoritos || favoritos.includes(d.id)) &&
    (d.titulo.toLowerCase().includes(termo) || d.resumo.toLowerCase().includes(termo))
  );

  titulo.textContent = somenteFavoritos ? "Meus favoritos" : "Destinos";
  lista.innerHTML = "";
  vazio.hidden = filtrados.length > 0;

  filtrados.forEach(d => {
    const fav = favoritos.includes(d.id);
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${d.foto}" alt="Foto de ${d.titulo}" loading="lazy" onerror="this.removeAttribute('src')">
      <div class="card-corpo">
        <div class="card-topo">
          <div>
            <h3>${d.titulo}</h3>
            <span class="selo">${d.categoria}</span>
          </div>
          <button class="fav ${fav ? "ativo" : ""}" aria-label="Favoritar ${d.titulo}">${fav ? "★" : "☆"}</button>
        </div>
        <p>${d.resumo}</p>
        <button class="botao">Ver detalhes</button>
      </div>`;
    card.querySelector(".fav").addEventListener("click", () => alternarFavorito(d.id));
    card.querySelector(".botao").addEventListener("click", () => abrirModal(d));
    lista.appendChild(card);
  });
}

function abrirModal(d) {
  document.getElementById("modal-img").src = d.foto;
  document.getElementById("modal-img").alt = "Foto de " + d.titulo;
  document.getElementById("modal-titulo").textContent = d.titulo;
  document.getElementById("modal-cat").textContent = d.categoria;
  document.getElementById("modal-desc").textContent = d.descricao;

  const ul = document.getElementById("modal-info");
  ul.innerHTML = "";
  d.info.forEach(texto => {
    const li = document.createElement("li");
    li.textContent = texto;
    ul.appendChild(li);
  });

  document.getElementById("modal-mapa").href =
    "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d.local);

  const btnFav = document.getElementById("modal-fav");
  const atualizarBotao = () => {
    btnFav.textContent = favoritos.includes(d.id) ? "★ Remover dos favoritos" : "☆ Favoritar";
  };
  atualizarBotao();
  btnFav.onclick = () => { alternarFavorito(d.id); atualizarBotao(); };

  modal.hidden = false;
}

function fecharModal() { modal.hidden = true; }

// Eventos
document.getElementById("fechar").addEventListener("click", fecharModal);
modal.addEventListener("click", e => { if (e.target === modal) fecharModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") fecharModal(); });
busca.addEventListener("input", renderizar);

document.querySelectorAll(".filtro").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");
    categoriaAtual = btn.dataset.cat;
    renderizar();
  });
});

const btnInicio = document.getElementById("btn-inicio");
const btnFavoritos = document.getElementById("btn-favoritos");
btnInicio.addEventListener("click", () => {
  somenteFavoritos = false;
  btnInicio.classList.add("ativo");
  btnFavoritos.classList.remove("ativo");
  renderizar();
});
btnFavoritos.addEventListener("click", () => {
  somenteFavoritos = true;
  btnFavoritos.classList.add("ativo");
  btnInicio.classList.remove("ativo");
  renderizar();
});

renderizar();

// Registro do service worker (PWA)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(err =>
      console.log("Falha ao registrar o service worker:", err)
    );
  });
}
