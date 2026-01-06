/**
 * SmartService Fuzzy Logic Engine
 * Menggunakan Mamdani Method untuk menentukan tingkat servis kendaraan
 */

class FuzzyLogicEngine {
    constructor() {
        // Membership functions untuk setiap variabel
        this.membershipFunctions = {
            jarakTempuh: {
                rendah: (x) => this.trapezoid(x, 0, 0, 15, 30),
                sedang: (x) => this.triangle(x, 20, 40, 60),
                tinggi: (x) => this.trapezoid(x, 50, 70, 150, 150)
            },
            umurKendaraan: {
                baru: (x) => this.trapezoid(x, 0, 0, 1.5, 3),
                sedang: (x) => this.triangle(x, 2, 4.5, 7),
                tua: (x) => this.trapezoid(x, 5, 8, 20, 20)
            },
            tingkatServis: {
                ringan: (x) => this.trapezoid(x, 0, 0, 20, 40),
                sedang: (x) => this.triangle(x, 30, 50, 70),
                berat: (x) => this.trapezoid(x, 60, 80, 100, 100)
            }
        };

        // Rule base untuk inferensi
        this.rules = this.createRuleBase();
    }

    /**
     * Fungsi keanggotaan segitiga
     */
    triangle(x, a, b, c) {
        if (x <= a || x >= c) return 0;
        if (x === b) return 1;
        if (x > a && x < b) return (x - a) / (b - a);
        if (x > b && x < c) return (c - x) / (c - b);
        return 0;
    }

    /**
     * Fungsi keanggotaan trapesium
     */
    trapezoid(x, a, b, c, d) {
        if (x <= a || x >= d) return 0;
        if (x >= b && x <= c) return 1;
        if (x > a && x < b) return (x - a) / (b - a);
        if (x > c && x < d) return (d - x) / (d - c);
        return 0;
    }

    /**
     * Membuat rule base untuk fuzzy inference
     */
    createRuleBase() {
        return [
            // Jarak Rendah
            { jarak: 'rendah', umur: 'baru', output: 'ringan' },
            { jarak: 'rendah', umur: 'sedang', output: 'ringan' },
            { jarak: 'rendah', umur: 'tua', output: 'sedang' },
            
            // Jarak Sedang
            { jarak: 'sedang', umur: 'baru', output: 'ringan' },
            { jarak: 'sedang', umur: 'sedang', output: 'sedang' },
            { jarak: 'sedang', umur: 'tua', output: 'berat' },
            
            // Jarak Tinggi
            { jarak: 'tinggi', umur: 'baru', output: 'sedang' },
            { jarak: 'tinggi', umur: 'sedang', output: 'berat' },
            { jarak: 'tinggi', umur: 'tua', output: 'berat' }
        ];
    }

    /**
     * Fuzzifikasi - mengubah nilai crisp menjadi fuzzy
     */
    fuzzify(jarakTempuh, umurKendaraan) {
        return {
            jarak: {
                rendah: this.membershipFunctions.jarakTempuh.rendah(jarakTempuh),
                sedang: this.membershipFunctions.jarakTempuh.sedang(jarakTempuh),
                tinggi: this.membershipFunctions.jarakTempuh.tinggi(jarakTempuh)
            },
            umur: {
                baru: this.membershipFunctions.umurKendaraan.baru(umurKendaraan),
                sedang: this.membershipFunctions.umurKendaraan.sedang(umurKendaraan),
                tua: this.membershipFunctions.umurKendaraan.tua(umurKendaraan)
            }
        };
    }

    /**
     * Inferensi - menerapkan rules dan mendapatkan output fuzzy
     */
    inference(fuzzifiedInputs) {
        const activatedRules = [];

        this.rules.forEach(rule => {
            const jarakDegree = fuzzifiedInputs.jarak[rule.jarak];
            const umurDegree = fuzzifiedInputs.umur[rule.umur];
            
            // Menggunakan MIN untuk AND operation
            const strength = Math.min(jarakDegree, umurDegree);
            
            if (strength > 0) {
                activatedRules.push({
                    output: rule.output,
                    strength: strength
                });
            }
        });

        return activatedRules;
    }

    /**
     * Defuzzifikasi - mengubah fuzzy output menjadi crisp value
     * Menggunakan Center of Gravity (Centroid) method
     */
    defuzzify(activatedRules, jenisKendaraan) {
        // Faktor pengali berdasarkan jenis kendaraan
        const faktorJenis = jenisKendaraan === 'mobil' ? 1.2 : 1.0;

        // Agregasi output fuzzy sets
        const outputAggregation = {
            ringan: 0,
            sedang: 0,
            berat: 0
        };

        activatedRules.forEach(rule => {
            outputAggregation[rule.output] = Math.max(
                outputAggregation[rule.output],
                rule.strength
            );
        });

        // Centroid calculation
        let numerator = 0;
        let denominator = 0;
        const step = 1;

        for (let x = 0; x <= 100; x += step) {
            // Hitung membership degree untuk setiap output category
            const ringanDegree = Math.min(
                this.membershipFunctions.tingkatServis.ringan(x),
                outputAggregation.ringan
            );
            const sedangDegree = Math.min(
                this.membershipFunctions.tingkatServis.sedang(x),
                outputAggregation.sedang
            );
            const beratDegree = Math.min(
                this.membershipFunctions.tingkatServis.berat(x),
                outputAggregation.berat
            );

            // Ambil maksimum dari semua degrees (union)
            const membershipDegree = Math.max(ringanDegree, sedangDegree, beratDegree);

            numerator += x * membershipDegree;
            denominator += membershipDegree;
        }

        const crispValue = denominator !== 0 ? (numerator / denominator) * faktorJenis : 0;
        
        // Batasi nilai antara 0-100
        return Math.min(100, Math.max(0, crispValue));
    }

    /**
     * Fungsi utama untuk menghitung rekomendasi servis
     */
    calculateService(jarakTempuh, umurKendaraan, jenisKendaraan) {
        // 1. Fuzzifikasi
        const fuzzifiedInputs = this.fuzzify(jarakTempuh, umurKendaraan);

        // 2. Inferensi
        const activatedRules = this.inference(fuzzifiedInputs);

        // 3. Defuzzifikasi
        const tingkatServis = this.defuzzify(activatedRules, jenisKendaraan);

        // Tentukan kategori servis
        let kategoriServis;
        let warna;
        let icon;
        let rekomendasi;
        let estimasiWaktu;

        if (tingkatServis < 40) {
            kategoriServis = 'Servis Ringan';
            warna = '#10b981'; // green
            icon = '🔧';
            rekomendasi = 'Cek oli mesin, filter udara, dan tekanan ban';
            estimasiWaktu = '3-6 bulan lagi';
        } else if (tingkatServis < 70) {
            kategoriServis = 'Servis Sedang';
            warna = '#f59e0b'; // orange
            icon = '⚙️';
            rekomendasi = 'Ganti oli, filter, cek rem, dan sistem kelistrikan';
            estimasiWaktu = '1-3 bulan lagi';
        } else {
            kategoriServis = 'Servis Berat';
            warna = '#ef4444'; // red
            icon = '🔨';
            rekomendasi = 'Servis menyeluruh: mesin, transmisi, suspensi, dan semua komponen';
            estimasiWaktu = 'Segera (dalam 2-4 minggu)';
        }

        return {
            tingkatServis: Math.round(tingkatServis),
            kategoriServis,
            warna,
            icon,
            rekomendasi,
            estimasiWaktu,
            fuzzifiedInputs,
            activatedRules
        };
    }
}

// Export untuk digunakan di app.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = FuzzyLogicEngine;
}
