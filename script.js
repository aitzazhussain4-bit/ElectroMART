// Product name, category, details, price in PKR, optional original price
const products = [
  [
    "iPhone 15",
    "Phones",
    "128 GB · OLED display",
    219000,
    239000
  ],
  [
    "Galaxy S24 Ultra",
    "Phones",
    "256 GB · AMOLED",
    289000,
    319000
  ],
  [
    "Pixel 8",
    "Phones",
    "128 GB · AI camera",
    139000
  ],
  [
    "OnePlus 12",
    "Phones",
    "256 GB · Fast charging",
    169000
  ],
  [
    "Vivo V30",
    "Phones",
    "256 GB · Portrait camera",
    89900
  ],
  [
    "Xiaomi 14",
    "Phones",
    "256 GB · Flagship chipset",
    159900
  ],
  [
    "MacBook Air",
    "Laptops",
    "M-series · 256 GB SSD",
    249000,
    269000
  ],
  [
    "Dell Inspiron",
    "Laptops",
    "Core i5 · 8 GB RAM",
    129000
  ],
  [
    "MSI Gaming Laptop",
    "Laptops",
    "RTX graphics · 16 GB RAM",
    279000
  ],
  [
    "HP Pavilion",
    "Laptops",
    "Core i5 · 512 GB SSD",
    145000,
    159000
  ],
  [
    "ASUS ROG Laptop",
    "Laptops",
    "RTX graphics · 16 GB RAM",
    329000
  ],
  [
    "Lenovo IdeaPad",
    "Laptops",
    "Ryzen 5 · 512 GB SSD",
    119000
  ],
  [
    "Aura Pro",
    "Headphones",
    "Wireless · Noise cancelling",
    14999,
    19999
  ],
  [
    "Sony Wireless Headphones",
    "Headphones",
    "Bluetooth · Over-ear",
    34900
  ],
  [
    "Air Mini Earbuds",
    "Headphones",
    "Wireless · Charging case",
    6200
  ],
  [
    "JBL Wireless Headphones",
    "Headphones",
    "Deep bass · Bluetooth",
    12900
  ],
  [
    "HyperX Gaming Headset",
    "Headphones",
    "Boom mic · Wired",
    11500
  ],
  [
    "Galaxy Buds",
    "Headphones",
    "Compact · Wireless",
    21900
  ],
  [
    "Pulse RGB Mouse",
    "Mice",
    "Gaming · RGB lighting",
    4500
  ],
  [
    "Logitech Wireless Mouse",
    "Mice",
    "Lightweight · Wireless",
    6900
  ],
  [
    "Logitech Ergonomic Mouse",
    "Mice",
    "Precision · Multi-device",
    14900
  ],
  [
    "Blue Wireless Mouse",
    "Mice",
    "Compact · USB receiver",
    2200
  ],
  [
    "Razer Gaming Mouse",
    "Mice",
    "Optical sensor · RGB",
    8900,
    9900
  ],
  [
    "Red Travel Mouse",
    "Mice",
    "Portable · Wireless",
    1900
  ],
  [
    "Prism K68",
    "Keyboards",
    "Mechanical · RGB",
    8500,
    10000
  ],
  [
    "Classic Full-size Keyboard",
    "Keyboards",
    "Wired · Full layout",
    2500
  ],
  [
    "Slim Wireless Keyboard",
    "Keyboards",
    "Low profile · Bluetooth",
    4900
  ],
  [
    "RGB Gaming Keyboard",
    "Keyboards",
    "Mechanical · Backlit",
    10900
  ],
  [
    "Retro Compact Keyboard",
    "Keyboards",
    "Round keys · Wireless",
    5900
  ],
  [
    "Blue Mechanical Keyboard",
    "Keyboards",
    "Tactile switches · Compact",
    7900
  ],
  [
    "Vortex Gaming PC",
    "Gaming",
    "32 GB RAM · 1 TB SSD",
    249000,
    280000
  ],
  [
    "Frost Gaming PC",
    "Gaming",
    "16 GB RAM · 1 TB SSD",
    189000
  ],
  [
    "DualSense Controller",
    "Gaming",
    "Wireless · Haptic feedback",
    19900
  ],
  [
    "Xbox Wireless Controller",
    "Gaming",
    "Wireless · USB-C",
    17900
  ],
  [
    "ROG Gaming Monitor",
    "Gaming",
    "27 inch · High refresh rate",
    69900
  ],
  [
    "Echo Gaming Headset",
    "Gaming",
    "Over-ear · Boom microphone",
    9800
  ]
];
const $ = selector => document.querySelector(selector);
const money = value => "Rs. " + value.toLocaleString("en-US");

