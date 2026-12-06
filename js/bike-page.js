(function () {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');
  const bike = BIKES[id];
  const box = document.getElementById('bikeContent');

  if (!bike) {
    box.innerHTML = `
      <div class="bike__empty">
        <h1>Скоро здесь</h1>
        <p>Эта страница появится, когда добавим мотоцикл в парк.
           Вернитесь в <a href="rental.html">каталог аренды</a>.</p>
      </div>`;
    return;
  }

  document.title = `${bike.name} — аренда в YAKAHOSU`;

  box.innerHTML = `
    <a href="rental.html" class="bike__back">← Все мотоциклы</a>
    <div class="bike__grid">
      <div class="bike__photo">
        <img src="${bike.photo}" alt="${bike.name}" onerror="this.parentNode.classList.add('bike__photo--empty')">
      </div>
      <div class="bike__info">
        <span class="tag">${bike.type}</span>
        <h1>${bike.name}</h1>
        <p class="bike__short">${bike.short}</p>
        <div class="price-table bike__prices">
          <div class="price-row price-row--head"><span>Тариф</span><span>Цена</span></div>
          ${bike.prices.map(p => `<div class="price-row"><span>${p.label}</span><span>${p.value}</span></div>`).join('')}
        </div>
        <dl class="bike__specs">
          <div><dt>Двигатель</dt><dd>${bike.engine}</dd></div>
          <div><dt>Мощность</dt><dd>${bike.power}</dd></div>
          <div><dt>Год</dt><dd>${bike.year}</dd></div>
        </dl>
        <a href="contacts.html" class="btn btn--primary">Забронировать</a>
      </div>
    </div>
    <div class="bike__details">
      <h2>Описание</h2>
      <p>${bike.description}</p>
      <h2>Что включено</h2>
      <ul class="list">
        ${bike.features.map(f => `<li>${f}</li>`).join('')}
      </ul>
      <h2>Условия</h2>
      <p>${bike.conditions}</p>
    </div>
  `;
})();