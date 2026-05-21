//page_1_Menu_script.js

const menuItems = [
  { name: "Samosa", price: 40, category: "Starters", isVeg: true, description: "Crispy fried pastry with spiced potato filling", image: "https://placehold.co/300x160/f4a261/fff?text=Samosa" },
  { name: "Chicken Tikka", price: 180, category: "Starters", isVeg: false, description: "Juicy marinated chicken grilled to perfection", image: "https://placehold.co/300x160/e76f51/fff?text=Chicken+Tikka" },
  { name: "Veg Cutlet", price: 60, category: "Starters", isVeg: true, description: "Pan-fried vegetable cutlets with mint chutney", image: "https://placehold.co/300x160/2a9d8f/fff?text=Veg+Cutlet" },
  { name: "Paneer Butter Masala", price: 220, category: "Main Course", isVeg: true, description: "Creamy tomato-based paneer curry", image: "https://placehold.co/300x160/e9c46a/fff?text=Paneer+Masala" },
  { name: "Chicken Curry", price: 260, category: "Main Course", isVeg: false, description: "Classic spicy South Indian chicken curry", image: "https://placehold.co/300x160/f4a261/fff?text=Chicken+Curry" },
  { name: "Dal Tadka", price: 140, category: "Main Course", isVeg: true, description: "Yellow lentils tempered with cumin and garlic", image: "https://placehold.co/300x160/264653/fff?text=Dal+Tadka" },
  { name: "Veg Biryani", price: 180, category: "Biryani", isVeg: true, description: "Aromatic basmati rice cooked with vegetables", image: "https://placehold.co/300x160/2a9d8f/fff?text=Veg+Biryani" },
  { name: "Chicken Biryani", price: 240, category: "Biryani", isVeg: false, description: "Hyderabadi style dum biryani with raita", image: "https://placehold.co/300x160/264653/fff?text=Chicken+Biryani" },
  { name: "Mutton Biryani", price: 320, category: "Biryani", isVeg: false, description: "Slow-cooked mutton with fragrant saffron rice", image: "https://placehold.co/300x160/b5451b/fff?text=Mutton+Biryani" },
  { name: "Gulab Jamun", price: 60, category: "Desserts", isVeg: true, description: "Soft milk-solid dumplings soaked in sugar syrup", image: "https://placehold.co/300x160/e76f51/fff?text=Gulab+Jamun" },
  { name: "Rasmalai", price: 75, category: "Desserts", isVeg: true, description: "Soft cottage cheese discs in flavored milk", image: "https://placehold.co/300x160/e9c46a/fff?text=Rasmalai" },
  { name: "Mango Lassi", price: 80, category: "Beverages", isVeg: true, description: "Thick sweet mango yogurt drink", image: "https://placehold.co/300x160/f4a261/fff?text=Mango+Lassi" },
  { name: "Masala Chai", price: 30, category: "Beverages", isVeg: true, description: "Aromatic spiced Indian tea", image: "https://placehold.co/300x160/2a9d8f/fff?text=Masala+Chai" }
];

const categories = ["All", "Starters", "Main Course", "Biryani", "Desserts", "Beverages"];
let cart = [];
let activeCategory = "All";
function renderFilters() {
  const container = document.getElementById("filters");
  container.innerHTML = "";
  categories.forEach(function(cat) {
    const btn = document.createElement("button");
    btn.className = "filter-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.onclick = function() {
      activeCategory = cat;
      renderFilters();
      renderCards();
    };
    container.appendChild(btn);
  });
}

function renderCards() {
  const grid = document.getElementById("menu-grid");
  grid.innerHTML = "";
  const filtered = activeCategory === "All"
    ? menuItems
    : menuItems.filter(function(item) { return item.category === activeCategory; });
  filtered.forEach(function(item) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML =
      '<img class="card-img" src="' + item.image + '" alt="' + item.name + '">' +
      '<div class="card-body">' +
        '<div class="card-title">' +
          '<span class="veg-dot ' + (item.isVeg ? "veg" : "non-veg") + '"></span>' +
          item.name +
        '</div>' +
        '<p class="card-desc">' + item.description + '</p>' +
        '<div class="card-price">₹' + item.price + '</div>' +
        '<button class="add-btn">Add to Cart</button>' +
      '</div>';
    card.querySelector(".add-btn").onclick = function() {
      addToCart(item.name, item.price, this);
    };
    grid.appendChild(card);
  });
}



function addToCart(name, price, btn) {
  const existing = cart.find(function(i) { return i.name === name; });
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name: name, price: price, qty: 1 });
  }
  btn.textContent = "Added!";
  setTimeout(function() { btn.textContent = "Add to Cart"; }, 1000);
  updateCartBar();
  renderCartDrawer();
}

function updateCartBar() {
  const totalItems = cart.reduce(function(sum, i) { return sum + i.qty; }, 0);
  const totalAmount = cart.reduce(function(sum, i) { return sum + i.price * i.qty; }, 0);
  document.getElementById("cart-count").textContent = totalItems + " item" + (totalItems !== 1 ? "s" : "");
  document.getElementById("cart-total").textContent = "₹" + totalAmount;
}

function renderCartDrawer() {
  const container = document.getElementById("cart-items");
  const footer = document.getElementById("cart-footer");
  const drawerTotal = document.getElementById("drawer-total");
  container.innerHTML = "";
  if (cart.length === 0) {
    container.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
    footer.style.display = "none";
    return;
  }
  cart.forEach(function(item) {
    const row = document.createElement("div");
    row.className = "cart-item-row";
    row.innerHTML =
      '<div class="cart-item-name">' + item.name + '</div>' +
      '<div class="qty-controls">' +
        '<button class="qty-btn" data-action="dec" data-name="' + item.name + '">&#8722;</button>' +
        '<span class="qty-num">' + item.qty + '</span>' +
        '<button class="qty-btn" data-action="inc" data-name="' + item.name + '">&#43;</button>' +
      '</div>' +
      '<div class="cart-item-price">₹' + (item.price * item.qty) + '</div>';
    container.appendChild(row);
  });
  container.querySelectorAll(".qty-btn").forEach(function(btn) {
    btn.onclick = function() {
      changeQty(btn.dataset.name, btn.dataset.action);
    };
  });
  const total = cart.reduce(function(sum, i) { return sum + i.price * i.qty; }, 0);
  drawerTotal.textContent = "₹" + total;
  footer.style.display = "block";
}

function changeQty(name, action) {
  const idx = cart.findIndex(function(i) { return i.name === name; });
  if (idx === -1) return;
  if (action === "inc") {
    cart[idx].qty++;
  } else {
    cart[idx].qty--;
    if (cart[idx].qty === 0) cart.splice(idx, 1);
  }
  updateCartBar();
  renderCartDrawer();
}

function openCart() {
  document.getElementById("cart-drawer").classList.add("open");
  document.getElementById("cart-overlay").classList.add("open");
}

function closeCart() {
  document.getElementById("cart-drawer").classList.remove("open");
  document.getElementById("cart-overlay").classList.remove("open");
}

document.getElementById("view-cart-btn").onclick = openCart;
document.getElementById("close-cart-btn").onclick = closeCart;
document.getElementById("cart-overlay").onclick = closeCart;

document.getElementById("place-order-btn").onclick = function() {
  if (cart.length === 0) return;
  alert("Order placed successfully! Thank you for dining with Spice Junction.");
  cart = [];
  updateCartBar();
  renderCartDrawer();
  closeCart();
};

renderFilters();
renderCards();





