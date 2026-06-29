const WHATSAPP = "5500000000000";
document.querySelectorAll(".reveal").forEach(el => {
  const obs = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("show")), {threshold:.12});
  obs.observe(el);
});
const menu = document.querySelector("[data-menu]");
const nav = document.querySelector("[data-nav]");
if(menu) menu.onclick=()=>nav.classList.toggle("open");

const prices = {
 "Landing Page": 890,
 "Site Institucional": 1590,
 "Catálogo Digital": 2190,
 "Loja Virtual": 3290,
 "Projeto sob medida": 4500
};
const extras = {
 "SEO local": 390,
 "Google Business Profile": 290,
 "Blog": 480,
 "Copywriting": 350,
 "Identidade visual simples": 590,
 "Hospedagem gerenciada": 240,
 "E-mail profissional": 180,
 "Manutenção mensal": 300,
 "Página extra": 180,
 "Integração avançada": 650,
 "Google Analytics": 220,
 "Search Console": 180
};
function brl(v){return v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
const form=document.querySelector("#budget-form"), total=document.querySelector("#total"), summary=document.querySelector("#summary");
function calc(){
 if(!form)return;
 let data=new FormData(form), type=data.get("tipo"), value=prices[type]||0, items=[[type,value]];
 data.getAll("extras").forEach(x=>{value+=extras[x]||0;items.push([x,extras[x]||0])});
 total.textContent=brl(value);
 summary.innerHTML=items.map(([a,b])=>`<div><span>${a}</span><strong>${brl(b)}</strong></div>`).join("");
}
if(form){
 form.addEventListener("change",calc); form.addEventListener("input",calc); calc();
 form.addEventListener("submit",e=>{
  e.preventDefault(); calc();
  let d=new FormData(form);
  let txt=`Olá, sou ${d.get("nome")}. Empresa: ${d.get("empresa")}. Cidade: ${d.get("cidade")}.\nQuero orçamento para: ${d.get("tipo")}.\nExtras: ${d.getAll("extras").join(", ") || "nenhum"}.\nEstimativa: ${total.textContent}.\nDetalhes: ${d.get("mensagem")||""}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`,"_blank");
 });
}
const contact=document.querySelector("#contact-form");
if(contact) contact.addEventListener("submit",e=>{
 e.preventDefault();
 let d=new FormData(contact);
 let txt=`Olá, sou ${d.get("nome")}. Empresa: ${d.get("empresa")}. Cidade: ${d.get("cidade")}. Mensagem: ${d.get("mensagem")}`;
 window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`,"_blank");
});
