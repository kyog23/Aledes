document.addEventListener("DOMContentLoaded", async () => {
  const apiUrl = "https://fakestoreapi.com/products?limit=6";

  try {
    const res = await fetch(apiUrl);
    const data = await res.json();

    const product = data[0]; // ambil produk pertama
    renderDetail(product);
  } catch (error) {
    console.error("Gagal memuat produk:", error);
  }
});

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0
  }).format(number * 16000); // konversi rupiah
}

function renderDetail(product) {
  const harga = Math.round(product.price * 16000); // simpan harga dalam angka bulat
  const detailHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8 border p-6 rounded">
      <div>
        <img src="${product.image}" alt="${product.title}" class="w-full max-w-md mx-auto object-contain h-80" />
        <div class="mt-4 flex space-x-2 justify-center">
          <img src="${product.image}" alt="Varian" class="w-16 h-16 object-cover border-2 border-black p-1 rounded" />
          <img src="${product.image}" alt="Varian 2" class="w-16 h-16 object-cover p-1 rounded" />
        </div>
        <p class="text-sm text-center mt-2">2 Warna Tersedia</p>
      </div>

      <div class="space-y-4">
        <h1 class="text-2xl italic font-semibold">${product.title}</h1>
        <p class="text-sm text-gray-500">${product.category}</p>
        <p class="text-xl font-semibold">${formatRupiah(product.price)}</p>

        <div>
          <p class="text-sm font-semibold mb-2">PILIH SIZE YANG TERSEDIA</p>
          <div class="border rounded w-32">
            <div class="border-b px-3 py-1 font-bold text-xs tracking-widest">UKURAN</div>
            <button class="w-full text-left px-3 py-1 hover:bg-gray-100">36</button>
            <button class="w-full text-left px-3 py-1 hover:bg-gray-100">36.5</button>
            <button class="w-full text-left px-3 py-1 hover:bg-gray-100">37</button>
            <button class="w-full text-left px-3 py-1 hover:bg-gray-100">38</button>
          </div>
        </div>

        <div class="flex items-center space-x-2 mt-4">
          <button id="tambahKeranjang" class="bg-black text-white px-6 py-2 text-sm font-semibold tracking-wider flex items-center space-x-2 hover:bg-gray-800">
            <span>TAMBAH KE KERANJANG</span>
            <span>&rarr;</span>
          </button>
          <button class="border px-3 py-2 rounded hover:bg-gray-100 text-xl">♡</button>
        </div>
      </div>
    </div>
  `;

  document.querySelector("main").innerHTML = detailHTML;

  // Tambah event listener setelah render
  document.querySelector("#tambahKeranjang").addEventListener("click", () => {
    const keranjang = JSON.parse(localStorage.getItem("keranjang")) || [];

    const itemBaru = {
      id: product.id,
      title: product.title,
      image: product.image,
      price: harga,
      quantity: 1,
      size: 40
    };

    // Cek apakah produk sudah ada
    const sudahAda = keranjang.find(item => item.id === itemBaru.id);
    if (!sudahAda) {
      keranjang.push(itemBaru);
    }

    localStorage.setItem("keranjang", JSON.stringify(keranjang));
    alert("Produk berhasil ditambahkan ke keranjang!");
  });
}
