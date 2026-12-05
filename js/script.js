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

// Форма обратной связи через Formspree
const form = document.getElementById('callbackForm');
const formMsg = document.getElementById('formMsg');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      });
      if (response.ok) {
        form.reset();
        formMsg.textContent = '✅ Спасибо! Мы свяжемся с вами в ближайшее время.';
        setTimeout(() => formMsg.textContent = '', 5000);
      } else {
        formMsg.textContent = '❌ Ошибка отправки. Попробуйте позже.';
      }
    } catch (error) {
      formMsg.textContent = '❌ Ошибка сети. Проверьте подключение.';
    }
  });
}