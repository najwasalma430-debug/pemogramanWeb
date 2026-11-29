//indikator bahwa file JS berhasil dimuat
console.log("JavaScript Poliban DigiCraft Studio siap digunakan.");


/*A. LOGIKA UNTUK HALAMAN PRODUK (produk.html)*/

// 1. Fungsi Konfirmasi Pemesanan Paket Layanan
function pesanPaket(namaPaket, harga) {
    let Konfirmasi = confirm(
        "Anda memilih paket: " + namaPaket+ " ("+ harga + ") \n" +
        "Apakah anda ingin melanjutkan ke halaman formulir kontak"
    );

    if (Konfirmasi) {
        //Redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html";
    }
}

// 2. Fungsi simulasi hitung estimasi biaya
function hitungEstimasi (){
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById("hasil-estimasi");

    // validasi pemilihan paket dasar
    if (!paketSelect.value) {
        alert("peringatan: silakan pilih salah satu paket layanan terlebih dahulu!");
        return;
    }
    let hargaDasar = parseInt(paketSelect.value);
    let biayaTambahan = parseInt(addonSelect.value);
    let total = hargaDasar + biayaTambahan;

    // tampilkan hasil ke DOM dengan format rupiah
    hasilText.innerText = "Rp" + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080";    
}



/*B. LOGIKA UNTUK HALAMAN KONTAK (kontak.html) - DYNAMIC FORM INPUT*/

// Hitungan indeks untuk penomoran field dinamis
let jumlahLink = 1;

// fungsi menambah inputan link referensi baru
function tambahInputLink() {
    jumlahLink++;

    // 1. ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. buat elemen baris wrapper baru (<div>)
    let divBaru = document.createElement("div");
    divBaru.className = "dynamic-input-row";
    divBaru.id = "referensi-row-" + jumlahLink;

    // masukkan template HTML untuk inputan baru beserta tombol hapus
    divBaru.innerHTML = `
    <input type="url" name="referensi_link[]" placeholder="https://contoh-wibsite-acuan-$ {jumlahLink}.com" class="input-dynamic">
    <button type="button" class="btn-hapus" onclick="hapusInputLink('$ {divBaru.id}')">Hapus</button>
    `;

    // sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("input link referensi ke-" + jumlahLink + "berhasil ditambahkan.");
}

// fungsi menghapus baris inputan tertentu
function hapusInputLink(rowId) {
    let barisTarget = document.getElementById(rowId);
    if (barisTarget) {
        barisTarget.remove();
        console.log("Elemen " + rowId + "berhasil dihapus.");
    }
}