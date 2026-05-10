// Referensi Input
const inName = document.getElementById('in-name');
const inDob = document.getElementById('in-dob');
const inClass = document.getElementById('in-class');
const inSpecialty = document.getElementById('in-specialty');
const inImg = document.getElementById('in-img');

// Referensi Output (Kartu)
const outName = document.getElementById('display-name');
const outDob = document.getElementById('display-dob');
const outClass = document.getElementById('display-class');
const outSpecialty = document.getElementById('display-specialty');
const outImg = document.getElementById('card-img');

// 1. Live Sync - Mengupdate teks secara real-time
inName.addEventListener('input', (e) => {
    outName.textContent = e.target.value || 'Frieren';
});

inDob.addEventListener('change', (e) => {
    outDob.textContent = e.target.value || '-';
});

inClass.addEventListener('change', (e) => {
    outClass.textContent = e.target.value;
});

inSpecialty.addEventListener('input', (e) => {
    outSpecialty.textContent = e.target.value ? `"${e.target.value}"` : '"Zoltraak Visualization"';
});

// 2. Image Handling - Memproses foto yang diupload
inImg.addEventListener('change', function () {
    const reader = new FileReader();
    reader.onload = function () {
        outImg.src = reader.result;
    }
    if (this.files[0]) {
        reader.readAsDataURL(this.files[0]);
    }
});

// 3. Download Function - Mengubah kartu jadi gambar PNG
function downloadLicense() {
    const card = document.getElementById('id-card');

    // Memberikan feedback visual saat proses
    const btn = event.target;
    const originalText = btn.innerHTML;
    btn.innerHTML = "Casting Magic...";
    btn.disabled = true;

    html2canvas(card, {
        scale: 2, // Meningkatkan resolusi gambar
        backgroundColor: null, // Background transparan di sekitar kartu
        useCORS: true // Memperbolehkan gambar dari luar jika ada
    }).then(canvas => {
        const link = document.createElement('a');
        link.download = `Mage_License_${inName.value || 'Frieren'}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();

        // Kembalikan tombol
        btn.innerHTML = originalText;
        btn.disabled = false;
    });
}