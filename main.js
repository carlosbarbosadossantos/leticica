// Troque pelo número real, com DDI e DDD, só dígitos (ex.: 5519999999999)
const WHATSAPP = "5500000000000";

const btn = document.querySelector(".menu-btn"), menu = document.getElementById("menu");
btn.addEventListener("click", () => {
  const open = menu.classList.toggle("aberto");
  btn.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => {
  if (e.target.tagName === "A") { menu.classList.remove("aberto"); btn.setAttribute("aria-expanded", false); }
});

const box = document.getElementById("lightbox"), big = box.querySelector("img");
document.querySelectorAll(".grade button").forEach(b => b.addEventListener("click", () => {
  const im = b.querySelector("img"); big.src = im.src; big.alt = im.alt; box.showModal();
}));
box.addEventListener("click", e => { if (e.target !== big) box.close(); });

document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, nome = f.nome.value.trim(), msg = f.msg.value.trim();
  document.getElementById("erro").hidden = !!(nome && msg);
  if (!nome || !msg) return;
  const txt = `Olá, Letícia! Sou ${nome}. Imóvel: ${f.imovel.value}. ${msg}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, "_blank", "noopener");
});

document.getElementById("ano").textContent = new Date().getFullYear();
