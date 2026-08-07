document.addEventListener("DOMContentLoaded", () => {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");

  // Filter products by category
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;

      productCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Highlight a product card when clicked
  productCards.forEach((card) => {
    card.addEventListener("click", () => {
      productCards.forEach((c) => c.classList.remove("selected"));
      card.classList.add("selected");
    });
  });

  // Default: highlight the second product like the initial mock state
  if (productCards[1]) {
    productCards[1].classList.add("selected");
  }
});
