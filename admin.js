function addProduct() {
  let products = JSON.parse(localStorage.getItem("products") || "[]");

  products.push({
    id: Date.now(),
    name: document.getElementById("name").value,
    desc: document.getElementById("desc").value,
    moq: document.getElementById("moq").value
  });

  localStorage.setItem("products", JSON.stringify(products));

  alert("Product added!");
}

function clearAll() {
  localStorage.removeItem("products");
  alert("All products deleted");
}