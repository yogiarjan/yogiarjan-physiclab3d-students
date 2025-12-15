
import React from 'react';
import { SimulationType } from '../types';
import { BookOpen } from 'lucide-react';

interface FormulaData {
  title: string;
  formula: string;
  explanation: string;
  variables: string[];
}

const FORMULA_DB: Record<string, FormulaData> = {
  [SimulationType.PROJECTILE]: {
    title: "Gerak Parabola",
    formula: "y = x tan(θ) - (g x²) / (2 v₀² cos²(θ))",
    explanation: "Lintasan benda yang dilempar membentuk parabola. Jarak terjauh dicapai pada sudut 45°.",
    variables: ["v₀: Kecepatan Awal", "θ: Sudut Luncur", "g: Gravitasi"]
  },
  [SimulationType.ORBIT]: {
    title: "Hukum Kepler & Gravitasi",
    formula: "F = G (m₁ m₂) / r²",
    explanation: "Gaya gravitasi menarik planet ke bintang. Planet yang lebih dekat bergerak lebih cepat.",
    variables: ["F: Gaya Gravitasi", "r: Jarak", "m: Massa"]
  },
  [SimulationType.PENDULUM]: {
    title: "Periode Pendulum",
    formula: "T = 2π √(L / g)",
    explanation: "Waktu satu ayunan penuh (periode) hanya bergantung pada panjang tali, bukan massa bandul.",
    variables: ["T: Periode", "L: Panjang Tali", "g: Gravitasi"]
  },
  [SimulationType.SPRING]: {
    title: "Hukum Hooke",
    formula: "F = -k x",
    explanation: "Gaya pegas berlawanan dengan arah simpangan. Semakin keras pegas (k), semakin besar gayanya.",
    variables: ["F: Gaya Pemulih", "k: Konstanta Pegas", "x: Simpangan"]
  },
  [SimulationType.COLLISION]: {
    title: "Kekekalan Momentum",
    formula: "m₁v₁ + m₂v₂ = m₁v₁' + m₂v₂'",
    explanation: "Total momentum sebelum dan sesudah tumbukan adalah sama pada sistem tertutup.",
    variables: ["p: Momentum (m·v)", "e: Koefisien Restitusi"]
  },
  [SimulationType.BUOYANCY]: {
    title: "Hukum Archimedes",
    formula: "F_b = ρ_f V g",
    explanation: "Gaya apung ke atas sama dengan berat fluida yang dipindahkan oleh benda.",
    variables: ["F_b: Gaya Apung", "ρ_f: Massa Jenis Fluida", "V: Volume Tercelup"]
  },
  [SimulationType.WAVE]: {
    title: "Superposisi Gelombang",
    formula: "y_total = y₁ + y₂",
    explanation: "Ketika dua gelombang bertemu, amplitudonya dijumlahkan. Bisa saling menguatkan atau melemahkan.",
    variables: ["y: Simpangan", "A: Amplitudo", "f: Frekuensi"]
  },
  [SimulationType.ELECTRIC_FIELD]: {
    title: "Hukum Coulomb",
    formula: "E = k q / r²",
    explanation: "Medan listrik (E) menunjukkan arah gaya yang akan dialami oleh muatan positif. Garis keluar dari (+) dan masuk ke (-).",
    variables: ["E: Medan Listrik", "q: Muatan", "r: Jarak"]
  },
  [SimulationType.OPTICS]: {
    title: "Hukum Snellius",
    formula: "n₁ sin(θ₁) = n₂ sin(θ₂)",
    explanation: "Cahaya membelok saat melewati medium dengan kepadatan berbeda (indeks bias berbeda).",
    variables: ["n: Indeks Bias", "θ: Sudut Bias"]
  },
  [SimulationType.RIEMANN_SUM]: {
    title: "Integral Riemann",
    formula: "Area ≈ Σ f(x) Δx",
    explanation: "Luas di bawah kurva dapat didekati dengan menjumlahkan luas persegi panjang kecil. Semakin kecil lebarnya (Δx), semakin akurat hasilnya.",
    variables: ["Σ: Sigma (Jumlah)", "f(x): Tinggi", "Δx: Lebar"]
  },
  [SimulationType.DOUBLE_PENDULUM]: {
    title: "Teori Chaos",
    formula: "Sistem Dinamis Non-Linear",
    explanation: "Perubahan kecil pada kondisi awal menyebabkan perbedaan hasil yang sangat besar (Efek Kupu-kupu). Sulit diprediksi.",
    variables: ["θ: Sudut", "ω: Kecepatan Sudut"]
  },
  [SimulationType.IDEAL_GAS]: {
    title: "Hukum Gas Ideal",
    formula: "PV = nRT",
    explanation: "Tekanan (P) dan Volume (V) berbanding terbalik. Suhu (T) berkaitan dengan energi kinetik partikel.",
    variables: ["P: Tekanan", "V: Volume", "T: Suhu (Kelvin)"]
  },
  [SimulationType.GALTON_BOARD]: {
    title: "Distribusi Normal",
    formula: "P(x) = (1/σ√2π) e^(-(x-μ)²/2σ²)",
    explanation: "Banyak kejadian acak (bola jatuh) akan membentuk pola kurva lonceng. Kebanyakan bola akan jatuh di tengah.",
    variables: ["μ: Rata-rata", "σ: Standar Deviasi"]
  },
  [SimulationType.UNIT_CIRCLE]: {
    title: "Trigonometri",
    formula: "sin(θ) = y / r, cos(θ) = x / r",
    explanation: "Gerak melingkar pada lingkaran satuan memproyeksikan gelombang sinus dan cosinus yang periodik.",
    variables: ["θ: Sudut", "r: Jari-jari (1)"]
  },
  [SimulationType.VECTOR_ADDITION]: {
    title: "Penjumlahan Vektor",
    formula: "R = √(Rx² + Ry²)",
    explanation: "Vektor resultan (R) didapat dengan menjumlahkan komponen X dan Y dari vektor-vektor penyusunnya (Metode Jajar Genjang).",
    variables: ["R: Resultan", "Rx, Ry: Komponen"]
  },
  [SimulationType.INCLINED_PLANE]: {
    title: "Bidang Miring",
    formula: "F_net = mg sin(θ) - μmg cos(θ)",
    explanation: "Benda meluncur jika gaya gravitasi sejajar bidang lebih besar dari gaya gesek. Sudut (θ) menentukan percepatan.",
    variables: ["μ: Koefisien Gesek", "θ: Kemiringan", "N: Gaya Normal"]
  },
  [SimulationType.CENTRIPETAL_FORCE]: {
    title: "Gaya Sentripetal",
    formula: "F_c = m v² / r",
    explanation: "Agar benda bergerak melingkar, diperlukan gaya yang selalu menarik ke arah pusat lingkaran.",
    variables: ["v: Kecepatan", "r: Jari-jari", "m: Massa"]
  },
  [SimulationType.LORENTZ_FORCE]: {
    title: "Gaya Lorentz",
    formula: "F = q(v × B)",
    explanation: "Muatan listrik yang bergerak dalam medan magnet akan mengalami gaya tegak lurus, menyebabkan lintasan melengkung/spiral.",
    variables: ["B: Medan Magnet", "v: Kecepatan", "q: Muatan"]
  },
  [SimulationType.SOLID_REVOLUTION]: {
    title: "Volume Benda Putar",
    formula: "V = π ∫ [f(x)]² dx",
    explanation: "Memutar kurva 2D mengelilingi sumbu akan menghasilkan bangun ruang 3D. Volume dihitung dengan Integral.",
    variables: ["V: Volume", "f(x): Jari-jari fungsi"]
  },
  [SimulationType.DOPPLER_EFFECT]: {
    title: "Efek Doppler",
    formula: "f_obs = f_s (v + v_obs) / (v - v_s)",
    explanation: "Frekuensi bunyi terdengar lebih tinggi saat sumber mendekat (gelombang memadat) dan lebih rendah saat menjauh.",
    variables: ["f: Frekuensi", "v: Kecepatan Bunyi", "v_s: Kec. Sumber"]
  },
  [SimulationType.ROLLING_RACE]: {
    title: "Momen Inersia",
    formula: "I = k m r²",
    explanation: "Benda dengan massa terpusat di pinggir (Cincin, k=1) lebih sulit berputar daripada di tengah (Bola, k=2/5), jadi lebih lambat.",
    variables: ["I: Inersia", "k: Konstanta Bentuk", "m: Massa"]
  },
  [SimulationType.FRACTAL_GEOMETRY]: {
    title: "Dimensi Fraktal",
    formula: "D = log(N) / log(S)",
    explanation: "Fraktal memiliki struktur yang berulang (self-similar). Menger Sponge memiliki luas permukaan tak hingga tapi volume nol.",
    variables: ["N: Jumlah bagian", "S: Faktor skala"]
  },
  [SimulationType.LINEAR_TRANSFORM]: {
    title: "Transformasi Matriks",
    formula: "Av = b",
    explanation: "Matriks mengubah ruang vektor. Determinan menunjukkan seberapa besar area/volume berubah skalanya.",
    variables: ["A: Matriks", "v: Vektor", "det: Determinan"]
  },
  [SimulationType.OHMS_LAW]: {
    title: "Hukum Ohm",
    formula: "V = I R",
    explanation: "Tegangan (V) mendorong Arus (I) melewati Hambatan (R). Daya (P) adalah energi per detik (P = VI).",
    variables: ["V: Volt", "I: Ampere", "R: Ohm", "P: Watt"]
  }
};

const FormulaPanel: React.FC<{ type: SimulationType }> = ({ type }) => {
  const data = FORMULA_DB[type];

  if (!data) return null;

  return (
    <div className="mt-4 bg-slate-800/90 backdrop-blur-md border border-slate-700 p-4 rounded-2xl shadow-xl w-72">
      <div className="flex items-center gap-2 mb-3 border-b border-slate-700 pb-2">
        <BookOpen size={16} className="text-emerald-400" />
        <h3 className="font-bold text-white text-sm">Rumus Fisika & Math</h3>
      </div>
      
      <div className="mb-3">
        <h4 className="text-emerald-300 font-semibold text-sm mb-1">{data.title}</h4>
        <div className="bg-slate-900/50 p-2 rounded-lg text-center font-mono text-xs text-white border border-slate-700/50">
          {data.formula}
        </div>
      </div>

      <p className="text-xs text-slate-300 mb-3 leading-relaxed">
        {data.explanation}
      </p>

      <div className="flex flex-wrap gap-1">
        {data.variables.map((v, i) => (
          <div key={i} className="text-[10px] text-slate-400 bg-slate-700/30 px-2 py-1 rounded">
            {v}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormulaPanel;
