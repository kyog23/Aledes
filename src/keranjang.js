document.addEventListener("DOMContentLoaded", function () {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  const cartContainer = document.getElementById("cart-items");
  const totalHargaEl = document.getElementById("total-harga");

  function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    if (cartItems.length === 0) {
      cartContainer.innerHTML = "<p class='text-center text-gray-500'>Keranjang kosong.</p>";
      totalHargaEl.textContent = "0";
      return;
    }

    cartItems.forEach((item, index) => {
      const itemTotal = item.price * item.quantity;
      total += itemTotal;

      const itemEl = document.createElement("div");
      itemEl.className = "flex items-center justify-between border-b pb-4";
      itemEl.innerHTML = `
        <div>
          <h3 class="font-semibold">${item.name}</h3>
          <p>Harga: Rp ${item.price.toLocaleString()} x ${item.quantity}</p>
        </div>
        <div>
          <button onclick="hapusItem(${index})" class="bg-red-500 text-white px-3 py-1 rounded">Hapus</button>
        </div>
      `;
      cartContainer.appendChild(itemEl);
    });

    totalHargaEl.textContent = total.toLocaleString();
  }

  window.hapusItem = function(index) {
    cartItems.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cartItems));
    renderCart();
  }

  renderCart();
});
