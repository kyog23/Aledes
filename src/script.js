document.addEventListener('DOMContentLoaded', () => {
  const productGrid = document.getElementById('product-grid');

  fetch('https://fakestoreapi.com/products?limit=6')
    .then(res => res.json())
    .then(products => {
      if (productGrid) {
        productGrid.innerHTML = '';
        products.forEach((p, i) => {
          // Simulasi diskon: setiap produk ganjil dapat diskon
          const discount = i % 2 === 0 ? 0 : Math.floor(Math.random() * 30) + 10;
          const oldPrice = discount > 0 ? Math.round(p.price / (1 - discount / 100)) : p.price;

          const card = document.createElement('div');
          card.className = 'border rounded p-4 transition-transform transform hover:shadow-lg hover:scale-105';

          card.innerHTML = `
            <a href="product.html?id=${p.id}">
              <img src="${p.image}" alt="${p.title}" class="mb-2 w-full h-40 object-contain rounded" />
              <h3 class="font-bold text-lg mb-1 truncate">${p.title}</h3>
              ${discount > 0
                ? `<p class="text-red-500 line-through text-sm">Rp ${oldPrice.toLocaleString()}</p>`
                : ''
              }
              <p class="font-bold text-base">Rp ${p.price.toLocaleString()}</p>
            </a>
          `;

          productGrid.appendChild(card);
        });
      }
    })
    .catch(error => {
      console.error('Gagal memuat produk:', error);
      if (productGrid) {
        productGrid.innerHTML = `<p class="text-red-500">Gagal memuat produk. Silakan coba lagi nanti.</p>`;
      }
    });
});
