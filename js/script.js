const products = [
  {id:"perfume-rose",name:"Rose Atelier Eau de Parfum",category:"Fragrance",group:"perfume",price:4890,was:5600,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1594035910387-fea47794261f"},
  {id:"perfume-amber",name:"Amber Hour Eau de Parfum",category:"Fragrance",group:"perfume",price:5250,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1541643600914-78b084683601"},
  {id:"perfume-petal",name:"Petal Haze Fine Mist",category:"Fragrance",group:"perfume",price:1850,was:2200,badge:"A LITTLE FAVOURITE",tag:"featured",image:"photo-1592945403244-b3fbafd7f539"},
  {id:"perfume-oud",name:"Soft Oud Scented Mist",category:"Fragrance",group:"perfume",price:2450,was:0,badge:"",tag:"featured",image:"photo-1590736969955-71cc94901144"},
  {id:"makeup-glow",name:"Soft Focus Glow Palette",category:"Makeup",group:"makeup",price:3250,was:3900,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1522335789203-aabd1fc54bc9"},
  {id:"makeup-brush",name:"Everyday Face Brush Set",category:"Makeup",group:"makeup",price:2790,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1512496015851-a90fb38ba796"},
  {id:"makeup-primer",name:"Dew Drop Makeup Primer",category:"Makeup",group:"makeup",price:2150,was:2500,badge:"",tag:"featured",image:"photo-1526045478516-99145907023c"},
  {id:"makeup-setting",name:"Cloud Veil Setting Powder",category:"Makeup",group:"makeup",price:1850,was:0,badge:"",tag:"featured",image:"photo-1596462502278-27bfdc403348"},
  {id:"skincare-serum",name:"Dew Theory Hydrating Serum",category:"Skincare",group:"skincare",price:2950,was:3500,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1608248543803-ba4f8c70ae0b"},
  {id:"skincare-cream",name:"Cloud Cream Daily Moisturiser",category:"Skincare",group:"skincare",price:2450,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1601049541289-9b1b7bbbfe19"},
  {id:"skincare-cleanser",name:"Soft Wash Gentle Cleanser",category:"Skincare",group:"skincare",price:1650,was:1950,badge:"",tag:"featured",image:"photo-1556229010-6c3f2c9ca5f8"},
  {id:"skincare-mask",name:"Sunday Reset Face Mask",category:"Skincare",group:"skincare",price:1950,was:0,badge:"",tag:"featured",image:"photo-1570172619644-dfd03ed5d881"},
  {id:"shampoo-curl",name:"Silk & Shine Daily Shampoo",category:"Hair care",group:"shampoo",price:1850,was:2200,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1608248543803-ba4f8c70ae0b"},
  {id:"shampoo-conditioner",name:"Smooth Day Conditioner",category:"Hair care",group:"shampoo",price:1950,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1601049541289-9b1b7bbbfe19"},
  {id:"shampoo-mask",name:"Sunday Hair Reset Mask",category:"Hair care",group:"shampoo",price:2250,was:2650,badge:"",tag:"featured",image:"photo-1556229010-6c3f2c9ca5f8"},
  {id:"shampoo-oil",name:"Soft Ends Nourishing Hair Oil",category:"Hair care",group:"shampoo",price:1750,was:0,badge:"",tag:"featured",image:"photo-1608248543803-ba4f8c70ae0b"},
  {id:"lipstick-rose",name:"Rose Edit Velvet Lip Colour",category:"Lip care",group:"lipstick",price:1450,was:1750,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1586495777744-4413f21062fa"},
  {id:"lipstick-gloss",name:"Honey Glow Lip Gloss",category:"Lip care",group:"lipstick",price:1250,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1631214524020-7e18db9a8f92"},
  {id:"lipstick-balm",name:"Petal Soft Tinted Lip Balm",category:"Lip care",group:"lipstick",price:950,was:1150,badge:"",tag:"featured",image:"photo-1601049541289-9b1b7bbbfe19"},
  {id:"lipstick-liner",name:"Everyday Define Lip Pencil",category:"Lip care",group:"lipstick",price:890,was:0,badge:"",tag:"featured",image:"photo-1596462502278-27bfdc403348"},
  {id:"facecare-facewash",name:"Fresh Start Cream Cleanser",category:"Face care",group:"facecare",price:1550,was:1850,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1556229010-6c3f2c9ca5f8"},
  {id:"facecare-serum",name:"Bright Side Vitamin Serum",category:"Face care",group:"facecare",price:3150,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1608248543803-ba4f8c70ae0b"},
  {id:"facecare-cream",name:"Daily Soft Face Cream",category:"Face care",group:"facecare",price:2250,was:2700,badge:"",tag:"featured",image:"photo-1601049541289-9b1b7bbbfe19"},
  {id:"facecare-toner",name:"Petal Water Balancing Toner",category:"Face care",group:"facecare",price:1850,was:0,badge:"",tag:"featured",image:"photo-1570172619644-dfd03ed5d881"},
  {id:"bodycare-lotion",name:"Bare Soft Body Lotion",category:"Body care",group:"bodycare",price:1850,was:2200,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1601049541289-9b1b7bbbfe19"},
  {id:"bodycare-scrub",name:"Slow Sunday Sugar Polish",category:"Body care",group:"bodycare",price:2150,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1608248543803-ba4f8c70ae0b"},
  {id:"bodycare-oil",name:"After Hours Body Oil",category:"Body care",group:"bodycare",price:2450,was:2900,badge:"",tag:"featured",image:"photo-1596755389378-c31d21fd1273"},
  {id:"bodycare-wash",name:"Soft Landing Body Wash",category:"Body care",group:"bodycare",price:1450,was:0,badge:"",tag:"featured",image:"photo-1556229010-6c3f2c9ca5f8"},
  {id:"accessories-roller",name:"Rose Quartz Facial Roller",category:"Beauty tools",group:"accessories",price:1850,was:2200,badge:"BESTSELLER",tag:"bestsellers",image:"photo-1512496015851-a90fb38ba796"},
  {id:"accessories-headband",name:"Cloud Soft Spa Headband",category:"Beauty tools",group:"accessories",price:850,was:0,badge:"JUST LANDED",tag:"new",image:"photo-1522335789203-aabd1fc54bc9"},
  {id:"accessories-sponge",name:"Soft Touch Beauty Sponge Set",category:"Beauty tools",group:"accessories",price:1150,was:1350,badge:"",tag:"featured",image:"photo-1596462502278-27bfdc403348"},
  {id:"accessories-mirror",name:"Pocket Glow Compact Mirror",category:"Beauty tools",group:"accessories",price:1250,was:0,badge:"",tag:"featured",image:"photo-1526045478516-99145907023c"}
];

const categoryDetails = {
  perfume:{title:"Fragrance",description:"A beautiful scent has a way of making a moment yours. Find the one that feels like you."},
  makeup:{title:"Makeup",description:"Easy-to-love colour and beauty essentials for getting ready your way."},
  skincare:{title:"Skincare",description:"Meet the feel-good cleansers, hydrators and everyday essentials your skin will love."},
  shampoo:{title:"Hair care",description:"Gentle cleansing and nourishing care for the hair you love living in."},
  lipstick:{title:"Lip care",description:"Find the colour, the gloss and that just-right shade that feels like you."},
  facecare:{title:"Face care",description:"Face-loving everyday cleansers, creams and serums to make room for a little glow."},
  bodycare:{title:"Body care",description:"Make the everyday feel special with comforting body care made for your moment."},
  accessories:{title:"Beauty tools",description:"Meet the everyday tools and thoughtful extras that make getting ready feel lovely."}
};

const WHATSAPP_NUMBER = "923001234567";
const CART_STORAGE_KEY = "glowPakistanCart";
let cart = readCart();
let toastTimer;

function readCart(){
  const saved = localStorage.getItem(CART_STORAGE_KEY);
  if(!saved) return [];
  try{
    const parsed = JSON.parse(saved);
    if(!Array.isArray(parsed)) throw new Error("Cart is not a list");
    return parsed.filter(item => products.some(product => product.id === item.id) && Number.isInteger(item.quantity) && item.quantity > 0);
  }catch(error){
    localStorage.removeItem(CART_STORAGE_KEY);
    return [];
  }
}

function formatPrice(value){
  return "Rs. " + Number(value).toLocaleString("en-PK");
}

function imageUrl(image,width=800){
  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=${width}&q=85`;
}

function productCard(product){
  const discount = product.was ? Math.round((1-product.price/product.was)*100) : 0;
  return `<article class="product-card reveal"><div class="product-visual"><img src="${imageUrl(product.image)}" alt="${product.name}" loading="lazy"><span class="product-badge">${product.badge || (discount ? `${discount}% OFF` : "A LITTLE FAVOURITE")}</span><button class="product-fav" type="button" aria-label="Add ${product.name} to wishlist"><i class="fa-regular fa-heart"></i></button><button class="quick-add" type="button" data-add="${product.id}">ADD TO BAG <i class="fa-solid fa-arrow-right"></i></button></div><div class="product-info"><span class="product-category">${product.category}</span><h3>${product.name}</h3><div class="product-prices"><b>${formatPrice(product.price)}</b>${product.was ? `<del>${formatPrice(product.was)}</del>` : ""}</div><div class="product-rating">★★★★★ <span>(4.9)</span></div></div></article>`;
}

function searchResult(product){
  return `<a class="search-result" href="${product.group}.html"><img src="${imageUrl(product.image,120)}" alt="" loading="lazy"><span>${product.name}<small>${formatPrice(product.price)} · ${product.category}</small></span></a>`;
}

function saveCart(){
  localStorage.setItem(CART_STORAGE_KEY,JSON.stringify(cart));
  renderCart();
}

function addToCart(id){
  const product = products.find(item => item.id === id);
  if(!product) return;
  const existing = cart.find(item => item.id === id);
  if(existing) existing.quantity += 1;
  else cart.push({id,quantity:1});
  saveCart();
  showToast(`${product.name} added to your bag.`);
}

function changeQuantity(id,amount){
  const item = cart.find(entry => entry.id === id);
  if(!item) return;
  item.quantity += amount;
  if(item.quantity <= 0) cart = cart.filter(entry => entry.id !== id);
  saveCart();
}

function removeFromCart(id){
  cart = cart.filter(item => item.id !== id);
  saveCart();
}

function renderCart(){
  const count = cart.reduce((total,item) => total + item.quantity,0);
  const total = cart.reduce((sum,item) => {
    const product = products.find(entry => entry.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  },0);
  document.querySelectorAll(".cart-count").forEach(element => element.textContent = count);
  document.querySelectorAll(".drawer-count").forEach(element => element.textContent = `(${count})`);
  const drawer = document.querySelector(".cart-drawer");
  if(!drawer) return;
  drawer.classList.toggle("empty",count === 0);
  const items = drawer.querySelector(".cart-items");
  items.innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    return `<article class="cart-row"><img src="${imageUrl(product.image,180)}" alt="${product.name}"><div><div class="cart-row-title">${product.name}</div><div class="cart-row-category">${product.category}</div><div class="cart-row-price">${formatPrice(product.price)}</div><div class="quantity-control"><button type="button" data-quantity="-1" data-id="${product.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-quantity="1" data-id="${product.id}" aria-label="Increase quantity">+</button></div></div><button class="remove-item" type="button" data-remove="${product.id}" aria-label="Remove ${product.name}"><i class="fa-regular fa-trash-can"></i></button></article>`;
  }).join("");
  drawer.querySelector(".cart-total b").textContent = formatPrice(total);
}

function showToast(message){
  const toast = document.querySelector(".toast");
  if(!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"),2600);
}

function renderCategory(){
  const category = document.body.dataset.category;
  const items = products.filter(product => product.group === category);
  const grid = document.querySelector("#category-products");
  if(!grid) return;
  document.querySelectorAll("[data-category-count]").forEach(element => element.textContent = items.length);
  const search = document.querySelector("#category-search");
  const price = document.querySelector("#price-filter");
  const sort = document.querySelector("#sort-products");
  function update(){
    const query = search.value.trim().toLowerCase();
    const maxPrice = price.value === "all" ? Infinity : Number(price.value);
    const filtered = items.filter(product => product.name.toLowerCase().includes(query) && product.price <= maxPrice);
    if(sort.value === "low") filtered.sort((a,b) => a.price-b.price);
    if(sort.value === "high") filtered.sort((a,b) => b.price-a.price);
    if(sort.value === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));
    grid.innerHTML = filtered.map(productCard).join("");
    document.querySelectorAll("[data-result-count]").forEach(element => element.textContent = filtered.length);
    const empty = document.querySelector(".no-results");
    empty.hidden = filtered.length !== 0;
    observeReveals();
  }
  [search,price,sort].forEach(element => element.addEventListener(element === search ? "input" : "change",update));
  update();
}

function renderHome(filter="featured"){
  const grid = document.querySelector("#home-products");
  if(!grid) return;
  const picks = products.filter(product => product.tag === filter).slice(0,4);
  grid.innerHTML = picks.map(productCard).join("");
  observeReveals();
}

function openCart(){
  document.querySelector(".cart-drawer").classList.add("open");
  document.querySelector(".drawer-overlay").classList.add("open");
  document.querySelector(".cart-drawer").setAttribute("aria-hidden","false");
  document.body.classList.add("no-scroll");
}

function closeCart(){
  document.querySelector(".cart-drawer").classList.remove("open");
  document.querySelector(".drawer-overlay").classList.remove("open");
  document.querySelector(".cart-drawer").setAttribute("aria-hidden","true");
  document.body.classList.remove("no-scroll");
}

function openSearch(){
  const panel = document.querySelector(".search-panel");
  panel.classList.add("open");
  panel.setAttribute("aria-hidden","false");
  window.setTimeout(() => panel.querySelector("input").focus(),180);
}

function closeSearch(){
  const panel = document.querySelector(".search-panel");
  panel.classList.remove("open");
  panel.setAttribute("aria-hidden","true");
}

function observeReveals(){
  const elements = document.querySelectorAll(".reveal:not(.visible)");
  if(!("IntersectionObserver" in window)){
    elements.forEach(element => element.classList.add("visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },{threshold:.12});
  elements.forEach(element => observer.observe(element));
}

document.addEventListener("click",event => {
  const addButton = event.target.closest("[data-add]");
  if(addButton){addToCart(addButton.dataset.add);return;}
  const quantityButton = event.target.closest("[data-quantity]");
  if(quantityButton){changeQuantity(quantityButton.dataset.id,Number(quantityButton.dataset.quantity));return;}
  const removeButton = event.target.closest("[data-remove]");
  if(removeButton){removeFromCart(removeButton.dataset.remove);return;}
  if(event.target.closest(".cart-toggle")){openCart();return;}
  if(event.target.closest(".drawer-close") || event.target.classList.contains("drawer-overlay")){closeCart();return;}
  if(event.target.closest(".continue-shopping")){closeCart();return;}
  if(event.target.closest(".search-toggle")){openSearch();return;}
  if(event.target.closest(".search-close")){closeSearch();return;}
  const menuToggle = event.target.closest(".menu-toggle");
  if(menuToggle){
    const nav = document.querySelector(".main-nav");
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded",String(isOpen));
    menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? "fa-xmark" : "fa-bars"}"></i>`;
    return;
  }
  if(event.target.closest(".product-fav")){showToast("Your favourites are saved for another day.");return;}
  if(event.target.closest(".checkout-button")){
    if(!cart.length){showToast("Your bag is empty.");return;}
    const lines = cart.map(item => {
      const product = products.find(entry => entry.id === item.id);
      return `${product.name} x ${item.quantity} — ${formatPrice(product.price * item.quantity)}`;
    });
    const total = cart.reduce((sum,item) => sum + products.find(product => product.id === item.id).price * item.quantity,0);
    const message = `Hello GLOW PAKISTAN! I'd like to place an order:\n${lines.join("\n")}\nTotal: ${formatPrice(total)}`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
  }
});

document.querySelectorAll(".product-tab").forEach(tab => {
  tab.addEventListener("click",() => {
    document.querySelectorAll(".product-tab").forEach(item => item.classList.remove("active"));
    tab.classList.add("active");
    renderHome(tab.dataset.homeFilter);
  });
});

const globalSearch = document.querySelector(".search-panel input");
globalSearch.addEventListener("input",() => {
  const query = globalSearch.value.trim().toLowerCase();
  const results = document.querySelector(".search-results");
  results.innerHTML = query ? products.filter(product => `${product.name} ${product.category}`.toLowerCase().includes(query)).slice(0,8).map(searchResult).join("") : "";
});

document.querySelectorAll(".newsletter-form").forEach(form => {
  form.addEventListener("submit",event => {
    event.preventDefault();
    const email = new FormData(form).get("email");
    if(!email) return;
    form.reset();
    showToast("You’re on the list. A little glow is headed your way.");
  });
});

const contactForm = document.querySelector(".contact-form");
if(contactForm){
  contactForm.addEventListener("submit",event => {
    event.preventDefault();
    const fields = new FormData(contactForm);
    const name = fields.get("name");
    const email = fields.get("email");
    const phone = fields.get("phone") || "Not provided";
    const message = fields.get("message");
    const subject = encodeURIComponent(`GLOW PAKISTAN enquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\n\n${message}`);
    window.location.href = `mailto:hello@glowpakistan.com?subject=${subject}&body=${body}`;
    contactForm.querySelector(".form-feedback").textContent = "Your email app is opening with your message. You can also reach us at hello@glowpakistan.com.";
  });
}

document.querySelectorAll("[data-whatsapp]").forEach(link => {
  link.href = `https://wa.me/${WHATSAPP_NUMBER}`;
});
document.querySelectorAll(".footer-bottom").forEach(footer => {
  footer.firstElementChild.textContent = `© ${new Date().getFullYear()} GLOW PAKISTAN. Made with care.`;
});

renderCart();
if(document.body.dataset.page === "category") renderCategory();
if(document.body.dataset.page === "home") renderHome();
observeReveals();
