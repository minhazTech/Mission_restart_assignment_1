
// categories array to hold the category names
const categories = [
    "All",
    "Electronics",
    "Men's Clothing",
    "Women's Clothing"
  ];
// Get the container element where buttons will be rendered
  const container = document.getElementById("categoryButtons");

  let activeCategory = "All";
// Function to render category buttons
  function renderButtons() {
   
    container.innerHTML = "";
// Create and append buttons for each category
    categories.forEach(category => {
      const button = document.createElement("button");
      button.textContent = category;

      button.className = `
        px-2 py-1 text-sm rounded-full border transition
        ${activeCategory === category 
          ? "bg-blue-500 text-white border-blue-500"
          : "bg-white text-gray-600 border-gray-300 hover:bg-gray-100"}
      `;

      button.onclick = () => {
        activeCategory = categories.find(cat => cat === category) || "All";
        renderButtons();
        console.log("Selected:", activeCategory); // use this for filtering
      };

      container.appendChild(button);
    });
  }
renderButtons();


  

  const loadProducts = async() => {
    const url = `https://fakestoreapi.com/products ${activeCategory !== "All" ? `/category/${activeCategory}` : ''}`;
    const response = await fetch(url);
    const products = await response.json();
    displayProducts(products);
  }

  
const showProductDetails = (product) => {
    alert(`Title: ${product.title}\nPrice: $${product.price}\nDescription: ${product.description}`);
  } 



  const displayProducts = (products) => {
    const productContainer = document.getElementById ('productContainer');
    
        products.forEach(product => {
  const productCard = document.createElement('div');
  productCard.className =
    'bg-white rounded-lg shadow-md transition transform hover:scale-105 hover:shadow-lg duration-300 cursor-pointer h-full';

  productCard.innerHTML = `
    <div class="card bg-base-100 rounded-lg overflow-hidden h-full flex flex-col">

      <!-- Image -->
      <figure class="h-48 w-full overflow-hidden bg-gray-100">
        <img 
          src="${product.image}" 
          alt="${product.title}" 
          class="h-full w-full object-cover"
        />
      </figure>

      <!-- Content -->
      <div class="flex flex-col flex-grow">

        <!-- Category + Rating -->
        <div class="flex justify-between items-center mb-2 px-4 pt-4">
          <span class="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full">
            ${product.category}
          </span>

          <div class="flex items-center text-sm text-gray-500">
            <span class="text-yellow-400 mr-1">${product.rating.rate}</span>
            ${product.rating.count} reviews
          </div>
        </div>

        <!-- Title -->
        <h2 class="font-semibold text-gray-800 text-sm mb-2 px-4 line-clamp-2">
          ${product.title}
        </h2>

        <!-- Price -->
        <p class="font-bold text-lg mb-4 px-4">${product.price}</p>

        <!-- Buttons (stick to bottom) -->
        <div class="mt-auto flex gap-2 px-4 mb-4">
          <button class=" details-btn flex-1 border rounded-lg py-2 text-sm text-gray-600 hover:bg-gray-100">
            Details
          </button>

          <button class="flex-1 rounded-lg py-2 text-sm text-white" style="background-color:#8100D1;">
            Add
          </button>
        </div>

      </div>
    </div>
  `;
const detailsBtn = productCard.querySelector('.details-btn');
detailsBtn.addEventListener('click', () => showProductDetails(product)); 


  productContainer.appendChild(productCard);
});
 }

    loadProducts();
