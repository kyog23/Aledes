document.addEventListener("DOMContentLoaded", async () => {
    const grid = document.getElementById("product-grid");

    try {
      const res = await fetch("https://fakestoreapi.com/products?limit=6");
      const products = await res.json();

      grid.innerHTML = products.map(product => `
        <a href="profil.html" class="block border p-4 rounded-lg hover:shadow-md transition">
          <img src="${product.image}" alt="${product.title}" class="h-40 w-full object-contain mb-2" />
          <h3 class="text-sm font-semibold truncate mb-1">${product.title}</h3>
          <p class="text-sm text-gray-600">${product.category}</p>
          <p class="text-md font-bold mt-1">${formatRupiah(product.price)}</p>
        </a>
      `).join("");
    } catch (err) {
      grid.innerHTML = "<p class='col-span-full text-center text-red-500'>Gagal memuat produk.</p>";
    }
  });

  function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0
    }).format(number * 16000); // Konversi kasar dari USD ke IDR
  }