if ($("#products")) {
const modal = $("dialog");
let filter = "All", timer, cart = {}, favorites = [];
try {
  const data = JSON.parse(localStorage.getItem("electromart-v2"));
  if (data) ({cart, favorites} = data);
} catch { /* Shopping still works if browser storage is disabled. */ }

function save() {
  $("#count").textContent = Object.values(cart).reduce((a,b) => a+b,0);
  $("#saved").classList.toggle("active", favorites.length > 0);
  try { localStorage.setItem("electromart-v2", JSON.stringify({cart, favorites})); } catch {}
}

const sources = ["https://support.apple.com/en-mide/111831","https://www.samsung.com/pk/smartphones/galaxy-s/galaxy-s24-ultra-titanium-black-512gb-sm-s928bzkqpkd/","https://support.google.com/pixelphone/answer/7158570?hl=en-GB","https://www.oneplus.com/ca_en/12/specs","https://www.vivo.com/en/products/param/v30","https://www.mi.com/pk/product/xiaomi-14/specs/"];
// Measurements in mm. Each row includes a short buying guide and four category-specific fields.
const specifications = [
"147.6 × 71.6 × 7.8|6.1″ OLED|A16 Bionic|48 MP main|171 g|A compact phone for everyday photos. The main camera offers a 2× crop for closer portraits.",
"162.3 × 79 × 8.6|6.8″ AMOLED|Snapdragon 8 Gen 3 for Galaxy|200 MP main|232 g|Use the built-in S Pen for handwritten notes and the telephoto lenses for distant subjects.",
"150.5 × 70.8 × 8.9|6.2″ OLED|Google Tensor G3|50 MP main|187 g|A narrower body makes one-handed use easier. Best Take helps you edit group photos.",
"164.3 × 75.8 × 9.15|6.82″ AMOLED|Snapdragon 8 Gen 3|50 MP main|220 g|A large display for films and games, with a 5,400 mAh battery and fast wired charging.",
"164.36 × 75.1 × 7.45|6.78″ AMOLED|Snapdragon 7 Gen 3|50 MP main|186 g|The rear Aura Light softens shadows on faces when taking portraits in dim rooms.",
"152.8 × 71.5 × 8.2|6.36″ AMOLED|Snapdragon 8 Gen 3|50 MP main|193 g|Switch between wide shots and telephoto close-ups without carrying a larger phone.",
"304.1 × 215 × 11.3|13.6″ Retina|Apple M2|8 GB|256 GB SSD|A thin, fanless laptop for notes, presentations and quiet study spaces.",
"358 × 235 × 19|15.6″ Full HD|Intel Core i5|8 GB|512 GB SSD|A full-size display gives spreadsheets and coursework more room.",
"359 × 254 × 22|15.6″ · 144 Hz|Core i7 · RTX 4050|16 GB|512 GB SSD|Dedicated graphics and a fast display suit competitive games and 3D projects.",
"325 × 217 × 17|14″ Full HD|Intel Core i5|16 GB|512 GB SSD|A portable option for multitasking between lectures, documents and browser tabs.",
"354 × 264 × 23|16″ · 165 Hz|Core i9 · RTX 4060|16 GB|1 TB SSD|Extra storage and dedicated graphics leave room for a game library and video editing.",
"359 × 237 × 18|15.6″ Full HD|AMD Ryzen 5|8 GB|512 GB SSD|An affordable daily laptop for programming assignments, video calls and streaming.",
"185 × 80 × 200|Over-ear|Bluetooth 5.3|40 mm|30 hours|Active noise cancellation reduces steady background sounds during study sessions.",
"175 × 78 × 194|Over-ear|Bluetooth 5.2|40 mm|35 hours|Padded ear cups and long battery life suit extended listening on the move.",
"61 × 23 × 46|In-ear|Bluetooth 5.3|10 mm|24 hours with case|Pocket-sized earbuds for short calls and music. Measurements refer to the charging case.",
"163 × 70 × 185|On-ear|Bluetooth 5.3|32 mm|40 hours|A bass-forward headset with folding ear cups for easy packing.",
"190 × 90 × 205|Over-ear|3.5 mm cable|53 mm|Cable powered|The boom microphone sits close to your mouth for team voice chat.",
"50 × 50 × 28|In-ear|Bluetooth 5.2|11 mm|20 hours with case|Compact earbuds for commuting and calls. Measurements refer to the case.",
"125 × 66 × 41|Optical|USB-A|8,000 DPI|6|Adjust the tracking speed for precise aim or quick turns. RGB lighting accents the shell.",
"117 × 62 × 38|Optical|USB receiver|12,000 DPI|6|A lightweight wireless body for fast movement across a desk.",
"125 × 84 × 51|Laser|Bluetooth / receiver|8,000 DPI|7|A raised palm rest and side controls support right-handed work across several devices.",
"100 × 60 × 35|Optical|USB receiver|1,600 DPI|3|A compact wireless mouse that leaves space on a small study desk.",
"127 × 66 × 38|Optical|USB-A|16,000 DPI|6|Fine sensitivity adjustments and programmable side buttons for gaming.",
"95 × 56 × 34|Optical|USB receiver|1,200 DPI|3|A small travel mouse that fits easily in a laptop sleeve.",
"315 × 110 × 36|68 keys|Mechanical|USB-C|RGB|A compact layout keeps the arrow keys while freeing up space for your mouse.",
"445 × 150 × 25|104 keys|Membrane|USB-A|None|A dedicated number pad makes entering marks, prices and spreadsheet data easier.",
"285 × 122 × 16|78 keys|Scissor|Bluetooth|None|Low-profile keys and a slim frame make a good pairing with tablets.",
"360 × 135 × 38|87 keys|Mechanical|USB-C|RGB|A tenkeyless layout puts the mouse closer to your typing position.",
"320 × 137 × 32|84 keys|Membrane|Bluetooth|None|Rounded keys give a retro feel while retaining a full function row.",
"310 × 105 × 35|68 keys|Tactile|USB-C|Blue LED|Tactile switches give a noticeable bump as each keystroke registers.",
"215 × 450 × 470|Desktop PC|Ryzen 7 · RTX 4070|32 GB RAM|1 TB SSD|A high-performance tower for 1440p gaming and editing. Allow extra room behind the case for cables.",
"210 × 420 × 455|Desktop PC|Ryzen 5 · RTX 4060|16 GB RAM|1 TB SSD|A white tower with RGB cooling fans for a coordinated 1080p gaming setup.",
"160 × 106 × 66|Gamepad|PS5 / PC|Bluetooth / USB-C|Rechargeable|Adaptive triggers change resistance in supported games. Haptic feedback adds texture to movement.",
"152 × 102 × 61|Gamepad|Xbox / PC|Bluetooth / USB-C|Two AA batteries|Offset thumbsticks and textured grips suit long sessions on console or PC.",
"615 × 215 × 455|27″ monitor|2560 × 1440|165 Hz|HDMI / DisplayPort|A high-refresh screen for smooth motion. Dimensions include the stand.",
"188 × 92 × 208|Over-ear headset|50 mm drivers|3.5 mm cable|Boom microphone|A wired headset for voice chat with cushioned ear cups and an adjustable microphone."
].map(row => row.split("|"));
const fields = [
  ["Display","Processor","Camera","Weight"],
  ["Display","Processor / GPU","Memory","Storage"],
  ["Fit","Connection","Drivers","Battery"],
  ["Sensor","Connection","Sensitivity","Buttons"],
  ["Layout","Switches","Connection","Lighting"],
  ["Type","Performance","Features","Extras"]
];
function showProduct(id, other = "") {
  const i = Number(id);
  const group = Math.floor(i/6);
  const peers = products.map((p,j) => j!==i && p[1]===products[i][1] ?
    `<option value="${j}" ${String(j)===other?"selected":""}>${p[0]}</option>` : "").join("");
  const cards = [i];
  if(other!=="") cards.push(Number(other));
  modal.classList.add("wide");
  openPanel(other===""?"Product details":"Compare products",`
    <label class="compare">Compare with
      <select id="compare"><option value="">Select a product</option>${peers}</select>
    </label>
    <div class="profiles ${other===""?"":"pair"}">${cards.map(j => {
      const [name,category,summary,price,old] = products[j];
      const [size,a,b,c,d,description] = specifications[j];
      const labels = ["Dimensions",...fields[group]];
      return `<section class="profile">
        <div class="photo">${picture(j)}</div>
        <div class="info">
          <small>${category}</small><h3>${name}</h3>
          <div class="price"><strong>${money(price)}</strong>${old?' <del>'+money(old)+'</del>':''}</div>
          <p><b>${summary}</b><br>${description}</p>
          <dl>${[size+" mm",a,b,c,d].map((value,k)=>`<dt>${labels[k]}</dt><dd>${value}</dd>`).join("")}</dl>
          ${sources[j]?`<a class="source" href="${sources[j]}" target="_blank" rel="noopener">Manufacturer specifications ↗</a>`:'<div class="note">Dimensions and features may vary by configuration.</div>'}
          ${actions(j)}
        </div>
      </section>`;
    }).join("")}</div>`);
  modal.scrollTop=0;
  $("#compare").onchange = event => {
    showProduct(i,event.target.value);
    $("#compare").focus();
  };
}

function picture(i) {
  return `<span class="pic pic-${i}" role="img" aria-label="${products[i][0]}"></span>`;
}
$("#tiles").innerHTML = [0,6,12,18,24,30].map(i =>
  `<button data-filter="${products[i][1]}">${picture(i)}${products[i][1]}</button>`
).join("");

function details(i) {
  const [, ,spec,price,old] = products[i];
  return `<p>${spec}</p><div><strong>${money(price)}</strong>${old ? '<del>'+money(old)+'</del>' : ''}</div>
    <button class="more" data-view="${i}">Product details →</button>
    ${actions(i)}`;
}
function actions(i) {
  return `<div class="actions"><button class="primary" data-add="${i}">Add to Cart</button>
    <a class="buy" data-buy="${i}" href="form.html?product=${i}">Buy Now</a></div>`;
}

function render() {
  const term = $("input").value.trim().toLowerCase();
  const order = Number($("select").value);
  const ids = [12,0,6,30,18,24,...products.map((_,i)=>i).filter(i=>![12,0,6,30,18,24].includes(i))].filter(i => {
    const item = products[i];
    const eligible = filter === "All" || item[1] === filter ||
      (filter === "Wishlist" && favorites.includes(i)) ||
      (filter === "Deals" && item[4]);
    const keywords = item.slice(0,3).concat(specifications[i].slice(0,5)).join(" ").toLowerCase() + (item[1]==="Phones" ? " mobile smartphone" : "");
    return eligible && term.split(/\s+/).every(word => keywords.includes(word));
  });
  ids.sort((a,b) => order * (products[a][3]-products[b][3]));
  $("#title").textContent = term ? "Search results" : filter==="All" ? "Explore all products" : filter;
  $("#reset").hidden = !term && filter==="All";
  document.querySelectorAll("#tiles button").forEach(b => b.setAttribute("aria-pressed",b.dataset.filter===filter));
  $("#products").innerHTML = ids.map(i => {
    const [name,,,price,old] = products[i];
    const liked = favorites.includes(i);
    return `<article>
      ${old ? '<em>−'+Math.round(100*(1-price/old))+'%</em>' : ''}
      <button class="like ${liked?'active':''}" data-like="${i}" aria-label="Save ${name}" aria-pressed="${liked}">${$("#saved").innerHTML}</button>
      <button class="view" data-view="${i}">${picture(i)}${name}</button>
      ${details(i)}</article>`;
  }).join("") || "<p>"+(filter==="Wishlist" ? "Tap a heart to save a product." : "No matches. Try another search.")+"</p>";
}
function browse(category,clear=true) {
  filter = category;
  if(clear) $("input").value = "";
  render();
  $("#shop").scrollIntoView();
}
$("form").onsubmit = event => { event.preventDefault(); browse("All",false); };
$("input").oninput = () => browse("All",false);
$("select").onchange = render;
$("#reset").onclick = () => browse("All");
$("#saved").onclick = () => browse("Wishlist");

function openPanel(title,content) {
  $("#heading").textContent = title;
  $("#panel").innerHTML = content;
  if(!modal.open) modal.showModal();
}
$("#close").onclick = () => modal.close();
$("#cart").onclick = () => summary();

function summary() {
  modal.classList.remove("wide");
  const items = cart;
  let total = 0;
  const rows = Object.entries(items).map(([i,n]) => {
    const [name,,,price] = products[i];
    total += price*n;
    return `<div class="row">${picture(i)}<div><b>${name}</b><br>${money(price*n)}</div>
      <button data-minus="${i}" aria-label="Decrease quantity">−</button>${n}<button data-plus="${i}" aria-label="Increase quantity">+</button>
    </div>`;
  }).join("");
  openPanel("Your cart", !rows ? "<p>Your cart is empty.</p>" :
    rows + `<div class="line">Subtotal<strong>${money(total)}</strong></div>
    <button class="primary" data-checkout>Checkout</button>`);
}

document.addEventListener("click", event => {
  const button = event.target.closest("button");
  if(!button) return;
  const d = button.dataset;
  if(d.filter) browse(d.filter);
  if(d.view) showProduct(d.view);
  if(d.like) {
    const i = +d.like;
    favorites = favorites.includes(i) ? favorites.filter(x => x!==i) : [...favorites,i];
    save();
    render();
  }
  if(d.add || d.plus || d.minus) {
    const i = d.add || d.plus || d.minus;
    cart[i] = Math.min(99,(cart[i] || 0) + (d.minus ? -1 : 1));
    if(!cart[i]) delete cart[i];
    save();
    if(d.add) {
      if(modal.open) modal.close();
      $("#toast").textContent = products[i][0]+" added to cart";
      $("#toast").classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => $("#toast").classList.remove("show"),2000);
    } else summary();
  }

  if("checkout" in d) {
    const list = Object.entries(cart).map(([id,n])=>id+"x"+n).join(",");
    location.href = "form.html?items="+encodeURIComponent(list);
  }
});

