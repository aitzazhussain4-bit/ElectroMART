const products = [
  ["iPhone 15", "Phones", "128 GB · OLED display", 219000, 239000],
  ["Galaxy S24 Ultra", "Phones", "256 GB · AMOLED", 289000, 319000],
  ["Pixel 8", "Phones", "128 GB · AI camera", 139000],
  ["OnePlus 12", "Phones", "256 GB · Fast charging", 169000],
  ["Vivo V30", "Phones", "256 GB · Portrait camera", 89900],
  ["Xiaomi 14", "Phones", "256 GB · Flagship chipset", 159900],

  ["MacBook Air", "Laptops", "M-series · 256 GB SSD", 249000, 269000],
  ["Dell Inspiron", "Laptops", "Core i5 · 8 GB RAM", 129000],
  ["MSI Gaming Laptop", "Laptops", "RTX graphics · 16 GB RAM", 279000],
  ["HP Pavilion", "Laptops", "Core i5 · 512 GB SSD", 145000, 159000],
  ["ASUS ROG Laptop", "Laptops", "RTX graphics · 16 GB RAM", 329000],
  ["Lenovo IdeaPad", "Laptops", "Ryzen 5 · 512 GB SSD", 119000],

  ["Aura Pro", "Headphones", "Wireless · Noise cancelling", 14999, 19999],
  ["Sony Wireless Headphones", "Headphones", "Bluetooth · Over-ear", 34900],
  ["Air Mini Earbuds", "Headphones", "Wireless · Charging case", 6200],
  ["JBL Wireless Headphones", "Headphones", "Deep bass · Bluetooth", 12900],
  ["HyperX Gaming Headset", "Headphones", "Boom mic · Wired", 11500],
  ["Galaxy Buds", "Headphones", "Compact · Wireless", 21900],

  ["Pulse RGB Mouse", "Mice", "Gaming · RGB lighting", 4500],
  ["Logitech Wireless Mouse", "Mice", "Lightweight · Wireless", 6900],
  ["Logitech Ergonomic Mouse", "Mice", "Precision · Multi-device", 14900],
  ["Blue Wireless Mouse", "Mice", "Compact · USB receiver", 2200],
  ["Razer Gaming Mouse", "Mice", "Optical sensor · RGB", 8900, 9900],
  ["Red Travel Mouse", "Mice", "Portable · Wireless", 1900],

  ["Prism K68", "Keyboards", "Mechanical · RGB", 8500, 10000],
  ["Classic Full-size Keyboard", "Keyboards", "Wired · Full layout", 2500],
  ["Slim Wireless Keyboard", "Keyboards", "Low profile · Bluetooth", 4900],
  ["RGB Gaming Keyboard", "Keyboards", "Mechanical · Backlit", 10900],
  ["Retro Compact Keyboard", "Keyboards", "Round keys · Wireless", 5900],
  ["Blue Mechanical Keyboard", "Keyboards", "Tactile switches · Compact", 7900],

  ["Vortex Gaming PC", "Gaming", "32 GB RAM · 1 TB SSD", 249000, 280000],
  ["Frost Gaming PC", "Gaming", "16 GB RAM · 1 TB SSD", 189000],
  ["DualSense Controller", "Gaming", "Wireless · Haptic feedback", 19900],
  ["Xbox Wireless Controller", "Gaming", "Wireless · USB-C", 17900],
  ["ROG Gaming Monitor", "Gaming", "27 inch · High refresh rate", 69900],
  ["Echo Gaming Headset", "Gaming", "Over-ear · Boom microphone", 9800]
];

const $ = selector => document.querySelector(selector);
const money = value => "Rs. " + Number(value).toLocaleString("en-US");
const CART_KEY = "electromart-cart-v1";

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    return saved && typeof saved === "object" ? saved : {};
  } catch {
    return {};
  }
}

let cart = readCart();
let activeCategory = "All";

function saveCart() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
  } catch {}

  const count = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity, 0
  );

  if ($("#count")) {
    $("#count").textContent = count;
  }
}

function productPicture(index) {
  return `<span class="pic pic-${index}" role="img"
    aria-label="${products[index][0]}"></span>`;
}

// Display categories
function renderCategories() {
  const tiles = $("#tiles");
  if (!tiles) return;

  const categories = [
    "Phones",
    "Laptops",
    "Headphones",
    "Mice",
    "Keyboards",
    "Gaming"
  ];

  tiles.innerHTML = categories.map(category => {
    const index = products.findIndex(
      product => product[1] === category
    );

    return `<button type="button" data-filter="${category}">
      ${productPicture(index)}
      ${category}
    </button>`;
  }).join("");
}

