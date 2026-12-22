
// ==========================================
// ELECTROMART - MAIN JAVASCRIPT
// ==========================================

const $ = (selector) => document.querySelector(selector);

const money = (amount) =>
  "Rs. " + Number(amount).toLocaleString("en-PK");

// ==========================================
// PRODUCT DATA
// ==========================================

const products = [
  { id: 1, name: "iPhone 15", category: "Phones", price: 219000, image: "iphone-15.webp" },
  { id: 2, name: "Samsung Galaxy S24 Ultra", category: "Phones", price: 289000, image: "galaxy-s24-ultra.webp" },
  { id: 3, name: "Google Pixel 8", category: "Phones", price: 159000, image: "pixel-8.webp" },
  { id: 4, name: "OnePlus 12", category: "Phones", price: 185000, image: "oneplus-12.webp" },
  { id: 5, name: "Vivo V30", category: "Phones", price: 115000, image: "vivo-v30.webp" },
  { id: 6, name: "Xiaomi 14", category: "Phones", price: 199000, image: "xiaomi-14.webp" },

  { id: 7, name: "MacBook Air", category: "Laptops", price: 249000, image: "macbook-air.webp" },
  { id: 8, name: "Dell Inspiron", category: "Laptops", price: 155000, image: "dell-inspiron.webp" },
  { id: 9, name: "MSI Gaming Laptop", category: "Laptops", price: 285000, image: "msi-gaming-laptop.webp" },
  { id: 10, name: "HP Pavilion", category: "Laptops", price: 145000, image: "hp-pavilion.webp" },
  { id: 11, name: "ASUS ROG Laptop", category: "Laptops", price: 320000, image: "asus-rog-laptop.webp" },
  { id: 12, name: "Lenovo IdeaPad", category: "Laptops", price: 135000, image: "lenovo-ideapad.webp" },

  { id: 13, name: "Aura Pro", category: "Audio", price: 14999, image: "aura-pro.webp" },
  { id: 14, name: "Sony Wireless Headphones", category: "Audio", price: 12500, image: "sony-wireless-headphones.webp" },
  { id: 15, name: "Air Mini Earbuds", category: "Audio", price: 6500, image: "air-mini-earbuds.webp" },
  { id: 16, name: "JBL Wireless Headphones", category: "Audio", price: 9500, image: "jbl-wireless-headphones.webp" },
  { id: 17, name: "HyperX Gaming Headset", category: "Audio", price: 18000, image: "hyperx-gaming-headset.webp" },
  { id: 18, name: "Galaxy Buds", category: "Audio", price: 14500, image: "galaxy-buds.webp" },

  { id: 19, name: "Pulse RGB Mouse", category: "Accessories", price: 4500, image: "pulse-rgb-mouse.webp" },
  { id: 20, name: "Logitech Wireless Mouse", category: "Accessories", price: 3200, image: "logitech-wireless-mouse.webp" },
  { id: 21, name: "Logitech Ergonomic Mouse", category: "Accessories", price: 5500, image: "logitech-ergonomic-mouse.webp" },
  { id: 22, name: "Blue Wireless Mouse", category: "Accessories", price: 2500, image: "blue-wireless-mouse.webp" },
  { id: 23, name: "Razer Gaming Mouse", category: "Accessories", price: 8900, image: "razer-gaming-mouse.webp" },
  { id: 24, name: "Red Travel Mouse", category: "Accessories", price: 2200, image: "red-travel-mouse.webp" },

  { id: 25, name: "Prism K68 Keyboard", category: "Accessories", price: 8500, image: "prism-k68.webp" },
  { id: 26, name: "Classic Full Size Keyboard", category: "Accessories", price: 3500, image: "classic-full-size-keyboard.webp" },
  { id: 27, name: "Slim Wireless Keyboard", category: "Accessories", price: 4200, image: "slim-wireless-keyboard.webp" },
  { id: 28, name: "RGB Gaming Keyboard", category: "Accessories", price: 7500, image: "rgb-gaming-keyboard.webp" },
  { id: 29, name: "Retro Compact Keyboard", category: "Accessories", price: 6000, image: "retro-compact-keyboard.webp" },
  { id: 30, name: "Blue Mechanical Keyboard", category: "Accessories", price: 9200, image: "blue-mechanical-keyboard.webp" },

  { id: 31, name: "Vortex Gaming PC", category: "Gaming", price: 249000, image: "vortex-gaming-pc.webp" },
  { id: 32, name: "Frost Gaming PC", category: "Gaming", price: 225000, image: "frost-gaming-pc.webp" },
  { id: 33, name: "DualSense Controller", category: "Gaming", price: 18500, image: "dualsense-controller.webp" },
  { id: 34, name: "Xbox Wireless Controller", category: "Gaming", price: 16500, image: "xbox-wireless-controller.webp" },
  { id: 35, name: "ROG Gaming Monitor", category: "Gaming", price: 85000, image: "rog-gaming-monitor.webp" },
  { id: 36, name: "Echo Gaming Headset", category: "Gaming", price: 12000, image: "echo-gaming-headset.webp" }
];

