

let cart = [];
let selectedCategory = "all";

// Replace with the actual Izestore WhatsApp number.
const whatsappNumber = "2340000000000";

function toggleMenu() {
  document.getElementById("nav").classList.toggle("show");
}

function toggleCart() {
  document.getElementById("cart-panel").classList.toggle("open");
}

function addToCart(name, price) {
  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      name: name,
      price: price,
      quantity: 1
    });
  }

  updateCart();
  alert(name + " added to your cart!");
}

function updateCart() {
  const container = document.getElementById("cart-items");
  const total = document.getElementById("cart-total");

  container.innerHTML = "";

  let sum = 0;
  let count = 0;

  cart.forEach((item, index) => {
    sum += item.price * item.quantity;
    count += item.quantity;

    container.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <p>₦${(item.price * item.quantity).toLocaleString()}</p>
          <small>Quantity: ${item.quantity}</small>
        </div>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  total.textContent = sum.toLocaleString();

  document.getElementById("cart-count").textContent = count;
}

function removeItem(index) {
  cart.splice(index, 1);
  updateCart();
}

function checkout() {
  if (cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  let message = "Hello Izestore! I want to order:\n\n";

  cart.forEach(item => {
    message += item.name + " x" + item.quantity +
      " - ₦" +
      (item.price * item.quantity).toLocaleString() +
      "\n";
  });

  let total = cart.reduce((sum, item) =>
    sum + item.price * item.quantity, 0);

  message += "\nTotal: ₦" + total.toLocaleString();
  message += "\n\nPlease provide payment and delivery details.";

  const url = "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

  window.open(url, "_blank");
}

function setCategory(category, button) {
  selectedCategory = category;

  document.querySelectorAll(".category-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  filterProducts();
}

function filterProducts() {
  const search = document.getElementById("search")
    .value.toLowerCase();

  const products = document.querySelectorAll(".product");

  let visible = 0;

  products.forEach(product => {
    const name = product.querySelector("h3")
      .textContent.toLowerCase();

    const category = product.dataset.category;

    const matchesSearch = name.includes(search);

    const matchesCategory =
      selectedCategory === "all" ||
      category === selectedCategory;

    if (matchesSearch && matchesCategory) {
      product.style.display = "block";
      visible++;
    } else {
      product.style.display = "none";
    }
  });

  document.getElementById("no-products").style.display =
    visible === 0 ? "block" : "none";
}