function route() {
  if(location.hash==="#basket") {
    summary();
    history.replaceState(null,"",location.pathname+location.search);
    return;
  }
  if (location.hash==="#phones") browse("Phones");
  else if(location.hash==="#laptops") browse("Laptops");
  else if (location.hash==="#gaming") browse("Gaming");
  else if (location.hash==="#deals") browse("Deals");
  else if (location.hash==="#shop") browse("All");
}
document.querySelectorAll('a[href^="index.html#"]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    if(location.hash===link.hash) route();
    else location.hash=link.hash;
  };
});
window.addEventListener("hashchange",route);
window.addEventListener("pageshow",event => {
  if(!event.persisted) return;
  modal.close();
  try {
    const data=JSON.parse(localStorage.getItem("electromart-v2"));
    if(data) ({cart,favorites}=data);
  } catch {}
  save();
  render();
});
save();
render();
route();
}

// Checkout only transfers catalogue IDs and quantities between pages.
function setupCheckout() {
  const params = new URLSearchParams(location.search);
  const single = params.get("product");
  const order = $("#order");
  const basket = {};
  const selected = single===null ? params.get("items") || "" : single+"x1";
  for(const entry of selected.split(",")) {
    const match = /^(0|[1-9][0-9]?)x([1-9][0-9]{0,5})$/.exec(entry);
    if(match && products[match[1]]) basket[match[1]]=Math.min(99,Number(match[2]));
  }
  const original = {...basket};
  let total = 0;
  function displayResult(message) {
    order.hidden=true;
    $("#result").hidden=false;
    $("#result").innerHTML=message+'<p><a href="index.html#shop">Return to shop →</a></p>';
  }
  function update() {
    if(!Object.keys(basket).length) {
      displayResult("<h2>No products selected</h2><p>Choose Buy Now on a product or use Checkout in your cart.</p>");
      return;
    }
    order.hidden=false;
    let subtotal=0;
    $("#items").innerHTML=Object.entries(basket).map(([id,n])=>{
      const [name,,,price]=products[id];
      subtotal+=price*n;
      return `<div class="row"><span class="pic pic-${id}"></span><div><b>${name}</b><br>${money(price)} each
        <div class="step"><button type="button" data-id="${id}" data-change="-1" aria-label="Decrease ${name}">−</button> ${n}
        <button type="button" data-id="${id}" data-change="1" aria-label="Increase ${name}">+</button></div></div>
        <b>${money(price*n)}</b></div>`;
    }).join("");
    const shipping=Number($("#shipping").value);
    total=subtotal+shipping;
    $("#totals").innerHTML=`<div class="line">Subtotal<span>${money(subtotal)}</span></div>
      <div class="line">Delivery<span>${shipping?money(shipping):"Free"}</span></div>
      <div class="line">Total<strong>${money(total)}</strong></div>`;
  }
  $("#shipping").onchange=update;
  $("#items").onclick=event=>{
    const button=event.target.closest("button");
    if(!button) return;
    const {id,change}=button.dataset;
    basket[id]=Math.min(99,basket[id]+Number(change));
    if(!basket[id]) delete basket[id];
    update();
  };
  update();
  const submit = order.querySelector('[type=submit]');
  const message = $(".privacy");
  let online=false, pending="", requestId="";
  function ready() {
    submit.disabled=false;
    submit.textContent=online?"Place order →":"Review order →";
    message.textContent=online?"Your details will be sent to ElectroMart for order processing and delivery.":"Review your order, then send it to ElectroMart using WhatsApp or email.";
  }
  if(!api || location.protocol==="file:") ready();
  else fetch(api+"status",{cache:"no-store",signal:AbortSignal.timeout(6000)})
    .then(r=>r.json()).then(x=>online=x.accepting===true).catch(()=>{}).finally(ready);
  order.onsubmit=async event=>{
    event.preventDefault();
    const delivery=Number($("#shipping").value);
    const customer=Object.fromEntries(new FormData(order));
    const payload=JSON.stringify({customer,items:basket,delivery,total});
    if(payload!==pending) {
      pending=payload;
      requestId=Array.from(crypto.getRandomValues(new Uint8Array(16)),b=>b.toString(16).padStart(2,"0")).join("");
    }
    const record={date:Date.now(),items:{...basket},delivery,total,id:"",ref:requestId};
    if(!online) {
      const reference="EM-"+requestId.slice(0,12).toUpperCase();
      const lines=Object.entries(basket).map(([id,n])=>products[id][0]+" × "+n+" — "+money(products[id][3]*n));
      const text=["ElectroMart order "+reference,...lines,
        delivery?"Express delivery · Rs. 350":"Standard delivery · Free",
        "Cash on delivery · "+money(total),customer.name,customer.phone,customer.email,
        customer.address,customer.city+", "+customer.region+" "+customer.postcode,
        customer.notes].filter(Boolean).join("\n");
      order.hidden=true;
      const result=$("#result");
      result.hidden=false;
      result.innerHTML=`<small>FINAL STEP</small><h2>Review and send</h2>
        <pre id="review"></pre>
        <p>Choose an app below, then press <b>Send</b> to share these details with ElectroMart. Your order is pending until we confirm availability and delivery.</p>
        <div class="send"><a id="wa" class="primary" target="_blank" rel="noopener noreferrer">Send via WhatsApp ↗</a>
        <a id="mail" class="primary">Send via email</a><button id="copy">Copy order</button><button id="edit">Edit details</button></div>
        <p id="notice" role="status"></p><a href="orders.html">My orders →</a>`;
      $("#review").textContent=text;
      $("#wa").href="https://wa.me/923006125396?text="+encodeURIComponent(text);
      $("#mail").href="mailto:electromartofficial@gmail.com?subject=ElectroMart%20"+reference+"&body="+encodeURIComponent(text);
      $("#edit").onclick=()=>{result.hidden=true;result.replaceChildren();order.hidden=false};
      $("#copy").onclick=async()=>{
        try{await navigator.clipboard.writeText(text);$("#notice").textContent="Copied. Paste this into a message to ElectroMart."}
        catch{window.getSelection().selectAllChildren($("#review"));$("#notice").textContent="Select Copy to copy your order."}
      };
      record.id=reference;
      record.manual=true;
      const saved=saveList([record,...readList().filter(r=>r.ref!==record.ref)]);
      $("#notice").textContent=saved?"Reference saved on this browser. Sending is completed in your chosen app.":"Keep your reference. Browser storage is unavailable.";
      window.scrollTo(0,0);
      return;
    }
    if(online) {
      submit.disabled=true;
      message.textContent="Sending your order…";
      const controls=Array.from(order.querySelectorAll("input,select,button,textarea"));
      controls.forEach(el=>el.disabled=true);
      try {
        const response=await fetch(api+"orders",{method:"POST",headers:{"Content-Type":"application/json","Idempotency-Key":requestId},body:payload,signal:AbortSignal.timeout(15000)});
        const receipt=await response.json();
        if(!response.ok || !/^EM-[0-9A-F]{12}$/.test(receipt.id)) {
          message.textContent=response.status===400?"Please check the contact details, address and quantities.":"We couldn't confirm your order. Retry without changing the details.";
          return;
        }
        record.id=receipt.id;
      } catch {
        message.textContent="No confirmation received. Retry without changing your details to check the same order.";
        return;
      } finally {controls.forEach(el=>el.disabled=false)}
    }
    const saved=saveList([record,...readList().filter(r=>r.ref!==params.get("draft"))]);

    if(online && single===null && !params.has("draft")) {
      try {
        const data=JSON.parse(localStorage.getItem("electromart-v2"));
        if(data) {
          for(const id in basket) if(data.cart[id]===original[id]) delete data.cart[id];
          localStorage.setItem("electromart-v2",JSON.stringify(data));
        }
      } catch {}
    }
    order.reset();
    displayResult((`<small>ORDER RECEIVED</small><h2>${record.id}</h2><p>Keep this reference. Your order is awaiting availability and delivery confirmation. Pay ${money(total)} on delivery.</p>`)+
    (saved?'<a href="orders.html">View my orders →</a>':"<p>Browser history is unavailable. Write down your reference.</p>"));
    window.scrollTo(0,0);
  };
}