// Display products
function renderProducts() {
  const container = $("#products");
  if (!container) return;

  const searchInput =
    document.querySelector("#search") ||
    document.querySelector('input[type="search"]') ||
    document.querySelector("input");

  const sortSelect =
    document.querySelector("#sort") ||
    document.querySelector("select");

  const term = searchInput
    ? searchInput.value.trim().toLowerCase()
    : "";

  const sortOrder = sortSelect
    ? Number(sortSelect.value)
    : 0;

  let matches = products.map((product, index) => ({
    product,
    index
  }));

  matches = matches.filter(({ product }) => {
    const categoryMatch =
      activeCategory === "All" ||
      product[1] === activeCategory;

    const text = product.slice(0, 3).join(" ").toLowerCase();

    const searchMatch = term
      .split(/\s+/)
      .every(word => text.includes(word));

    return categoryMatch && searchMatch;
  });

  if (sortOrder !== 0) {
    matches.sort((a, b) =>
      sortOrder * (a.product[3] - b.product[3])
    );
  }

  const title = $("#title");

  if (title) {
    title.textContent = term
      ? "Search results"
      : activeCategory === "All"
        ? "Explore all products"
        : activeCategory;
  }

  const reset = $("#reset");

  if (reset) {
    reset.hidden = !term && activeCategory === "All";
  }

  container.innerHTML = matches.map(({ product, index }) => {
    const [name, , description, price, oldPrice] = product;

    const discount = oldPrice
      ? `<em>-${Math.round(100 * (1 - price / oldPrice))}%</em>`
      : "";

    return `<article>
      ${discount}

      <div class="view">
        ${productPicture(index)}
        <h3>${name}</h3>
      </div>

      <p>${description}</p>

      <div>
        <strong>${money(price)}</strong>
        ${oldPrice ? `<del>${money(oldPrice)}</del>` : ""}
      </div>

      <div class="actions">
        <button class="primary" type="button"
          data-add="${index}">
          Add to Cart
        </button>

        <a class="buy" href="form.html?product=${index}">
          Buy Now
        </a>
      </div>
    </article>`;
  }).join("") || "<p>No products found. Try another search.</p>";
}

// Filter products by category
function browse(category) {
  activeCategory = category;
  renderProducts();

  $("#shop")?.scrollIntoView({
    behavior: "smooth"
  });
}

// Show cart
function showCart() {
  const entries = Object.entries(cart).filter(
    ([id, quantity]) =>
      products[Number(id)] && Number(quantity) > 0
  );

  if (entries.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  let subtotal = 0;

  const lines = entries.map(([id, quantity]) => {
    const product = products[Number(id)];
    const lineTotal = product[3] * quantity;

    subtotal += lineTotal;

    return `${product[0]} x ${quantity} — ${money(lineTotal)}`;
  });

  const message =
    "YOUR CART\n\n" +
    lines.join("\n") +
    `\n\nSubtotal: ${money(subtotal)}`;

  if (confirm(message + "\n\nPress OK to continue to checkout.")) {
    const items = entries
      .map(([id, quantity]) => `${id}x${quantity}`)
      .join(",");

    location.href =
      "form.html?items=" + encodeURIComponent(items);
  }
}

// Add product to cart
function addToCart(index) {
  cart[index] = Math.min(
    99,
    (Number(cart[index]) || 0) + 1
  );

  saveCart();

  const toast = $("#toast");

  if (toast) {
    toast.textContent = products[index][0] + " added to cart";
    toast.classList.add("show");

    window.clearTimeout(window.electroMartToastTimer);

    window.electroMartToastTimer = window.setTimeout(
      () => toast.classList.remove("show"),
      2000
    );
  }
}

// Home / shop page
if ($("#products")) {
  renderCategories();
  saveCart();
  renderProducts();

  const searchInput =
    document.querySelector("#search") ||
    document.querySelector('input[type="search"]') ||
    document.querySelector("input");

  if (searchInput) {
    searchInput.addEventListener("input", renderProducts);
  }

  const sortSelect =
    document.querySelector("#sort") ||
    document.querySelector("select");

  if (sortSelect) {
    sortSelect.addEventListener("change", renderProducts);
  }

  $("#reset")?.addEventListener("click", () => {
    if (searchInput) searchInput.value = "";

    activeCategory = "All";
    renderProducts();
  });

  $("#cart")?.addEventListener("click", showCart);

  document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.filter) {
      browse(button.dataset.filter);
    }

    if (button.dataset.add !== undefined) {
      addToCart(Number(button.dataset.add));
    }
  });
}

