// Menampilkan pesan sambutan saat tombol diklik
function showWelcome() {
    alert('Halo! Terima kasih sudah mengunjungi website saya 😊');
}

// Mengubah tema terang ↔ gelap dan menyimpannya ke localStorage
function toggleTheme() {
    // Menambah / menghapus class "dark" pada body
    document.body.classList.toggle("dark");

    // Mengambil tombol ganti tema
    const btn = document.querySelector(".theme-btn");

    // Jika mode gelap aktif
    if (document.body.classList.contains("dark")) {
        // Simpan tema gelap
        localStorage.setItem("theme", "dark");

        // Ubah teks tombol
        if (btn) btn.innerText = "☀ Mode Terang";
    } else {
        // Simpan tema terang
        localStorage.setItem("theme","light");

        // Ubah teks tombol
        if (btn) btn.innerText = "🌙 Mode Gelap";
    }
}

// Kembali ke halaman sebelumnya
function goBack() {
    window.history.back();
}

// Teks yang akan ditampilkan dengan efek mengetik
const text = "Website Personal | Mahasiswa | Tertarik di Teknologi & Data";
let index = 0;

// Efek teks muncul huruf per huruf
function typingEffect() {
    // Mengambil elemen tempat teks ditampilkan
    const el = document.getElementById("typing-text");

    // Jika elemen tidak ada, hentikan fungsi
    if (!el) return;

    // Menampilkan teks secara bertahap
    if (index < text.length) {
        el.innerHTML += text.charAt(index);
        index++;
        setTimeout(typingEffect, 70);
    }
}

// Dijalankan saat halaman selesai dimuat
window.onload = function () {
    // Mengambil tema yang tersimpan
    const savedTheme = localStorage.getItem("theme");

    // Jika tema sebelumnya gelap
    if (savedTheme === "dark") {
        document.body.classList.add("dark");

        // Mengubah teks tombol tema
        const btn = document.querySelector(".theme-btn");
        if (btn) btn.innerText = "☀ Mode Terang";
    }

    // Menjalankan efek mengetik
    typingEffect();
};