// ==========================================
// SHOPPING CART
// ==========================================

let cart = JSON.parse(localStorage.getItem("electromartCart")) || [];

function saveCart() {
  localStorage.setItem("electromartCart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const count = $("#count");

  if (count) {
    count.textContent = cart.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
}

function addToCart(id) {
  const product = products.find((item) => item.id === id);

  if (!product) return;

  const existing = cart.find((item) => item.id === id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }

  saveCart();
  showToast(product.name + " added to cart");
}

function removeFromCart(id) {
  cart = cart.filter((item) => item.id !== id);
  saveCart();
  showCart();
}

function changeQuantity(id, amount) {
  const item = cart.find((product) => product.id === id);

  if (!item) return;

  item.quantity += amount;

  if (item.quantity <= 0) {
    removeFromCart(id);
    return;
  }

  saveCart();
  showCart();
}

function showCart() {
  if (cart.length === 0) {
    alert("Your shopping cart is empty.");
    return;
  }

  let message = "YOUR ELECTROMART CART\n\n";

  cart.forEach((item) => {
    message +=
      item.name +
      " x " +
      item.quantity +
      " = " +
      money(item.price * item.quantity) +
      "\n";
  });

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  message += "\nSubtotal: " + money(subtotal);

  if (confirm(message + "\n\nContinue to checkout?")) {
    const items = encodeURIComponent(JSON.stringify(cart));
    window.location.href = "form.html?items=" + items;
  }
}

// ==========================================
// PRODUCT DISPLAY
// ==========================================

function renderProducts(list = products) {
  const container = $("#products");

  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = "<p>No products found.</p>";
    return;
  }

  container.innerHTML = list.map((product) => `
    <article class="product-card">
      <img
        src="images/${product.image}"
        alt="${product.name}"
        loading="lazy"
      >

      <div class="product-info">
        <h3>${product.name}</h3>
        <p class="category">${product.category}</p>
        <strong>${money(product.price)}</strong>

        <button
          type="button"
          onclick="addToCart(${product.id})"
        >
          Add to Cart
        </button>
      </div>
    </article>
  `).join("");
}

// ==========================================
// SEARCH, FILTER AND SORT
// ==========================================

function setupProducts() {
  const search = $("#search");
  const sort = $("#sort");
  const title = $("#title");
  const reset = $("#reset");
  const tiles = $("#tiles");

  let selectedCategory = "All";

  function updateProducts() {
    let filtered = [...products];

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (search) {
      const query = search.value.toLowerCase().trim();

      filtered = filtered.filter((product) =>
        product.name.toLowerCase().includes(query)
      );
    }

    if (sort) {
      if (sort.value === "low") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sort.value === "high") {
        filtered.sort((a, b) => b.price - a.price);
      } else if (sort.value === "name") {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      }
    }

    if (title) {
      title.textContent =
        selectedCategory === "All"
          ? "All Products"
          : selectedCategory;
    }

    renderProducts(filtered);
  }

  if (search) {
    search.addEventListener("input", updateProducts);
  }

  if (sort) {
    sort.addEventListener("change", updateProducts);
  }

  if (tiles) {
    tiles.addEventListener("click", (event) => {
      const button = event.target.closest("[data-category]");

      if (!button) return;

      selectedCategory = button.dataset.category;
      updateProducts();
    });
  }

  if (reset) {
    reset.addEventListener("click", () => {
      selectedCategory = "All";

      if (search) search.value = "";
      if (sort) sort.value = "";

      updateProducts();
    });
  }

  updateProducts();
}

// ==========================================
// TOAST MESSAGE
// ==========================================

