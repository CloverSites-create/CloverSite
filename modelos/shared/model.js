const config = window.CLOVER_CONFIG || { whatsapp: "5500000000000" };
document.querySelectorAll("[data-demo-cta]").forEach((link) => {
  const model = document.body.dataset.model || "este modelo";
  const message = `Olá! Vi o modelo ${model} no site da Clover e quero um site parecido para minha empresa.`;
  link.href = `https://wa.me/${config.whatsapp}?text=${encodeURIComponent(message)}`;
  link.target = "_blank";
  link.rel = "noopener";
});