// Set this to your hosted HTTPS API base, ending in /, for a separate GitHub Pages site.
const api=""; // Empty selects WhatsApp and email checkout.
const historyKey="electromart-receipts-v1";
function readList(){
  try {return JSON.parse(localStorage.getItem(historyKey))||[]}catch{return []}
}
function saveList(list){
  try {localStorage.setItem(historyKey,JSON.stringify(list.slice(0,100)));return true}catch{return false}
}
function showHistory(){
  const list=readList();
  $("#history").innerHTML=list.map((r,k)=>{
    const id=/^EM-[A-F0-9]{12}$/.test(r.id)?r.id:"Draft · Not sent";
    const entries=Object.entries(r.items).filter(([i,n])=>/^\d+$/.test(i)&&products[i]&&Number.isInteger(n));
    const items=entries.map(([i,n])=>i+"x"+n).join(",");
    return `<article><div class="line"><strong>${id}</strong>${new Date(r.date).toLocaleDateString("en-GB")}</div>
      ${entries.map(([i,n])=>`<div class="row"><span class="pic pic-${i}"></span><div>${products[i][0]} × ${n}</div></div>`).join("")}
      <p>${r.manual?"Prepared · Contact us to verify receipt":"Received · Awaiting confirmation"}</p><p>${r.delivery?"Express":"Standard"} delivery · ${money(Number(r.total))} · Cash on delivery</p>
      <div class="line"><a href="form.html?items=${encodeURIComponent(items)}&amp;delivery=${Number(r.delivery)}${r.id?"":"&amp;draft="+encodeURIComponent(r.ref)}">${r.id?"Order again":"Resume checkout"} →</a>
      <button data-remove="${k}">Remove from history</button></div></article>`;
  }).join("")||"<p>You have no orders or drafts on this browser yet.</p>";
  $("#history").onclick=e=>{
    if(e.target.dataset.remove===undefined)return;
    if(!confirm("Remove this entry from this browser? This does not cancel a submitted order."))return;
    list.splice(Number(e.target.dataset.remove),1);
    if(saveList(list))showHistory();
  };
}
if($("#history"))showHistory();
if($("#order")){
  if(new URLSearchParams(location.search).get("delivery")==="350")$("#shipping").value="350";
  setupCheckout();
}
if($("#find"))$("#find").oninput=e=>{
  const q=e.target.value.trim().toLowerCase();
  document.querySelectorAll("details").forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(q));
  document.querySelectorAll(".group").forEach(g=>g.hidden=!g.querySelector("details:not([hidden])"));
  $("#none").hidden=!!$("details:not([hidden])");
};

if (getComputedStyle(document.documentElement).getPropertyValue("--store-loaded").trim()==="1") {
  document.getElementById("load-help")?.remove();
}
