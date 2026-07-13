const CFG = window.CLOVER_CONFIG || {};
const nav = document.querySelector("[data-nav]");
const menu = document.querySelector("[data-menu]");
if (menu && nav) menu.addEventListener("click", () => nav.classList.toggle("open"));

document.querySelectorAll(".reveal").forEach((el) => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: .1 });
  observer.observe(el);
});

document.querySelectorAll("[data-whatsapp]").forEach((link) => {
  const text = link.dataset.message || "Olá! Quero falar com a Clover Sites.";
  link.href = `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(text)}`;
  link.target = "_blank";
  link.rel = "noopener";
});

const prices = {
  "Landing Page": 890,
  "Site Institucional": 1590,
  "Catálogo Digital": 2190,
  "Loja Virtual": 3290,
  "Projeto sob medida": 4500
};
const extraPrices = {
  "SEO local": 390,
  "Google Business Profile": 290,
  "Blog": 480,
  "Textos profissionais": 350,
  "Identidade visual simples": 590,
  "Hospedagem gerenciada": 240,
  "E-mail profissional": 180,
  "Manutenção mensal": 300,
  "Google Analytics": 220,
  "Search Console": 180,
  "Página adicional": 180,
  "Integração avançada": 650
};
const brl = (value) => value.toLocaleString("pt-BR", { style:"currency", currency:"BRL" });
const budget = document.querySelector("#budget-form");
const total = document.querySelector("#total");
const summary = document.querySelector("#summary");

function updateBudget(){
  if (!budget) return;
  const data = new FormData(budget);
  const type = data.get("tipo");
  let value = prices[type] || 0;
  const items = [[type, value]];
  data.getAll("extras").forEach((item) => {
    const price = extraPrices[item] || 0;
    value += price;
    items.push([item, price]);
  });
  total.textContent = brl(value);
  summary.innerHTML = items.map(([name, price]) =>
    `<div><span>${name}</span><strong>${brl(price)}</strong></div>`
  ).join("");
}
if (budget){
  budget.addEventListener("change", updateBudget);
  budget.addEventListener("input", updateBudget);
  updateBudget();
  budget.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(budget);
    const message = [
      `Olá, sou ${data.get("nome")}.`,
      `Empresa: ${data.get("empresa")}.`,
      `Cidade: ${data.get("cidade")}.`,
      `Projeto: ${data.get("tipo")}.`,
      `Extras: ${data.getAll("extras").join(", ") || "nenhum"}.`,
      `Estimativa: ${total.textContent}.`,
      `Detalhes: ${data.get("mensagem") || "não informado"}.`
    ].join("\\n");
    window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  });
}

const contact = document.querySelector("#contact-form");
if (contact){
  contact.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(contact);
    const message = `Olá, sou ${data.get("nome")}. Empresa: ${data.get("empresa")}. Cidade: ${data.get("cidade")}. Mensagem: ${data.get("mensagem")}.`;
    window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(message)}`, "_blank");
  });
}
