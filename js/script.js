// Бургер-меню
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
if (burger && nav) {
  burger.addEventListener('click', () => {
    nav.classList.toggle('open');
    burger.classList.toggle('active');
  });
  nav.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => nav.classList.remove('open'))
  );
}

// Год в футере
document.querySelectorAll('#year').forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Форма обратной связи (демо, без бэкенда)
const form = document.getElementById('callbackForm');
const formMsg = document.getElementById('formMsg');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (!data.name || !data.phone) return;
    // Здесь можно отправить на сервер:
    // fetch('/api/callback', {method:'POST', body: JSON.stringify(data)})
    form.reset();
    formMsg.textContent = '✅ Спасибо! Мы свяжемся с вами в ближайшее время.';
    setTimeout(() => formMsg.textContent = '', 5000);
  });
}