function showToast(message) {
  const toast = $("#toast");

  if (!toast) {
    alert(message);
    return;
  }

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

// ==========================================
// BUY NOW BUTTON
// ==========================================

function buyNow(id) {
  const product = products.find((item) => item.id === id);

  if (!product) return;

  const selectedItem = [{
    id: product.id,
    name: product.name,
    price: product.price,
    image: product.image,
    quantity: 1
  }];

  const items = encodeURIComponent(JSON.stringify(selectedItem));

  window.location.href = "form.html?items=" + items;
}

// ==========================================
// CHECKOUT AND ORDER FORM
// ==========================================

function setupCheckout() {
  const orderForm = $("#order");

  if (!orderForm) return;

  orderForm.hidden = false;

  const params = new URLSearchParams(window.location.search);
  let orderItems = [];

  try {
    const savedItems = params.get("items");

    if (savedItems) {
      orderItems = JSON.parse(savedItems);
    } else if (params.has("product")) {
      const product = products[0];

      orderItems = [{
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      }];
    }
  } catch (error) {
    console.error("Unable to read cart items:", error);
    orderItems = [];
  }

  const itemsBox = $("#items");
  const shipping = $("#shipping");
  const totals = $("#totals");
  const result = $("#result");

  if (!Array.isArray(orderItems) || orderItems.length === 0) {
    orderForm.hidden = true;

    if (result) {
      result.textContent = "Your cart is empty. Please add products first.";
    }

    return;
  }

  const subtotal = orderItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  function updateOrder() {
    const delivery = Number(shipping?.value || 200);
    const total = subtotal + delivery;

    if (itemsBox) {
      itemsBox.innerHTML = orderItems.map((item) => `
        <div class="order-item">
          <span>${item.name} x ${item.quantity}</span>
          <strong>${money(item.price * item.quantity)}</strong>
        </div>
      `).join("");
    }

    if (totals) {
      totals.innerHTML = `
        <p>Subtotal: ${money(subtotal)}</p>
        <p>Delivery: ${money(delivery)}</p>
        <h3>Total: ${money(total)}</h3>
      `;
    }

    return { delivery, total };
  }

  if (shipping) {
    shipping.addEventListener("change", updateOrder);
  }

  updateOrder();

  orderForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = orderForm.querySelector('[name="name"]')?.value.trim();
    const phone = orderForm.querySelector('[name="phone"]')?.value.trim();
    const email = orderForm.querySelector('[name="email"]')?.value.trim();
    const address = orderForm.querySelector('[name="address"]')?.value.trim();
    const city = orderForm.querySelector('[name="city"]')?.value.trim();
    const region = orderForm.querySelector('[name="region"]')?.value.trim();
    const postcode = orderForm.querySelector('[name="postcode"]')?.value.trim();
    const notes = orderForm.querySelector('[name="notes"]')?.value.trim();

    if (!name || !phone || !address || !city || !region) {
      alert("Please fill in all required fields.");
      return;
    }

    const { delivery, total } = updateOrder();

    let message = "ELECTROMART - NEW ORDER\n\n";

    message += "Customer: " + name + "\n";
    message += "Phone: " + phone + "\n";
    message += "Email: " + (email || "Not provided") + "\n";
    message += "Address: " + address + "\n";
    message += "City: " + city + "\n";
    message += "Region: " + region + "\n";
    message += "Postcode: " + (postcode || "Not provided") + "\n\n";

    message += "ORDER DETAILS\n";

    orderItems.forEach((item) => {
      message +=
        item.name +
        " x " +
        item.quantity +
        " = " +
        money(item.price * item.quantity) +
        "\n";
    });

    message += "\nSubtotal: " + money(subtotal);
    message += "\nDelivery: " + money(delivery);
    message += "\nTotal: " + money(total);
    message += "\nPayment: Cash on Delivery";
    message += "\nNotes: " + (notes || "None");

    if (result) {
      result.textContent =
        "Your order message is ready. Choose WhatsApp or email to send it.";
    }

    const whatsappNumber = "923006125396";
    const emailAddress = "electromartofficial@gmail.com";

    const whatsappLink =
      "https://wa.me/" +
      whatsappNumber +
      "?text=" +
      encodeURIComponent(message);

    const emailLink =
      "mailto:" +
      emailAddress +
      "?subject=" +
      encodeURIComponent("New ElectroMart Order") +
      "&body=" +
      encodeURIComponent(message);

    if (confirm("Press OK to send your order through WhatsApp. Press Cancel for email.")) {
      window.open(whatsappLink, "_blank");
    } else {
      window.location.href = emailLink;
    }
  });
}

// ==========================================
// FAQ SEARCH
// ==========================================

function setupFAQs() {
  const search = $("#find");
  const questions = document.querySelectorAll("details");
  const none = $("#none");

  if (!search) return;

  function filterFAQs() {
    const query = search.value.toLowerCase().trim();
    let visible = 0;

    questions.forEach((question) => {
      const matches = question.textContent.toLowerCase().includes(query);

      question.hidden = !matches;

      if (matches) visible++;
    });

    if (none) {
      none.hidden = visible !== 0;
    }
  }

  search.addEventListener("input", filterFAQs);
  filterFAQs();
}


document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  setupProducts();
  setupCheckout();
  setupFAQs();
});
```
