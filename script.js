const zap = t => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(t)}`;
const abrir = a => { a.target = "_blank"; a.rel = "noopener"; };
document.querySelectorAll("[data-zap]").forEach(a => { a.href = zap(a.dataset.zap); abrir(a); });

// Casa da logo: escolha do problema
const COMODOS = {
  eletrica: ["elétrica", ["Tomadas e interruptores", "Chuveiro e fio terra", "Instalação completa da fiação da casa", "Quadro, disjuntor e iluminação"]],
  internet: ["internet, Wi-Fi ou câmeras", ["Roteador e Wi-Fi fraco", "Câmeras Wi-Fi e IP", "Interfone e cerca elétrica"]],
  informatica: ["informática ou TV", ["Computador ou notebook lento", "Instalação e manutenção de PC", "TV e TV a cabo"]],
  reparos: ["montagem ou pequenos reparos", ["Montagem de pequenos móveis", "Portas e dobradiças", "Fixações e acessórios"]]
};
const botoes = document.querySelectorAll(".comodos button");
function escolher(c) {
  botoes.forEach(b => b.setAttribute("aria-pressed", b.dataset.c === c));
  document.getElementById("lista").innerHTML = COMODOS[c][1].map(i => `<li>${i}</li>`).join("");
  const a = document.getElementById("zapComodo");
  a.href = zap(`Olá! Vim pelo site e preciso de ajuda com ${COMODOS[c][0]}.`); abrir(a);
}
botoes.forEach(b => b.onclick = () => escolher(b.dataset.c));
escolher("eletrica");

// Vídeos. Para adicionar um novo: copie o código do link (instagram.com/reel/CÓDIGO/)
const SERIES = [
  ["Troca de ventilador de teto", ["DhlxDYVCDAo","Dhn1tgSCoX4"]],
  ["Recuperação de iluminação após furto", ["DhG3DY8i4Ed","DhI6_BLipRF","DhLMbUdi-4a","DhNwg_hiZyJ"]],
  ["Interfone instalado na casa nova", ["DgiCWAqClRp","DgkxznpCM5_","DgnU50tCtsR","Dgp0QJGx_Du","DgumQN_CU0v"]],
  ["Conserto de cerca elétrica", ["DgGbPRPMRqB","DgGl0e5sVpa","DgGrmXOsdWI","DgGtu8ls3NT"]],
  ["Fios cortados por maritaca", ["DgPqK-UiZyD","DgQ3mAOCIIb","DgSha3TCyi5","DgVFZLQCNrG"]],
  ["Retirada de interfone", ["DgdTZ5BCqOn","DgfY9Q2iGWm"]]
];
const SOLTOS = [
  ["DhBTkEPCut_","Troca de quadro elétrico com DPS","Elétrica"],
  ["DhQHpjrCgvb","Fio terra para os chuveiros","Elétrica"],
  ["Dg2hGmSCCL4","Instalação de câmera Wi-Fi","Câmeras"],
  ["DfDEOPjiESc","Montagem de móveis","Móveis e reparos"],
  ["DgxQdh-CiCl","Emergência: cabo do chuveiro derretendo","Elétrica"],
  ["DfaMCQkiV_t","Infraestrutura e câmeras IP","Câmeras"],
  ["De4Nz_wiFTs","Portas alinhadas e dobradiças novas","Móveis e reparos"],
  ["DeuqsdGCdZK","Interruptor inteligente","Elétrica"],
  ["DfmcSvmCrzX","Divisória em armário de cozinha","Móveis e reparos"],
  ["Ddq8ZUvB9Yg","Saboneteira no banheiro","Móveis e reparos"],
  ["DdosG8DBfO7","Manutenção de luminária em salão","Elétrica"],
  ["DehABwmRUgZ","Luminárias externas","Elétrica"],
  ["Dg1CimZOdSB","Dica: chuveiro desarmando o disjuntor","Dicas"],
  ["Dg8QNSvvDcr","Dica: choque no registro do chuveiro","Dicas"],
  ["Ddv_C-CBTtH","Dica: tomada esquentando","Dicas"],
  ["Df5eZV_iKJQ","Dica: nunca force um disjuntor","Dicas"]
];
const url = c => `https://www.instagram.com/reel/${c}/`;
function cartao(titulo, codigo) {
  const d = document.createElement("article");
  d.className = "video";
  d.innerHTML = `<h4>${titulo}</h4><div class="partes"></div><iframe title="${titulo}" loading="lazy" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen src="${url(codigo)}embed/"></iframe><a class="ig" target="_blank" rel="noopener" href="${url(codigo)}">Abrir no Instagram</a>`;
  return d;
}
SERIES.forEach(([titulo, partes]) => {
  const d = cartao(titulo, partes[0]), barra = d.querySelector(".partes");
  partes.forEach((c, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.textContent = i === partes.length - 1 ? "Final" : `Parte ${i + 1}`;
    b.setAttribute("aria-pressed", i === 0);
    b.onclick = () => {
      barra.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", x === b));
      d.querySelector("iframe").src = url(c) + "embed/"; d.querySelector(".ig").href = url(c);
    };
    barra.append(b);
  });
  document.getElementById("series").append(d);
});
let filtro = "Todos", limite = 6;
const grade = document.getElementById("soltos"), mais = document.getElementById("mais");
const cartoes = SOLTOS.map(([c, t, cat]) => { const d = cartao(t, c); d.querySelector(".partes").remove(); return [cat, d]; });
function mostrar() {
  const lista = cartoes.filter(([cat]) => filtro === "Todos" || cat === filtro);
  grade.replaceChildren(...lista.slice(0, limite).map(x => x[1]));
  mais.hidden = lista.length <= limite;
}
["Todos","Elétrica","Câmeras","Móveis e reparos","Dicas"].forEach(n => {
  const b = document.createElement("button");
  b.type = "button"; b.textContent = n; b.setAttribute("aria-pressed", n === filtro);
  b.onclick = () => { filtro = n; limite = 6; document.querySelectorAll("#filtros button").forEach(x => x.setAttribute("aria-pressed", x === b)); mostrar(); };
  document.getElementById("filtros").append(b);
});
mais.onclick = () => { limite += 6; mostrar(); };
mostrar();

document.getElementById("form").onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target));
  location.href = zap(`Olá! Sou ${f.nome}, de ${f.bairro}.\nServiço: ${f.servico}\n${f.problema}`);
};

if (CONFIG.googleAvaliar) {
  const a = document.createElement("a");
  a.className = "btn linha-escura"; a.textContent = "Avalie a gente no Google"; a.href = CONFIG.googleAvaliar; abrir(a);
  document.getElementById("google").append(a);
}

// Blocos surgem conforme a página rola
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const olho = new IntersectionObserver(itens => {
    let n = 0;
    itens.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.style.setProperty("--atraso", `${n++ * 0.09}s`);
      target.classList.add("aberto");
      olho.unobserve(target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  const preparar = () => document.querySelectorAll("section:not(.hero) h2, section:not(.hero) h3:not(li h3, article h3), section:not(.hero) > p, .servicos article, .video, .passos li, .regiao > *, #form, details").forEach(el => {
    if (el.classList.contains("surge")) return;
    el.classList.add("surge"); olho.observe(el);
  });
  preparar();
  // vídeos trocados pelo filtro ou por "Mostrar mais"
  new MutationObserver(preparar).observe(document.getElementById("soltos"), { childList: true });
}
