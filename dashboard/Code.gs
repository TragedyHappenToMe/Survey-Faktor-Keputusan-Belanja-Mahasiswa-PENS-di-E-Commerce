/**
 * Google Apps Script Web App entry point untuk Dashboard Analisis Perilaku Belanja E-Commerce Mahasiswa PENS.
 * Seluruh metrik dan hasil analisis bersumber langsung dari output eksekusi `main.ipynb` (n = 39).
 */

/**
 * Menangani HTTP GET request untuk merender dashboard.
 * @return {GoogleAppsScript.HTML.HtmlOutput} Halaman web dashboard
 */
function doGet() {
  var template = HtmlService.createTemplateFromFile('Index');
  return template
    .evaluate()
    .setTitle('Dashboard Analisis E-Commerce Mahasiswa PENS · UAS AST')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/**
 * Menyisipkan konten file HTML parsial (Styles / Script) ke dalam Index.html.
 * @param {string} filename Nama file HTML di project Apps Script
 * @return {string} Konten HTML mentah
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Mengembalikan JSON string data dashboard untuk injeksi cepat pada template HTML.
 * @return {string} JSON serialized dashboard payload
 */
function getDashboardDataJson() {
  return JSON.stringify(getDashboardData());
}

/**
 * Mengembalikan seluruh dataset hasil analisis dari main.ipynb secara terstruktur.
 * Dapat dipanggil baik lewat template server maupun google.script.run.
 * @return {Object} Struktur lengkap data Bagian 1–4
 */
function getDashboardData() {
  return {
    meta: {
      title: 'Faktor yang Memengaruhi Keputusan Mahasiswa dalam Menggunakan E-Commerce',
      subtitle: 'Studi Perilaku Belanja Mahasiswa PENS · Analisis Statistika Terapan',
      n: 39,
      rawShape: { rows: 39, cols: 21 },
      cleanShape: { rows: 39, cols: 20 },
      missingValues: 0,
      duplicates: 0,
      angkatan: [2024, 2025, 2026],
      latarBelakang: [
        'Perkembangan teknologi digital mengubah pola belanja masyarakat dari transaksi konvensional menjadi transaksi online melalui e-commerce.',
        'Mahasiswa menjadi kelompok konsumen yang menarik karena memiliki kebutuhan beragam serta akses terhadap berbagai platform e-commerce.',
        'Banyaknya platform e-commerce menciptakan persaingan dalam menawarkan promosi, layanan, reputasi toko, dan penawaran antar penjual.',
        'Keputusan mahasiswa berbelanja dipengaruhi promo, kebutuhan fungsional, kepercayaan (review, rating, reputasi), pengaruh sosial (rekomendasi & tren), persepsi risiko, jaminan layanan, serta kebiasaan membandingkan toko.',
        'Perbedaan preferensi mahasiswa menarik untuk diteliti guna mengetahui faktor paling berpengaruh terhadap keputusan penggunaan e-commerce.'
      ],
      tujuan: [
        'Mengidentifikasi faktor-faktor yang memengaruhi keputusan mahasiswa dalam menggunakan dan berbelanja di e-commerce.',
        'Menganalisis pengaruh promosi, kepercayaan (review dan rating), pengaruh sosial, persepsi risiko, jaminan layanan, serta pertimbangan fungsional dan perbandingan toko.',
        'Mengetahui faktor yang paling dominan dalam memengaruhi keputusan mahasiswa berbelanja di e-commerce.',
        'Memahami pola pertimbangan dan perilaku mahasiswa dalam memilih platform serta melakukan transaksi.'
      ],
      kesimpulan: [
        {
          judul: '1. Profil Responden & Pola Belanja',
          isi: 'Data terdiri dari 39 mahasiswa PENS dari 8 jurusan (Teknik Informatika terbesar 35,9%). Frekuensi checkout: 24 responden (61,5%) ≤2 kali (termasuk 5 tidak pernah), 10 responden (25,6%) 3–5 kali, dan 5 responden (12,8%) 6–10 kali. Skor persepsi tinggi dan miring negatif (ceiling effect), terutama kepercayaan (4,49), risiko (4,21), dan perbandingan toko (4,21).'
        },
        {
          judul: '2. Kualitas Instrumen',
          isi: '6 dari 9 item valid (r item-total ≥ 0,316); q5_sosial_tren (r=0,211), q7_jaminan_layanan (r=0,275), dan q8_fungsional (r=0,239) tidak valid terhadap total 9 item namun dipertahankan untuk representasi konstruk. Cronbach\'s α = 0,660 (95% CI bootstrap: 0,424–0,788); Spearman-Brown 2-item: kepercayaan 0,463 dan sosial 0,708.'
        },
        {
          judul: '3. Evaluasi Teknik Sampling (n = 39)',
          isi: 'Proportional Stratified Random Sampling (PSRS) menjaga komposisi jurusan jauh lebih baik dibanding SRS (TVD rata-rata 0,063 vs 0,139 pada m=20). Pembobotan W_h menghilangkan bias akibat aturan minimal 1 sampel per strata (bias ≈ 0), meski presisi rata-rata tidak lebih baik dari SRS (DEFF berbobot 0,976–1,304).'
        },
        {
          judul: '4. Faktor Penentu Keputusan (Spearman & OLR)',
          isi: 'Korelasi Spearman: hanya c_promo signifikan individual (ρ=0,349; p=0,030), namun gugur setelah koreksi Holm (p=0,207). Model OLR utama mendekati signifikan (LR χ²=12,95; df=7; p=0,073; McFadden R²=0,182) dengan c_fungsional sebagai satu-satunya prediktor signifikan berarah negatif (OR=0,324; p=0,017), sementara c_promo berarah positif (OR=2,464; p=0,088).'
        },
        {
          judul: '5. Segmentasi Klaster',
          isi: 'K-Means k=2 terpilih (n₂=25 dan n₁=14; Silhouette=0,228; DBI=1,646; CH=11,80; bootstrap ARI=0,577). Klaster 2 unggul hampir di semua konstruk (terutama risiko, fungsional, perbandingan toko). Struktur klaster lemah karena silhouette 0,228 hanya sedikit melampaui persentil-95 acak (0,217).'
        }
      ],
      keterbatasan: [
        'Ukuran sampel kecil (n = 39) dengan hanya 5 responden di kategori tertinggi (y = 2) membuat pemodelan OLR dan clustering bersifat eksploratif.',
        'Keterwakilan terhadap populasi mahasiswa PENS belum dapat diverifikasi karena tidak tersedia data ukuran populasi per jurusan.',
        'Lima dari tujuh konstruk diukur oleh satu item tunggal, tiga item tidak valid terhadap total skor 9 item, dan Cronbach\'s α (0,660) berada di bawah ambang 0,70.'
      ]
    },

    kpis: [
      {
        id: 'respondents',
        label: 'Total Responden',
        value: '39',
        unit: 'Mahasiswa PENS',
        detail: '8 Jurusan · 0 Missing · 0 Duplikat',
        accent: 'tiktok'
      },
      {
        id: 'platform',
        label: 'Platform Teratas',
        value: '94,9%',
        unit: 'Shopee (37/39)',
        detail: 'TikTok Shop 51,3% · Tokopedia 23,1%',
        accent: 'shopee'
      },
      {
        id: 'construct',
        label: 'Konstruk Tertinggi',
        value: '4,49',
        unit: 'Skala 1–5 (Kepercayaan)',
        detail: '84,6% skor ≥ 4 · Risiko & Perbandingan 4,21',
        accent: 'tokped'
      },
      {
        id: 'olr',
        label: 'Prediktor Signifikan OLR',
        value: 'OR 0,324',
        unit: 'c_fungsional (p = 0,017)',
        detail: 'McFadden R² = 0,182 · LR p = 0,073',
        accent: 'shopee'
      },
      {
        id: 'cluster',
        label: 'Segmen Optimal',
        value: 'k = 2',
        unit: 'K-Means (25 vs 14)',
        detail: 'Silhouette 0,228 · Bootstrap ARI 0,577',
        accent: 'tokped'
      }
    ],

    eda: {
      demographics: {
        jurusan: {
          label: 'Jurusan',
          categories: [
            'Teknik Informatika',
            'Sains Data Terapan',
            'Teknologi Rekayasa Internet',
            'Teknologi Rekayasa Multimedia',
            'Teknologi Game',
            'Teknik Telekomunikasi',
            'Sistem Pembangkit Energi',
            'Teknik Elektro Industri'
          ],
          counts: [14, 7, 7, 3, 3, 2, 2, 1],
          pct: [35.9, 17.9, 17.9, 7.7, 7.7, 5.1, 5.1, 2.6]
        },
        angkatan: {
          label: 'Angkatan',
          categories: ['2025', '2026', '2024'],
          counts: [24, 12, 3],
          pct: [61.5, 30.8, 7.7]
        },
        gender: {
          label: 'Gender',
          categories: ['Perempuan', 'Laki-laki'],
          counts: [21, 18],
          pct: [53.8, 46.2]
        },
        tempat_tinggal: {
          label: 'Status Tempat Tinggal',
          categories: ['Kos / Kontrakan', 'Tinggal bersama orang tua/keluarga', 'Asrama'],
          counts: [20, 15, 4],
          pct: [51.3, 38.5, 10.3]
        },
        uang_saku: {
          label: 'Uang Saku / Bulan',
          categories: ['Rp500.001 – Rp1.000.000', 'Rp1.000.001 – Rp2.000.000', '< Rp500.000', '> Rp2.000.000'],
          counts: [16, 14, 7, 2],
          pct: [41.0, 35.9, 17.9, 5.1]
        },
        frek_checkout: {
          label: 'Frekuensi Checkout (1 Bulan)',
          categories: ['1-2 kali', '3-5 kali', '6-10 kali', 'Tidak pernah'],
          counts: [19, 10, 5, 5],
          pct: [48.7, 25.6, 12.8, 12.8]
        },
        pengeluaran: {
          label: 'Pengeluaran Belanja / Bulan',
          categories: ['< Rp 100.000', 'Rp 100.000 - Rp 300.000', 'Rp 300.001 - Rp 500.000', 'Rp 500.001 - Rp 1.000.000'],
          counts: [19, 14, 5, 1],
          pct: [48.7, 35.9, 12.8, 2.6]
        },
        waktu_browsing: {
          label: 'Waktu Browsing / Hari',
          categories: ['15 - 30 menit', '< 15 menit', '> 1 jam', '31 - 60 menit'],
          counts: [17, 12, 5, 5],
          pct: [43.6, 30.8, 12.8, 12.8]
        },
        metode_bayar_grp: {
          label: 'Metode Pembayaran Utama',
          categories: ['Transfer Bank', 'E-Wallet', 'COD', 'Lainnya (PayLater)'],
          counts: [18, 16, 4, 1],
          pct: [46.2, 41.0, 10.3, 2.6]
        }
      },

      multiSelect: {
        platform: [
          { name: 'Shopee', n: 37, pct: 94.9 },
          { name: 'TikTok Shop', n: 20, pct: 51.3 },
          { name: 'Tokopedia', n: 9, pct: 23.1 },
          { name: 'Lainnya (Lazada)', n: 1, pct: 2.6 }
        ],
        produk: [
          { name: 'Skincare & Perawatan diri', n: 21, pct: 53.8 },
          { name: 'Fashion & Pakaian', n: 19, pct: 48.7 },
          { name: 'Aksesoris Gadget / Elektronik', n: 15, pct: 38.5 },
          { name: 'Makanan & Minuman', n: 8, pct: 20.5 },
          { name: 'Kebutuhan Kuliah / Harian', n: 7, pct: 17.9 },
          { name: 'Lainnya', n: 2, pct: 5.1 }
        ]
      },

      yKeputusan: [
        { level: 0, label: 'Level 0 (≤ 2 kali)', detail: 'Gabungan Tidak pernah (5) + 1–2 kali (19)', n: 24, pct: 61.5 },
        { level: 1, label: 'Level 1 (3–5 kali)', detail: 'Frekuensi belanja menengah', n: 10, pct: 25.6 },
        { level: 2, label: 'Level 2 (6–10 kali)', detail: 'Frekuensi belanja tinggi', n: 5, pct: 12.8 }
      ],

      likertItems: [
        { item: 'q1_promo', label: 'Promo & Gratis Ongkir', counts: [4, 3, 9, 10, 13], pct: [10.26, 7.69, 23.08, 25.64, 33.33], mean: 3.64, median: 4.0, std: 1.31, min: 1.0, max: 5.0, skew: -0.70, pct_ge4: 58.97 },
        { item: 'q2_review', label: 'Review Produk', counts: [0, 1, 6, 8, 24], pct: [0.0, 2.56, 15.38, 20.51, 61.54], mean: 4.41, median: 5.0, std: 0.85, min: 2.0, max: 5.0, skew: -1.20, pct_ge4: 82.05 },
        { item: 'q3_rating_reputasi', label: 'Rating & Reputasi Toko', counts: [0, 0, 5, 7, 27], pct: [0.0, 0.0, 12.82, 17.95, 69.23], mean: 4.56, median: 5.0, std: 0.72, min: 3.0, max: 5.0, skew: -1.36, pct_ge4: 87.18 },
        { item: 'q4_sosial_rekomendasi', label: 'Rekomendasi Teman/Kreator', counts: [0, 0, 9, 17, 13], pct: [0.0, 0.0, 23.08, 43.59, 33.33], mean: 4.10, median: 4.0, std: 0.75, min: 3.0, max: 5.0, skew: -0.17, pct_ge4: 76.92 },
        { item: 'q5_sosial_tren', label: 'Produk Populer / Tren', counts: [2, 10, 11, 6, 10], pct: [5.13, 25.64, 28.21, 15.38, 25.64], mean: 3.31, median: 3.0, std: 1.26, min: 1.0, max: 5.0, skew: 0.04, pct_ge4: 41.03 },
        { item: 'q6_risiko', label: 'Kekhawatiran Risiko', counts: [1, 3, 2, 14, 19], pct: [2.56, 7.69, 5.13, 35.90, 48.72], mean: 4.21, median: 4.0, std: 1.03, min: 1.0, max: 5.0, skew: -1.50, pct_ge4: 84.62 },
        { item: 'q7_jaminan_layanan', label: 'Jaminan Refund & Deskripsi', counts: [2, 3, 4, 13, 17], pct: [5.13, 7.69, 10.26, 33.33, 43.59], mean: 4.03, median: 4.0, std: 1.16, min: 1.0, max: 5.0, skew: -1.23, pct_ge4: 76.92 },
        { item: 'q8_fungsional', label: 'Kebutuhan Fungsional', counts: [0, 1, 7, 15, 16], pct: [0.0, 2.56, 17.95, 38.46, 41.03], mean: 4.18, median: 4.0, std: 0.82, min: 2.0, max: 5.0, skew: -0.65, pct_ge4: 79.49 },
        { item: 'q9_perbandingan', label: 'Membandingkan Toko', counts: [2, 1, 6, 8, 22], pct: [5.13, 2.56, 15.38, 20.51, 56.41], mean: 4.21, median: 5.0, std: 1.13, min: 1.0, max: 5.0, skew: -1.47, pct_ge4: 76.92 }
      ],

      constructStats: [
        { konstruk: 'c_promo', label: 'Promo & Ongkir', mean: 3.64, median: 4.0, std: 1.31, min: 1.0, max: 5.0, skew: -0.70, pct_ge4: 58.97 },
        { konstruk: 'c_kepercayaan', label: 'Kepercayaan (Review & Rating)', mean: 4.49, median: 5.0, std: 0.63, min: 3.0, max: 5.0, skew: -0.93, pct_ge4: 84.62 },
        { konstruk: 'c_sosial', label: 'Pengaruh Sosial', mean: 3.71, median: 3.5, std: 0.89, min: 2.0, max: 5.0, skew: 0.04, pct_ge4: 48.72 },
        { konstruk: 'c_risiko', label: 'Persepsi Risiko', mean: 4.21, median: 4.0, std: 1.03, min: 1.0, max: 5.0, skew: -1.50, pct_ge4: 84.62 },
        { konstruk: 'c_jaminan', label: 'Jaminan Layanan', mean: 4.03, median: 4.0, std: 1.16, min: 1.0, max: 5.0, skew: -1.23, pct_ge4: 76.92 },
        { konstruk: 'c_fungsional', label: 'Kebutuhan Fungsional', mean: 4.18, median: 4.0, std: 0.82, min: 2.0, max: 5.0, skew: -0.65, pct_ge4: 79.49 },
        { konstruk: 'c_perbandingan', label: 'Perbandingan Toko', mean: 4.21, median: 5.0, std: 1.13, min: 1.0, max: 5.0, skew: -1.47, pct_ge4: 76.92 }
      ],

      constructByY: {
        constructs: ['c_promo', 'c_kepercayaan', 'c_sosial', 'c_risiko', 'c_jaminan', 'c_fungsional', 'c_perbandingan'],
        medianByY: {
          y0: [3.0, 4.5, 3.75, 4.0, 4.5, 4.5, 4.0],
          y1: [4.0, 5.0, 3.25, 5.0, 4.0, 4.0, 5.0],
          y2: [5.0, 5.0, 4.0, 5.0, 5.0, 3.0, 5.0]
        },
        meanByY: {
          y0: [3.29, 4.44, 3.71, 4.12, 4.17, 4.33, 4.04],
          y1: [4.30, 4.55, 3.40, 4.50, 3.50, 4.10, 4.50],
          y2: [4.00, 4.60, 4.30, 4.00, 4.40, 3.60, 4.40]
        }
      },

      spearmanMatrix: {
        labels: ['c_promo', 'c_kepercayaan', 'c_sosial', 'c_risiko', 'c_jaminan', 'c_fungsional', 'c_perbandingan', 'y_keputusan'],
        shortLabels: ['Promo', 'Kepercayaan', 'Sosial', 'Risiko', 'Jaminan', 'Fungsional', 'Perbandingan', 'y_keputusan'],
        values: [
          [1.000, 0.344, 0.243, 0.448, 0.048, 0.097, 0.320, 0.349],
          [0.344, 1.000, 0.103, 0.347, 0.211, 0.165, 0.174, 0.185],
          [0.243, 0.103, 1.000, 0.117, 0.103, 0.106, 0.132, 0.060],
          [0.448, 0.347, 0.117, 1.000, 0.172, 0.456, 0.490, 0.104],
          [0.048, 0.211, 0.103, 0.172, 1.000, 0.069, 0.457, -0.126],
          [0.097, 0.165, 0.106, 0.456, 0.069, 1.000, 0.171, -0.297],
          [0.320, 0.174, 0.132, 0.490, 0.457, 0.171, 1.000, 0.225],
          [0.349, 0.185, 0.060, 0.104, -0.126, -0.297, 0.225, 1.000]
        ]
      },

      chiSquare: [
        {
          variable: 'Gender vs Keputusan (y)',
          chi2: 11.10,
          p: 0.0038,
          signifikan: true,
          note: 'Signifikan (p = 0,0038): seluruh responden kategori y=2 (5 orang) adalah perempuan; 0 laki-laki pada y=2.',
          rows: ['Laki-laki', 'Perempuan'],
          cols: ['y=0 (≤2x)', 'y=1 (3–5x)', 'y=2 (6–10x)'],
          matrix: [[16, 2, 0], [8, 8, 5]]
        },
        {
          variable: 'Tempat Tinggal vs Keputusan (y)',
          chi2: 3.52,
          p: 0.4837,
          signifikan: false,
          note: 'Tidak signifikan (p = 0,4837): status tempat tinggal tidak berkaitan erat dengan frekuensi checkout.',
          rows: ['Asrama', 'Kos / Kontrakan', 'Tinggal bersama ortu/keluarga'],
          cols: ['y=0 (≤2x)', 'y=1 (3–5x)', 'y=2 (6–10x)'],
          matrix: [[3, 0, 1], [13, 6, 1], [8, 4, 3]]
        }
      ],

      validityReliability: {
        n: 39,
        rTabel: 0.316,
        cronbachAlpha: 0.660,
        alphaCI: [0.424, 0.788],
        validCount: 6,
        totalItems: 9,
        items: [
          { item: 'q1_promo', r_pearson: 0.386, p: 0.015, rho_spearman: 0.426, alpha_if_deleted: 0.622, valid: true },
          { item: 'q2_review', r_pearson: 0.338, p: 0.035, rho_spearman: 0.322, alpha_if_deleted: 0.634, valid: true },
          { item: 'q3_rating_reputasi', r_pearson: 0.398, p: 0.012, rho_spearman: 0.378, alpha_if_deleted: 0.627, valid: true },
          { item: 'q4_sosial_rekomendasi', r_pearson: 0.318, p: 0.049, rho_spearman: 0.339, alpha_if_deleted: 0.639, valid: true },
          { item: 'q5_sosial_tren', r_pearson: 0.211, p: 0.197, rho_spearman: 0.298, alpha_if_deleted: 0.669, valid: false },
          { item: 'q6_risiko', r_pearson: 0.437, p: 0.005, rho_spearman: 0.562, alpha_if_deleted: 0.610, valid: true },
          { item: 'q7_jaminan_layanan', r_pearson: 0.275, p: 0.091, rho_spearman: 0.248, alpha_if_deleted: 0.649, valid: false },
          { item: 'q8_fungsional', r_pearson: 0.239, p: 0.143, rho_spearman: 0.226, alpha_if_deleted: 0.651, valid: false },
          { item: 'q9_perbandingan', r_pearson: 0.515, p: 0.001, rho_spearman: 0.474, alpha_if_deleted: 0.587, valid: true }
        ],
        construct2Item: [
          { konstruk: 'kepercayaan', items: 'q2_review + q3_rating_reputasi', r: 0.301, rho: 0.357, spearman_brown: 0.463 },
          { konstruk: 'sosial', items: 'q4_sosial_rekomendasi + q5_sosial_tren', r: 0.548, rho: 0.549, spearman_brown: 0.708 }
        ]
      }
    },

    sampling: {
      replications: 5000,
      mDefault: 20,
      strata: [
        { strata: 'Teknik Informatika', N_h: 14, W_h: 0.359, n_h: 7 },
        { strata: 'Sains Data Terapan', N_h: 7, W_h: 0.179, n_h: 4 },
        { strata: 'Teknologi Rekayasa Internet', N_h: 7, W_h: 0.179, n_h: 4 },
        { strata: 'Lainnya (≤2 mhs/jurusan)', N_h: 5, W_h: 0.128, n_h: 3 },
        { strata: 'Teknologi Rekayasa Multimedia', N_h: 3, W_h: 0.077, n_h: 1 },
        { strata: 'Teknologi Game', N_h: 3, W_h: 0.077, n_h: 1 }
      ],
      tvd: {
        meanSRS: 0.139,
        meanStrat: 0.063,
        edges: [0.0, 0.024, 0.049, 0.073, 0.097, 0.121, 0.146, 0.17, 0.194, 0.218, 0.243, 0.267, 0.291, 0.316, 0.34, 0.364],
        srs: [0, 0, 274, 679, 1080, 1122, 852, 539, 279, 111, 50, 12, 1, 0, 1],
        strat: [0, 0, 5000, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
      },
      comparison: [
        { outcome: 'y_keputusan', var_SRS: 0.0126, var_PSRS_weighted: 0.0154, var_PSRS_unweighted: 0.0130, bias_PSRS_weighted: -0.0003, bias_PSRS_unweighted: 0.0057, DEFF_weighted: 1.2197, reduksi_var_pct: -21.9741 },
        { outcome: 'c_promo', var_SRS: 0.0419, var_PSRS_weighted: 0.0454, var_PSRS_unweighted: 0.0365, bias_PSRS_weighted: -0.0010, bias_PSRS_unweighted: 0.0439, DEFF_weighted: 1.0841, reduksi_var_pct: -8.4144 },
        { outcome: 'c_kepercayaan', var_SRS: 0.0101, var_PSRS_weighted: 0.0131, var_PSRS_unweighted: 0.0107, bias_PSRS_weighted: -0.0008, bias_PSRS_unweighted: 0.0055, DEFF_weighted: 1.3035, reduksi_var_pct: -30.3474 },
        { outcome: 'c_sosial', var_SRS: 0.0196, var_PSRS_weighted: 0.0213, var_PSRS_unweighted: 0.0211, bias_PSRS_weighted: -0.0047, bias_PSRS_unweighted: 0.0094, DEFF_weighted: 1.0833, reduksi_var_pct: -8.3268 },
        { outcome: 'c_risiko', var_SRS: 0.0255, var_PSRS_weighted: 0.0322, var_PSRS_unweighted: 0.0263, bias_PSRS_weighted: 0.0012, bias_PSRS_unweighted: 0.0285, DEFF_weighted: 1.2613, reduksi_var_pct: -26.1291 },
        { outcome: 'c_jaminan', var_SRS: 0.0323, var_PSRS_weighted: 0.0400, var_PSRS_unweighted: 0.0364, bias_PSRS_weighted: 0.0028, bias_PSRS_unweighted: 0.0129, DEFF_weighted: 1.2387, reduksi_var_pct: -23.8728 },
        { outcome: 'c_fungsional', var_SRS: 0.0161, var_PSRS_weighted: 0.0157, var_PSRS_unweighted: 0.0167, bias_PSRS_weighted: 0.0005, bias_PSRS_unweighted: -0.0068, DEFF_weighted: 0.9757, reduksi_var_pct: 2.4334 },
        { outcome: 'c_perbandingan', var_SRS: 0.0302, var_PSRS_weighted: 0.0306, var_PSRS_unweighted: 0.0284, bias_PSRS_weighted: 0.0053, bias_PSRS_unweighted: 0.0583, DEFF_weighted: 1.0127, reduksi_var_pct: -1.2690 }
      ],
      sensitivity: [
        { m: 15, DEFF_rata2: 1.049, DEFF_min: 0.881, DEFF_max: 1.276, TVD_SRS: 0.174, TVD_strat: 0.046 },
        { m: 20, DEFF_rata2: 1.142, DEFF_min: 0.946, DEFF_max: 1.285, TVD_SRS: 0.140, TVD_strat: 0.063 },
        { m: 25, DEFF_rata2: 1.035, DEFF_min: 0.911, DEFF_max: 1.247, TVD_SRS: 0.103, TVD_strat: 0.028 },
        { m: 30, DEFF_rata2: 1.093, DEFF_min: 0.922, DEFF_max: 1.300, TVD_SRS: 0.079, TVD_strat: 0.033 }
      ]
    },

    olr: {
      spearmanConstructs: [
        { konstruk: 'c_promo', rho: 0.3486, p_raw: 0.0296, p_holm: 0.2075, signif_raw: true, signif_holm: false },
        { konstruk: 'c_fungsional', rho: -0.2968, p_raw: 0.0666, p_holm: 0.3994, signif_raw: false, signif_holm: false },
        { konstruk: 'c_perbandingan', rho: 0.2253, p_raw: 0.1679, p_holm: 0.8397, signif_raw: false, signif_holm: false },
        { konstruk: 'c_kepercayaan', rho: 0.1854, p_raw: 0.2584, p_holm: 1.0000, signif_raw: false, signif_holm: false },
        { konstruk: 'c_jaminan', rho: -0.1261, p_raw: 0.4443, p_holm: 1.0000, signif_raw: false, signif_holm: false },
        { konstruk: 'c_risiko', rho: 0.1036, p_raw: 0.5303, p_holm: 1.0000, signif_raw: false, signif_holm: false },
        { konstruk: 'c_sosial', rho: 0.0597, p_raw: 0.7179, p_holm: 1.0000, signif_raw: false, signif_holm: false }
      ],
      spearmanControls: [
        { variabel: 'pengeluaran_ord', label: 'Pengeluaran / Bulan', rho: 0.6107, p_raw: 0.0000 },
        { variabel: 'waktu_browsing_ord', label: 'Waktu Browsing / Hari', rho: 0.3431, p_raw: 0.0325 },
        { variabel: 'uang_saku_ord', label: 'Uang Saku / Bulan', rho: 0.3417, p_raw: 0.0333 }
      ],
      vif: [
        { konstruk: 'c_promo', VIF: 1.248, tolerance: 0.801, bebas: true },
        { konstruk: 'c_kepercayaan', VIF: 1.287, tolerance: 0.777, bebas: true },
        { konstruk: 'c_sosial', VIF: 1.098, tolerance: 0.911, bebas: true },
        { konstruk: 'c_risiko', VIF: 1.643, tolerance: 0.609, bebas: true },
        { konstruk: 'c_jaminan', VIF: 1.336, tolerance: 0.748, bebas: true },
        { konstruk: 'c_fungsional', VIF: 1.229, tolerance: 0.814, bebas: true },
        { konstruk: 'c_perbandingan', VIF: 1.785, tolerance: 0.560, bebas: true }
      ],
      brant: {
        fullEigMin: -0.0955,
        fullNote: 'Matriks kovarians selisih tidak definit positif akibat sel jarang (y=2 hanya n=5), sehingga uji parallel lines penuh tidak valid; evaluasi dilakukan per prediktor (1-df).',
        perPredictor: [
          { konstruk: 'c_promo', beta_y1: 0.842, beta_y2: 0.355, chi2: 1.217, p_parallel: 0.270, terpenuhi: true },
          { konstruk: 'c_kepercayaan', beta_y1: 0.213, beta_y2: 0.225, chi2: 0.001, p_parallel: 0.980, terpenuhi: true },
          { konstruk: 'c_sosial', beta_y1: -0.009, beta_y2: 0.854, chi2: 2.998, p_parallel: 0.083, terpenuhi: true },
          { konstruk: 'c_risiko', beta_y1: 0.216, beta_y2: -0.209, chi2: 1.722, p_parallel: 0.189, terpenuhi: true },
          { konstruk: 'c_jaminan', beta_y1: -0.316, beta_y2: 0.475, chi2: 1.771, p_parallel: 0.183, terpenuhi: true },
          { konstruk: 'c_fungsional', beta_y1: -0.501, beta_y2: -0.771, chi2: 0.370, p_parallel: 0.543, terpenuhi: true },
          { konstruk: 'c_perbandingan', beta_y1: 0.432, beta_y2: 0.228, chi2: 0.197, p_parallel: 0.657, terpenuhi: true }
        ]
      },
      modelSummary: {
        n: 39,
        converged: true,
        ll: -29.056,
        llNull: -35.533,
        lrChi2: 12.952,
        df: 7,
        lrPvalue: 0.0733,
        mcFaddenR2: 0.182,
        aic: 76.11,
        bic: 91.08
      },
      coefficients: [
        { konstruk: 'c_fungsional', koef_beta: -1.127, SE: 0.473, z: -2.381, p_value: 0.017, OR: 0.324, CI95_low: 0.128, CI95_high: 0.820, signif: true },
        { konstruk: 'c_promo', koef_beta: 0.902, SE: 0.529, z: 1.706, p_value: 0.088, OR: 2.464, CI95_low: 0.874, CI95_high: 6.946, signif: false },
        { konstruk: 'c_jaminan', koef_beta: -0.637, SE: 0.418, z: -1.523, p_value: 0.128, OR: 0.529, CI95_low: 0.233, CI95_high: 1.200, signif: false },
        { konstruk: 'c_perbandingan', koef_beta: 0.548, SE: 0.596, z: 0.919, p_value: 0.358, OR: 1.729, CI95_low: 0.538, CI95_high: 5.560, signif: false },
        { konstruk: 'c_sosial', koef_beta: 0.209, SE: 0.384, z: 0.545, p_value: 0.586, OR: 1.233, CI95_low: 0.581, CI95_high: 2.618, signif: false },
        { konstruk: 'c_kepercayaan', koef_beta: 0.127, SE: 0.447, z: 0.284, p_value: 0.776, OR: 1.136, CI95_low: 0.473, CI95_high: 2.728, signif: false },
        { konstruk: 'c_risiko', koef_beta: -0.045, SE: 0.596, z: -0.076, p_value: 0.940, OR: 0.956, CI95_low: 0.298, CI95_high: 3.072, signif: false }
      ],
      sensitivity: {
        models: [
          {
            name: 'OLR Utama (3 Kategori)',
            lrChi2: 12.95,
            df: 7,
            p: 0.0733,
            mcFaddenR2: 0.182,
            note: 'c_fungsional signifikan negatif (OR=0,324; p=0,017); c_promo marginal (OR=2,464; p=0,088).'
          },
          {
            name: 'OLR + Kontrol Gender',
            lrChi2: 22.34,
            df: 8,
            p: 0.0043,
            mcFaddenR2: 0.314,
            note: 'is_perempuan OR=17,382 [2,090; 144,558], p=0,0082 (CI sangat lebar karena 0 laki-laki pada y=2). c_fungsional tetap signifikan (p=0,023).'
          },
          {
            name: 'OLR 4-Kategori Asli',
            lrChi2: 13.34,
            df: 7,
            p: 0.0642,
            mcFaddenR2: 0.140,
            note: 'Memisahkan "Tidak pernah" vs "1-2 kali". Baik c_fungsional (OR=0,397; p=0,017) maupun c_promo (OR=2,363; p=0,037) signifikan!'
          }
        ],
        table: [
          { konstruk: 'c_promo', OR_utama: 2.464, p_utama: 0.088, OR_ctrl_gender: 2.265, p_ctrl_gender: 0.167, OR_4kat_asli: 2.363, p_4kat_asli: 0.037 },
          { konstruk: 'c_kepercayaan', OR_utama: 1.136, p_utama: 0.776, OR_ctrl_gender: 1.250, p_ctrl_gender: 0.661, OR_4kat_asli: 1.375, p_4kat_asli: 0.392 },
          { konstruk: 'c_sosial', OR_utama: 1.233, p_utama: 0.586, OR_ctrl_gender: 1.275, p_ctrl_gender: 0.581, OR_4kat_asli: 1.064, p_4kat_asli: 0.852 },
          { konstruk: 'c_risiko', OR_utama: 0.956, p_utama: 0.940, OR_ctrl_gender: 1.079, p_ctrl_gender: 0.909, OR_4kat_asli: 1.067, p_4kat_asli: 0.878 },
          { konstruk: 'c_jaminan', OR_utama: 0.529, p_utama: 0.128, OR_ctrl_gender: 0.591, p_ctrl_gender: 0.260, OR_4kat_asli: 0.578, p_4kat_asli: 0.110 },
          { konstruk: 'c_fungsional', OR_utama: 0.324, p_utama: 0.017, OR_ctrl_gender: 0.277, p_ctrl_gender: 0.023, OR_4kat_asli: 0.397, p_4kat_asli: 0.017 },
          { konstruk: 'c_perbandingan', OR_utama: 1.729, p_utama: 0.358, OR_ctrl_gender: 0.990, p_ctrl_gender: 0.988, OR_4kat_asli: 1.046, p_4kat_asli: 0.914 }
        ]
      }
    },

    clustering: {
      evalMetrics: [
        { metode: 'KMeans', k: 2, silhouette: 0.228, DBI: 1.646, CH: 11.800, ukuran: '[25, 14]', min_ukuran: 14 },
        { metode: 'KMeans', k: 3, silhouette: 0.195, DBI: 1.663, CH: 10.363, ukuran: '[21, 14, 4]', min_ukuran: 4 },
        { metode: 'KMeans', k: 4, silhouette: 0.197, DBI: 1.487, CH: 9.411, ukuran: '[20, 8, 7, 4]', min_ukuran: 4 },
        { metode: 'KMeans', k: 5, silhouette: 0.140, DBI: 1.541, CH: 8.544, ukuran: '[14, 7, 7, 7, 4]', min_ukuran: 4 },
        { metode: 'Hierarchical', k: 2, silhouette: 0.166, DBI: 1.791, CH: 9.668, ukuran: '[21, 18]', min_ukuran: 18 },
        { metode: 'Hierarchical', k: 3, silhouette: 0.163, DBI: 1.670, CH: 9.153, ukuran: '[18, 18, 3]', min_ukuran: 3 },
        { metode: 'Hierarchical', k: 4, silhouette: 0.165, DBI: 1.612, CH: 8.480, ukuran: '[18, 10, 8, 3]', min_ukuran: 3 },
        { metode: 'Hierarchical', k: 5, silhouette: 0.162, DBI: 1.402, CH: 7.831, ukuran: '[18, 10, 5, 3, 3]', min_ukuran: 3 }
      ],
      ariAgreement: [
        { k: 2, ari: 0.396 },
        { k: 3, ari: 0.678 },
        { k: 4, ari: 0.764 },
        { k: 5, ari: 0.439 }
      ],
      nullBaseline: [
        { k: 2, silhouette_KMeans: 0.228, null_mean: 0.164, null_p95: 0.217, di_atas_p95: true },
        { k: 3, silhouette_KMeans: 0.195, null_mean: 0.159, null_p95: 0.193, di_atas_p95: true },
        { k: 4, silhouette_KMeans: 0.197, null_mean: 0.164, null_p95: 0.198, di_atas_p95: false },
        { k: 5, silhouette_KMeans: 0.140, null_mean: 0.173, null_p95: 0.208, di_atas_p95: false }
      ],
      bootstrapStability: [
        { metode: 'KMeans', k: 2, ARI_rata2: 0.577, p5: 0.107, p95: 1.000 },
        { metode: 'KMeans', k: 3, ARI_rata2: 0.641, p5: 0.262, p95: 1.000 },
        { metode: 'KMeans', k: 4, ARI_rata2: 0.563, p5: 0.266, p95: 0.898 },
        { metode: 'KMeans', k: 5, ARI_rata2: 0.484, p5: 0.267, p95: 0.713 },
        { metode: 'Hierarchical', k: 2, ARI_rata2: 0.377, p5: -0.041, p95: 1.000 },
        { metode: 'Hierarchical', k: 3, ARI_rata2: 0.450, p5: 0.130, p95: 0.820 },
        { metode: 'Hierarchical', k: 4, ARI_rata2: 0.518, p5: 0.244, p95: 0.822 },
        { metode: 'Hierarchical', k: 5, ARI_rata2: 0.515, p5: 0.258, p95: 0.804 }
      ],
      selectedModel: {
        method: 'KMeans',
        k: 2,
        clusters: [
          { id: 1, label: 'Klaster 1 · Pertimbangan Moderat', n: 14, pct: 35.9 },
          { id: 2, label: 'Klaster 2 · High-Consideration', n: 25, pct: 64.1 }
        ]
      },
      profile: [
        { konstruk: 'c_promo', label: 'Promo', k1_median: 3.00, k2_median: 4.00, k1_mean: 2.79, k2_mean: 4.12 },
        { konstruk: 'c_kepercayaan', label: 'Kepercayaan', k1_median: 4.00, k2_median: 5.00, k1_mean: 4.00, k2_mean: 4.76 },
        { konstruk: 'c_sosial', label: 'Sosial', k1_median: 3.50, k2_median: 4.00, k1_mean: 3.57, k2_mean: 3.78 },
        { konstruk: 'c_risiko', label: 'Risiko', k1_median: 4.00, k2_median: 5.00, k1_mean: 3.36, k2_mean: 4.68 },
        { konstruk: 'c_jaminan', label: 'Jaminan', k1_median: 4.00, k2_median: 5.00, k1_mean: 3.57, k2_mean: 4.28 },
        { konstruk: 'c_fungsional', label: 'Fungsional', k1_median: 3.50, k2_median: 5.00, k1_mean: 3.50, k2_mean: 4.56 },
        { konstruk: 'c_perbandingan', label: 'Perbandingan', k1_median: 4.00, k2_median: 5.00, k1_mean: 3.50, k2_mean: 4.60 }
      ],
      crosstabs: {
        byY: [
          { klaster: 1, y0: 10, y1: 2, y2: 2, pct_y0: 0.71, pct_y1: 0.14, pct_y2: 0.14 },
          { klaster: 2, y0: 14, y1: 8, y2: 3, pct_y0: 0.56, pct_y1: 0.32, pct_y2: 0.12 }
        ],
        byGender: [
          { klaster: 1, laki: 7, perempuan: 7 },
          { klaster: 2, laki: 11, perempuan: 14 }
        ]
      },
      pca: {
        explainedVariance: [0.3386, 0.1702],
        loadings: [
          { konstruk: 'c_promo', PC1: 0.3625, PC2: -0.3036 },
          { konstruk: 'c_kepercayaan', PC1: 0.4258, PC2: -0.0804 },
          { konstruk: 'c_sosial', PC1: 0.1523, PC2: -0.3158 },
          { konstruk: 'c_risiko', PC1: 0.4804, PC2: -0.0372 },
          { konstruk: 'c_jaminan', PC1: 0.3262, PC2: 0.6102 },
          { konstruk: 'c_fungsional', PC1: 0.2712, PC2: -0.5664 },
          { konstruk: 'c_perbandingan', PC1: 0.5034, PC2: 0.3274 }
        ],
        points: [
          { id: 1, pc1: 1.2767, pc2: 0.1829, klaster: 2, jurusan: 'Sains Data Terapan', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' },
          { id: 2, pc1: 1.1884, pc2: -0.9225, klaster: 2, jurusan: 'Sains Data Terapan', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 3, pc1: 0.3276, pc2: -1.8722, klaster: 2, jurusan: 'Teknik Telekomunikasi', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' },
          { id: 4, pc1: 0.7181, pc2: 0.3984, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' },
          { id: 5, pc1: 1.5735, pc2: 0.6979, klaster: 2, jurusan: 'Sains Data Terapan', gender: 'Perempuan', y_keputusan: 2, frek_checkout: '6-10 kali', platform: 'Tokopedia, TikTok Shop' },
          { id: 6, pc1: 1.4756, pc2: 0.8955, klaster: 2, jurusan: 'Sains Data Terapan', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, TikTok Shop' },
          { id: 7, pc1: -0.7489, pc2: -0.2526, klaster: 1, jurusan: 'Teknologi Rekayasa Multimedia', gender: 'Perempuan', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 8, pc1: 0.9338, pc2: 0.3833, klaster: 2, jurusan: 'Sains Data Terapan', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' },
          { id: 9, pc1: -0.3402, pc2: 0.2494, klaster: 2, jurusan: 'Teknologi Game', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, Tokopedia' },
          { id: 10, pc1: -1.1116, pc2: 0.9305, klaster: 1, jurusan: 'Teknik Informatika', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: 'Tidak pernah', platform: 'Shopee' },
          { id: 11, pc1: 0.1461, pc2: -1.5190, klaster: 2, jurusan: 'Teknologi Game', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 12, pc1: 0.9119, pc2: 0.0816, klaster: 2, jurusan: 'Teknologi Rekayasa Internet', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: 'Tidak pernah', platform: 'Shopee, Tokopedia' },
          { id: 13, pc1: 0.6962, pc2: 0.0968, klaster: 2, jurusan: 'Teknologi Rekayasa Internet', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' },
          { id: 14, pc1: 0.7968, pc2: -0.2946, klaster: 2, jurusan: 'Teknologi Rekayasa Internet', gender: 'Laki-laki', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, Tokopedia' },
          { id: 15, pc1: -1.4420, pc2: 3.0458, klaster: 1, jurusan: 'Teknologi Rekayasa Internet', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, Tokopedia' },
          { id: 16, pc1: 0.2404, pc2: 0.8260, klaster: 2, jurusan: 'Teknologi Rekayasa Internet', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: 'Tidak pernah', platform: 'Shopee' },
          { id: 17, pc1: 0.9973, pc2: -0.4691, klaster: 2, jurusan: 'Teknologi Rekayasa Multimedia', gender: 'Perempuan', y_keputusan: 2, frek_checkout: '6-10 kali', platform: 'Shopee, TikTok Shop' },
          { id: 18, pc1: -0.3045, pc2: 0.7301, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, Tokopedia' },
          { id: 19, pc1: 1.1699, pc2: -0.8269, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, Lazada' },
          { id: 20, pc1: -0.4369, pc2: -0.0687, klaster: 1, jurusan: 'Sains Data Terapan', gender: 'Perempuan', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, TikTok Shop' },
          { id: 21, pc1: -0.9199, pc2: 0.5775, klaster: 1, jurusan: 'Teknologi Rekayasa Internet', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 22, pc1: 0.8137, pc2: 0.3369, klaster: 2, jurusan: 'Sistem Pembangkit Energi', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, TikTok Shop' },
          { id: 23, pc1: -4.1806, pc2: -3.1977, klaster: 1, jurusan: 'Teknik Informatika', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 24, pc1: -0.7706, pc2: 0.6284, klaster: 1, jurusan: 'Teknik Telekomunikasi', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' },
          { id: 25, pc1: 1.3873, pc2: -0.2098, klaster: 2, jurusan: 'Sistem Pembangkit Energi', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, TikTok Shop' },
          { id: 26, pc1: 1.3851, pc2: -2.2975, klaster: 2, jurusan: 'Sains Data Terapan', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Tokopedia, TikTok Shop' },
          { id: 27, pc1: -0.4072, pc2: 1.2375, klaster: 1, jurusan: 'Teknologi Rekayasa Multimedia', gender: 'Perempuan', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, Tokopedia' },
          { id: 28, pc1: 2.0684, pc2: -0.3384, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 2, frek_checkout: '6-10 kali', platform: 'Shopee, TikTok Shop' },
          { id: 29, pc1: 2.2411, pc2: -0.6963, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 0, frek_checkout: 'Tidak pernah', platform: 'Shopee, TikTok Shop' },
          { id: 30, pc1: -1.3105, pc2: 1.4004, klaster: 1, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 0, frek_checkout: 'Tidak pernah', platform: 'Shopee' },
          { id: 31, pc1: 1.6793, pc2: -0.2259, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, Tokopedia' },
          { id: 32, pc1: -1.5992, pc2: -0.5516, klaster: 1, jurusan: 'Teknologi Rekayasa Internet', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 33, pc1: -4.0189, pc2: -0.0292, klaster: 1, jurusan: 'Teknik Informatika', gender: 'Laki-laki', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee' },
          { id: 34, pc1: 0.7945, pc2: -0.1585, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, TikTok Shop' },
          { id: 35, pc1: -2.7476, pc2: 0.1448, klaster: 1, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 2, frek_checkout: '6-10 kali', platform: 'Shopee, TikTok Shop' },
          { id: 36, pc1: -2.7290, pc2: -0.4814, klaster: 1, jurusan: 'Teknologi Game', gender: 'Laki-laki', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee' },
          { id: 37, pc1: -0.9666, pc2: 1.7484, klaster: 1, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 2, frek_checkout: '6-10 kali', platform: 'Shopee, TikTok Shop' },
          { id: 38, pc1: -0.1550, pc2: -0.9532, klaster: 2, jurusan: 'Teknik Elektro Industri', gender: 'Perempuan', y_keputusan: 0, frek_checkout: '1-2 kali', platform: 'Shopee, TikTok Shop' },
          { id: 39, pc1: 1.3674, pc2: 0.7728, klaster: 2, jurusan: 'Teknik Informatika', gender: 'Perempuan', y_keputusan: 1, frek_checkout: '3-5 kali', platform: 'Shopee, TikTok Shop' }
        ]
      }
    }
  };
}
