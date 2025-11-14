 const mainButton = document.querySelector('.hero-text button');

mainButton.addEventListener('click', () => {
  alert("Вы переходите к покупке PS5! 🎮");
});

const productButtons = document.querySelectorAll('.card button');

productButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    const productName = e.target.parentElement.querySelector('h3').innerText;
    alert(`${productName} добавлен в корзину! 🛒`);
  });
});
