
const products = [
  { id: 1, name: "Smartphone", category: "Electronics", price:20000, rating: 4.5, image: "https://media.gettyimages.com/id/1299655280/photo/apps-installed-on-a-samsung-galaxy-s21-smart-phone.jpg?s=612x612&w=0&k=20&c=w6rUAXJgmXJ8YMwqy5Ry59Vfw_334GYn72ZNsapmdlQ="},
  { id: 2, name: "T-Shirt", category: "Clothing", price:500, rating: 4.0, image: "https://static.vecteezy.com/system/resources/previews/028/252/048/non_2x/men-s-t-shirt-realistic-mockup-in-different-colors-ai-generated-photo.jpg" },
  { id: 3, name: "Book - JavaScript Mastery", category: "Books", price:500, rating: 4.8, image: "https://file-uploads.teachablecdn.com/40dce6a0c9e94390b88ab7a8376abae1/e0adfd181e324fb5b83aad70cad97dda" },
  { id: 4, name: "Laptop", category: "Electronics", price:50000, rating: 4.7, image: "https://cdn.thewirecutter.com/wp-content/media/2024/11/cheapgaminglaptops-2048px-7981.jpg" },
  { id: 5, name: "Jeans", category: "Clothing", price:450, rating: 4.2, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaOf2NPoQg5PrHHGo0B8DFzALVOd3fBE3BCg&s" },
  { id: 6, name: "Headphones", category: "Electronics", price:500, rating: 4.6, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aGVhZHBob25lc3xlbnwwfHwwfHx8MA%3D%3D" },
];

const container = document.getElementById("productContainer");
const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sort");
const cartCounter = document.getElementById("cartCount");

let cartCount = 0;

function displayProducts(items) {
  container.innerHTML = "";
  items.forEach((product) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>Category: ${product.category}</p>
      <p>Price: $${product.price}</p>
      <p>⭐ ${product.rating}</p>
      <button onclick="addToCart()">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}


function addToCart() {
  cartCount++;
  cartCounter.textContent = cartCount;
  showToast("✅ Product added to cart!");
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.textContent = message;
  toast.className = "toast";
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}


function filterProducts() {
  const searchText = searchInput.value.toLowerCase();
  const category = categoryFilter.value;
  const sortValue = sortSelect.value;

  let filtered = products.filter((p) =>
    p.name.toLowerCase().includes(searchText)
  );

  if (category !== "All") {
    filtered = filtered.filter((p) => p.category === category);
  }

  if (sortValue === "priceLowHigh") filtered.sort((a, b) => a.price - b.price);
  if (sortValue === "priceHighLow") filtered.sort((a, b) => b.price - a.price);
  if (sortValue === "ratingHighLow") filtered.sort((a, b) => b.rating - a.rating);

  displayProducts(filtered);
}


searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
sortSelect.addEventListener("change", filterProducts);


displayProducts(products);

const style = document.createElement("style");
style.innerHTML = `
.toast {
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: #10b981;
  color: white;
  padding: 0.8rem 1.2rem;
  border-radius: 5px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.2);
  animation: fadeInOut 2s ease;
}

@keyframes fadeInOut {
  0% {opacity: 0; transform: translateY(20px);}
  10%,90% {opacity: 1; transform: translateY(0);}
  100% {opacity: 0; transform: translateY(20px);}
}`;
document.head.appendChild(style);