// Checkout page
function setupCheckout() {
  const orderForm = $("#order");
  if (!orderForm) return;

  const params = new URLSearchParams(location.search);
  const basket = {};

  const singleProduct = params.get("product");

  const selectedItems = singleProduct !== null
    ? `${singleProduct}x1`
    : (params.get("items") || "");

  selectedItems.split(",").forEach(entry => {
    const match = /^(0|[1-9][0-9]?)x([1-9][0-9]{0,5})$/.exec(entry);

    if (match && products[Number(match[1])]) {
      basket[match[1]] = Math.min(99, Number(match[2]));
    }
  });

  const itemsBox = $("#items");
  const shippingSelect = $("#shipping");
  const totalsBox = $("#totals");
  const resultBox = $("#result");

  function showResult(message) {
    orderForm.hidden = true;

    if (resultBox) {
      resultBox.hidden = false;
      resultBox.innerHTML = message +
        '<p><a href="index.html#shop">Return to shop →</a></p>';
    }
  }

  // Update checkout products and total
  function updateOrder() {
    const entries = Object.entries(basket);

    if (!entries.length) {
      showResult(
        "<h2>No products selected</h2>" +
        "<p>Return to the shop and add a product to your cart.</p>"
      );
      return;
    }

    let subtotal = 0;

    itemsBox.innerHTML = entries.map(([id, quantity]) => {
      const product = products[Number(id)];
      const lineTotal = product[3] * quantity;

      subtotal += lineTotal;

      return `<div class="row">
        ${productPicture(Number(id))}

        <div>
          <b>${product[0]}</b><br>
          ${money(product[3])} each

          <div class="step">
            <button type="button"
              data-id="${id}" data-change="-1">−</button>

            ${quantity}

            <button type="button"
              data-id="${id}" data-change="1">+</button>
          </div>
        </div>

        <b>${money(lineTotal)}</b>
      </div>`;
    }).join("");

    const delivery = shippingSelect
      ? Number(shippingSelect.value)
      : 0;

    const total = subtotal + delivery;

    if (totalsBox) {
      totalsBox.innerHTML = `
        <div class="line">
          Subtotal <span>${money(subtotal)}</span>
        </div>

        <div class="line">
          Delivery <span>${delivery ? money(delivery) : "Free"}</span>
        </div>

        <div class="line">
          Total <strong>${money(total)}</strong>
        </div>
      `;
    }
  }

  shippingSelect?.addEventListener("change", updateOrder);

  // Increase or decrease product quantity
  itemsBox?.addEventListener("click", event => {
    const button = event.target.closest("button[data-id]");
    if (!button) return;

    const id = button.dataset.id;

    basket[id] = Math.min(
      99,
      (basket[id] || 0) + Number(button.dataset.change)
    );

    if (basket[id] <= 0) {
      delete basket[id];
    }

    updateOrder();
  });

  // Submit order
  orderForm.addEventListener("submit", event => {
    event.preventDefault();

    if (!orderForm.reportValidity()) return;

    const entries = Object.entries(basket);

    if (!entries.length) {
      showResult(
        "<h2>Your cart is empty</h2>" +
        "<p>Please return to the shop.</p>"
      );
      return;
    }

    const customer = Object.fromEntries(
      new FormData(orderForm).entries()
    );

    const delivery = shippingSelect
      ? Number(shippingSelect.value)
      : 0;

    const subtotal = entries.reduce(
      (sum, [id, quantity]) =>
        sum + products[Number(id)][3] * quantity,
      0
    );

    const total = subtotal + delivery;

    const reference =
      "EM-" + Date.now().toString(36).toUpperCase();

    const lines = entries.map(([id, quantity]) =>
      `${products[Number(id)][0]} x ${quantity} — ` +
      `${money(products[Number(id)][3] * quantity)}`
    );

    const orderMessage = [
      "ElectroMart Order: " + reference,
      ...lines,
      "Subtotal: " + money(subtotal),
      "Delivery: " + (delivery ? money(delivery) : "Free"),
      "Total: " + money(total),
      "Payment: Cash on delivery",
      "Name: " + (customer.name || ""),
      "Phone: " + (customer.phone || ""),
      "Email: " + (customer.email || ""),
      "Address: " + (customer.address || ""),
      "City: " + (customer.city || ""),
      "Region: " + (customer.region || ""),
      "Postcode: " + (customer.postcode || ""),
      "Notes: " + (customer.notes || "")
    ].filter(Boolean).join("\n");

    const whatsappLink =
      "https://wa.me/923006125396?text=" +
      encodeURIComponent(orderMessage);

    const emailLink =
      "mailto:electromartofficial@gmail.com?subject=" +
      encodeURIComponent("ElectroMart order " + reference) +
      "&body=" + encodeURIComponent(orderMessage);

    showResult(`
      <small>ORDER READY</small>

      <h2>${reference}</h2>

      <p>
        Your order total is <strong>${money(total)}</strong>.
        Choose an option below to send your order details to ElectroMart.
      </p>

      <p>
        <a class="primary" href="${whatsappLink}"
          target="_blank" rel="noopener">
          Send via WhatsApp ↗
        </a>
      </p>

      <p>
        <a class="primary" href="${emailLink}">
          Send via email
        </a>
      </p>
    `);
  });

  updateOrder();
}

setupCheckout();

// FAQ search
if ($("#find")) {
  $("#find").addEventListener("input", event => {
    const query = event.target.value.trim().toLowerCase();

    document.querySelectorAll("details").forEach(item => {
      item.hidden = !item.textContent
        .toLowerCase()
        .includes(query);
    });

    document.querySelectorAll(".group").forEach(group => {
      group.hidden = !group.querySelector(
        "details:not([hidden])"
      );
    });

    if ($("#none")) {
      $("#none").hidden = Boolean(
        document.querySelector("details:not([hidden])")
      );
    }
  });
}
