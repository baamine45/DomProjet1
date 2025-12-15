document.addEventListener("DOMContentLoaded", () => {
  const totalElement = document.querySelector(".total");
  const cards = document.querySelectorAll(".card");

  // Fonction pour mettre à jour le prix total
  function updateTotal() {
    let total = 0;
    cards.forEach(card => {
      const unitPrice = parseFloat(card.querySelector(".unit-price").textContent);
      const quantity = parseInt(card.querySelector(".quantity").textContent);
      total += unitPrice * quantity;
    });
    totalElement.textContent = total + " $";
  }

  // Parcours chaque produit pour ajouter les écouteurs d'événements
  cards.forEach(card => {
    const plusBtn = card.querySelector(".fa-plus-circle");
    const minusBtn = card.querySelector(".fa-minus-circle");
    const trashBtn = card.querySelector(".fa-trash-alt");
    const heartBtn = card.querySelector(".fa-heart");
    const quantitySpan = card.querySelector(".quantity");

    // Augmenter la quantité
    plusBtn.addEventListener("click", () => {
      quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
      updateTotal();
    });

    // Diminuer la quantité (minimum 0)
    minusBtn.addEventListener("click", () => {
      let qty = parseInt(quantitySpan.textContent);
      if (qty > 0) {
        quantitySpan.textContent = qty - 1;
        updateTotal();
      }
    });

    // Supprimer l'article
    trashBtn.addEventListener("click", () => {
      card.parentElement.remove();
      updateTotal();
    });

    // Ajouter/supprimer le cœur rempli (aimer)
    heartBtn.addEventListener("click", () => {
      heartBtn.classList.toggle("fas");
      heartBtn.classList.toggle("far");
      heartBtn.classList.toggle("text-danger");
    });
  });
});   