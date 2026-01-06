/**
 * SmartService - Main Application Logic
 */

// Initialize Fuzzy Logic Engine
const fuzzyEngine = new FuzzyLogicEngine();

// DOM Elements
const form = document.getElementById('serviceForm');
const resultSection = document.getElementById('resultSection');
const calculateBtn = document.getElementById('calculateBtn');

// Form inputs
const jarakTempuhInput = document.getElementById('jarakTempuh');
const umurKendaraanInput = document.getElementById('umurKendaraan');
const jenisKendaraanInputs = document.getElementsByName('jenisKendaraan');

// Result elements
const resultIcon = document.getElementById('resultIcon');
const resultCategory = document.getElementById('resultCategory');
const resultScore = document.getElementById('resultScore');
const progressFill = document.getElementById('progressFill');
const progressPercentage = document.getElementById('progressPercentage');
const rekomendasiText = document.getElementById('rekomendasi');
const estimasiWaktuText = document.getElementById('estimasiWaktu');

/**
 * Event Listener untuk form submission
 */
form.addEventListener('submit', function (e) {
    e.preventDefault();
    calculateService();
});

/**
 * Real-time validation untuk input
 */
jarakTempuhInput.addEventListener('input', function () {
    validateInput(this, 1, 150);
});

umurKendaraanInput.addEventListener('input', function () {
    validateInput(this, 0, 20);
});

/**
 * Validasi input number
 */
function validateInput(input, min, max) {
    const value = parseFloat(input.value);

    if (value < min) {
        input.value = min;
    } else if (value > max) {
        input.value = max;
    }
}

/**
 * Mendapatkan jenis kendaraan yang dipilih
 */
function getSelectedJenisKendaraan() {
    for (const radio of jenisKendaraanInputs) {
        if (radio.checked) {
            return radio.value;
        }
    }
    return 'motor'; // default
}

/**
 * Fungsi utama untuk menghitung rekomendasi servis
 */
function calculateService() {
    // Ambil nilai input
    const jarakTempuh = parseFloat(jarakTempuhInput.value);
    const umurKendaraan = parseFloat(umurKendaraanInput.value);
    const jenisKendaraan = getSelectedJenisKendaraan();

    // Validasi input
    if (isNaN(jarakTempuh) || isNaN(umurKendaraan)) {
        alert('Mohon isi semua data dengan benar!');
        return;
    }

    // Tampilkan loading state
    showLoading();

    // Simulasi delay untuk efek loading (opsional)
    setTimeout(() => {
        // Hitung menggunakan Fuzzy Logic Engine
        const result = fuzzyEngine.calculateService(
            jarakTempuh,
            umurKendaraan,
            jenisKendaraan
        );

        // Tampilkan hasil
        displayResult(result);

        // Log untuk debugging
        console.log('=== FUZZY LOGIC CALCULATION ===');
        console.log('Input:');
        console.log('- Jarak Tempuh:', jarakTempuh, 'km/hari');
        console.log('- Umur Kendaraan:', umurKendaraan, 'tahun');
        console.log('- Jenis Kendaraan:', jenisKendaraan);
        console.log('\nFuzzified Inputs:', result.fuzzifiedInputs);
        console.log('Activated Rules:', result.activatedRules);
        console.log('\nOutput:');
        console.log('- Tingkat Servis:', result.tingkatServis);
        console.log('- Kategori:', result.kategoriServis);
        console.log('================================');
    }, 800);
}

/**
 * Tampilkan loading state
 */
function showLoading() {
    calculateBtn.disabled = true;
    calculateBtn.innerHTML = '<span class="loading"></span> Menganalisis...';
}

/**
 * Tampilkan hasil analisis
 */
function displayResult(result) {
    // Reset button
    calculateBtn.disabled = false;
    calculateBtn.textContent = '🔍 Analisis Sekarang';

    // Update result elements
    resultIcon.textContent = result.icon;
    resultCategory.textContent = result.kategoriServis;
    resultCategory.style.color = result.warna;
    resultScore.textContent = `Tingkat Servis: ${result.tingkatServis}/100`;

    // Update progress bar
    progressFill.style.width = '0%';
    progressFill.style.background = `linear-gradient(90deg, ${result.warna}, ${adjustColor(result.warna, 40)})`;
    progressPercentage.textContent = `${result.tingkatServis}%`;

    // Animate progress bar
    setTimeout(() => {
        progressFill.style.width = `${result.tingkatServis}%`;
    }, 100);

    // Update rekomendasi
    rekomendasiText.textContent = result.rekomendasi;
    estimasiWaktuText.textContent = result.estimasiWaktu;

    // Tampilkan result section dengan animasi
    resultSection.classList.add('show');

    // Scroll ke hasil
    setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 200);
}

/**
 * Adjust color brightness untuk gradient
 */
function adjustColor(color, amount) {
    // Simple color adjustment (untuk demo)
    const colors = {
        '#10b981': '#34d399',
        '#f59e0b': '#fbbf24',
        '#ef4444': '#f87171'
    };
    return colors[color] || color;
}

/**
 * Reset form
 */
function resetForm() {
    form.reset();
    resultSection.classList.remove('show');
}

/**
 * Initialize tooltips dan interaksi UI lainnya
 */
document.addEventListener('DOMContentLoaded', function () {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Add focus effects
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', function () {
            this.parentElement.style.transform = 'translateX(4px)';
        });

        input.addEventListener('blur', function () {
            this.parentElement.style.transform = 'translateX(0)';
        });
    });

    // Animate cards on load
    const cards = document.querySelectorAll('.card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    console.log('🚀 SmartService initialized successfully!');
    console.log('💡 Fuzzy Logic Engine ready');
});

/**
 * Keyboard shortcuts
 */
document.addEventListener('keydown', function (e) {
    // Enter untuk submit (jika tidak di textarea)
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        if (document.activeElement.tagName === 'INPUT') {
            e.preventDefault();
            calculateService();
        }
    }

    // Escape untuk reset
    if (e.key === 'Escape') {
        resetForm();
    }
});

/**
 * Export functions untuk testing (opsional)
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        calculateService,
        displayResult,
        resetForm
    };
}
