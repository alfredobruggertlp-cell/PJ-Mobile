const CACHE_NAME = "rota-mineira-v1";

const ARQUIVOS = [
  "./",
  "./index.html",
  "./style.css",
  "./script.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/ouro-preto.jpg",
  "./images/tiradentes.jpg",
  "./images/serra-do-cipo.jpg",
  "./images/capitolio.jpg",
  "./images/cozinha-mineira.jpg"
];

// Instalação: guarda os arquivos no cache (um a um, para não falhar se faltar algum)
self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      Promise.all(ARQUIVOS.map(url => cache.add(url).catch(() => null)))
    )
  );
  self.skipWaiting();
});

// Ativação: remove caches antigos
self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(chaves =>
      Promise.all(chaves.filter(c => c !== CACHE_NAME).map(c => caches.delete(c)))
    )
  );
  self.clients.claim();
});

// Requisições: usa o cache primeiro e a rede como alternativa
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then(resposta => {
      return resposta || fetch(event.request).catch(() => caches.match("./index.html"));
    })
  );
});
