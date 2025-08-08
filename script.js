document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('cardsContainer');

  fetch("https://www.thecocktaildb.com/api/json/v1/1/filter.php?c=Cocktail")
    .then(response => response.json())
    .then(data => {
      const drinks = data.drinks.slice(0, 6); // 6 cócteles
      drinks.forEach(drink => {
        const card = document.createElement('div');
        card.className = 'col-md-4';

        card.innerHTML = `
          <div class="card custom-card h-100">
            <img src="${drink.strDrinkThumb}" class="card-img-top" alt="${drink.strDrink}">
            <div class="card-body">
              <h5 class="card-title">${drink.strDrink}</h5>
              <p class="card-text">Cóctel refrescante para disfrutar en cualquier ocasión. ID: ${drink.idDrink}</p>
            </div>
          </div>
        `;
        container.appendChild(card);
      });
    })
    .catch(error => {
      container.innerHTML = `<p class="text-danger text-center">❌ Ocurrió un error al obtener los datos.</p>`;
      console.error("Error al consumir la API:", error);
    });
});
