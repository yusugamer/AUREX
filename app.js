function loadProducts() {
  const grid = document.getElementById("productGrid");
  if (!grid) return;

  let products = JSON.parse(localStorage.getItem("products") || "[]");

  grid.innerHTML = ""; // ✅ prevents duplication

  products.forEach(p => {
    grid.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
        <small>MOQ: ${p.moq}</small>

        <a href="https://wa.me/+905360294432?text=I%20want%20${p.name}" target="_blank">
          Order on WhatsApp
        </a>
      </div>
    `;
  });
}

loadProducts();