
// Fetching the Api and turning it into a JSON



const API_URL = "https://fakestoreapi.com/products";
const container = document.getElementById("products");
async function loadProducts() {
    try{
        const response = await fetch(API_URL);
        if(!response.ok) throw new Error ("Failed to fetch products");
        const products = await response.json();
        

        container.innerHTML = products.map(products => `
            <div class = "product ">
            <img src = "${products.image}" alt = "${products.title}">
            <h3> ${products.title}</h3>
            <p>${products.description.substring(0,80)}....</p>
            <div class = "price"> ${products.price}$</div>
            <div class ="popup"> Click to rearrange the products </div>

            </div>`).join("");        
            enableDragAndDrop();
        }
    catch(err){
        container.innerHTML = `<p style = "color:red;">${err.message}</p>`;
    }
    
}
loadProducts();



// Drag & Drop Feature 
function enableDragAndDrop() {
  let draggingEl = null;

  container.addEventListener("dragstart", (e) => {
    const card = e.target.closest(".product");
    if (!card) return;
    draggingEl = card;
    card.classList.add("dragging");
    card.setAttribute("aria-grabbed", "true");
    e.dataTransfer.setData("text/plain", card.dataset.id);
    e.dataTransfer.effectAllowed = "move";
    card.style.opacity = "0.7";
  });

  container.addEventListener("dragend", () => {
    if (!draggingEl) return;
    draggingEl.classList.remove("dragging");
    draggingEl.setAttribute("aria-grabbed", "false");
    draggingEl.style.opacity = "";
    draggingEl = null;
    saveOrderToSession();
  });

  container.addEventListener("dragover", (e) => {
    e.preventDefault(); // allow drop
    if (!draggingEl) return;

    const afterEl = getInsertionPoint(container, e.clientY);
    if (!afterEl) {
      container.appendChild(draggingEl);
    } else {
      container.insertBefore(draggingEl, afterEl);
    }
  });

  container.addEventListener("drop", (e) => {
    e.preventDefault();
    saveOrderToSession();
  });
}

/**
 * Find the element that should come AFTER the dragged item,
 * based on pointer Y position. If null, append to end.
 */
function getInsertionPoint(container, mouseY) {
  const cards = [...container.querySelectorAll(".product:not(.dragging)")];
  let closest = { offset: Number.NEGATIVE_INFINITY, element: null };

  for (const card of cards) {
    const rect = card.getBoundingClientRect();
    const offset = mouseY - (rect.top + rect.height / 2);
    if (offset < 0 && offset > closest.offset) {
      closest = { offset, element: card };
    }
  }
  return closest.element;
}
