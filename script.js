const produkContainer = document.querySelector(".produk-container");

const produkList = [
  {
    nama: "Buket Ulang Tahun",
    harga: "Rp150.000",
    gambar: "img/bunga5.jpg"
  },
  {
    nama: "Buket Graduation",
    harga: "Rp180.000",
    gambar: "img/bunga2.jpg"
  },
  {
    nama: "Buket PhotoCard Bias",
    harga: "Rp200.000",
    gambar: "img/bunga6.jpg"
  }
];

produkList.forEach(produk => {
  const div = document.createElement("div");
  div.className = "produk-item";
  div.innerHTML = `
    <img src="${produk.gambar}" alt="${produk.nama}" />
    <h3>${produk.nama}</h3>
    <p>Harga: ${produk.harga}</p>
  `;
  produkContainer.appendChild(div);
});

// Form Kontak
document.getElementById("formKontak").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("statusPesan").textContent = "Pesan berhasil dikirim!";
  this.reset();
});
