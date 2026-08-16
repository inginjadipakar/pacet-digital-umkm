import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingCart, Menu, X, Star, ArrowRight,
  Leaf, Flame, Package, Award, Check,
} from "lucide-react";

import snackBagsImg from "@/imports/Snacks_Studio_Shoot_-_Cloud_Background.jpg";

// ─── Brand Data ──────────────────────────────────────────────────────────────

const PRODUCTS = [
  {
    id: 1,
    name: "Singkong Original",
    flavor: "THE OG",
    badge: "BESTSELLER",
    desc: "Gurih classic dari singkong Lampung pilihan. Renyah tiap gigitan.",
    price: "15.000",
    bg: "#F5C842",
    badgeBg: "#E8340A",
    badgeText: "#FFFFFF",
    rating: 4.9,
    reviews: 2341,
    emoji: "🍟",
  },
  {
    id: 2,
    name: "Singkong Balado",
    flavor: "PEDAS ABIS",
    badge: "FAVORIT",
    desc: "Sambal merah legit level 3. Pedas yang bikin nagih terus.",
    price: "18.000",
    bg: "#E8340A",
    badgeBg: "#F5C842",
    badgeText: "#1C1008",
    rating: 4.8,
    reviews: 1876,
    emoji: "🌶️",
  },
  {
    id: 3,
    name: "Tempe Manis",
    flavor: "SWEET BOMB",
    badge: "VEGAN ✓",
    desc: "Tempe lokal, gula aren asli. Gurih-manis yang sempurna.",
    price: "16.000",
    bg: "#2DB87A",
    badgeBg: "#FEF3E2",
    badgeText: "#1C1008",
    rating: 4.7,
    reviews: 987,
    emoji: "✨",
  },
  {
    id: 4,
    name: "Pisang Coklat",
    flavor: "DARK CHOCO",
    badge: "NEW",
    desc: "Pisang kepok tipis crispy, balutan dark chocolate Belgium.",
    price: "17.000",
    bg: "#4A2C1A",
    badgeBg: "#F5C842",
    badgeText: "#1C1008",
    rating: 4.6,
    reviews: 543,
    emoji: "🍫",
  },
  {
    id: 5,
    name: "Ubi Ungu",
    flavor: "PURPLE POWER",
    badge: "SEHAT",
    desc: "Ubi ungu Cilembu alami. Warna cantik, rasa autentik.",
    price: "15.000",
    bg: "#7B2D8B",
    badgeBg: "#F5C842",
    badgeText: "#1C1008",
    rating: 4.8,
    reviews: 765,
    emoji: "🟣",
  },
  {
    id: 6,
    name: "Pedas Level 10",
    flavor: "DARE YOU",
    badge: "🔥 EXTREME",
    desc: "Ghost pepper impor. Sungguh bukan buat penakut.",
    price: "20.000",
    bg: "#FF4500",
    badgeBg: "#1C1008",
    badgeText: "#F5C842",
    rating: 4.9,
    reviews: 432,
    emoji: "🔥",
  },
];

const MARQUEE = [
  "RENYAH BENERAN",
  "ASLI INDONESIA",
  "TANPA PENGAWET",
  "100% LOKAL",
  "KRIUK!",
  "MADE WITH ❤️",
  "SNACK NUSANTARA",
  "KUALITAS TERBAIK",
];

const FEATURES = [
  {
    Icon: Leaf,
    title: "100% Bahan Alami",
    desc: "Tanpa MSG, pengawet, atau pewarna buatan. Bahan pilihan dari petani lokal Indonesia.",
    color: "#2DB87A",
  },
  {
    Icon: Flame,
    title: "Renyah Tahan Lama",
    desc: "Proses penggorengan unik menjaga kerenyahan produk hingga 6 bulan penuh.",
    color: "#E8340A",
  },
  {
    Icon: Package,
    title: "Kemasan Aman",
    desc: "Food-grade, sealed vakum rapat, aman untuk seluruh anggota keluarga.",
    color: "#7B2D8B",
  },
  {
    Icon: Award,
    title: "Sertifikat BPOM",
    desc: "Telah lulus uji keamanan pangan Badan Pengawas Obat dan Makanan RI.",
    color: "#F5C842",
  },
];

const TESTIMONIALS = [
  {
    name: "Siti Rahayu",
    city: "Jakarta",
    text: "Udah nggak bisa balik ke kripik biasa lagi. Bumbunya nempel dan renyahnya tahan lama banget!",
    product: "Singkong Balado",
    stars: 5,
  },
  {
    name: "Budi Santoso",
    city: "Surabaya",
    text: "Tempe manisnya JUARA. Paduan manis-gurih yang pas banget. Langsung borong 10 pack untuk kantor!",
    product: "Tempe Manis",
    stars: 5,
  },
  {
    name: "Dewi Permatasari",
    city: "Bandung",
    text: "Ubi ungunya cantik dan enak! Senang tau pakai bahan alami, aman buat anak-anak saya.",
    product: "Ubi Ungu",
    stars: 5,
  },
];

const ff = {
  display: { fontFamily: "'Fredoka', sans-serif" } as const,
  body: { fontFamily: "'Nunito', sans-serif" } as const,
};

function MarqueeBand() {
  const doubled = [...MARQUEE, ...MARQUEE];
  return (
    <div className="bg-[#E8340A] border-y-4 border-[#1C1008] overflow-hidden py-3.5">
      <style>{`@keyframes kriuk-marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}`}</style>
      <div
        className="flex whitespace-nowrap"
        style={{ width: "max-content", animation: "kriuk-marquee 22s linear infinite" }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="shrink-0 text-white font-extrabold text-sm tracking-wider uppercase px-6"
          >
            {item}
            <span className="text-[#F5C842] ml-5">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ProductCard({
  p,
  onAdd,
}: {
  p: (typeof PRODUCTS)[0];
  onAdd: () => void;
}) {
  const labelColor = p.bg === "#4A2C1A" ? "#C49A6C" : p.bg;

  return (
    <motion.div
      className="rounded-[2rem] overflow-visible cursor-pointer relative flex flex-col"
      style={{ backgroundColor: p.bg }}
      whileHover={{ y: -10, scale: 1.025 }}
      transition={{ type: "spring", stiffness: 280, damping: 20 }}
    >
      {/* Badge sticker */}
      <span
        className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide leading-none"
        style={{
          backgroundColor: p.badgeBg,
          color: p.badgeText,
          transform: "rotate(-8deg)",
          boxShadow: "2px 3px 0px rgba(0,0,0,0.35)",
        }}
      >
        {p.badge}
      </span>

      {/* Emoji visual */}
      <div className="pt-16 pb-5 flex items-center justify-center h-44 shrink-0">
        <span className="text-[5rem] drop-shadow-lg" role="img" aria-label={p.name}>
          {p.emoji}
        </span>
      </div>

      {/* Info panel */}
      <div className="bg-white mx-3 mb-3 rounded-[1.5rem] p-4">
        <div
          className="text-[10px] font-extrabold uppercase tracking-[0.2em] mb-1.5"
          style={{ color: labelColor }}
        >
          — {p.flavor}
        </div>
        <h3
          className="text-[1.2rem] font-extrabold text-[#1C1008] leading-tight mb-1.5"
          style={ff.display}
        >
          {p.name}
        </h3>
        <p className="text-[#8B6E4E] text-[13px] leading-snug mb-3">{p.desc}</p>
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.floor(p.rating)
                  ? "fill-[#F5C842] text-[#F5C842]"
                  : "fill-none text-gray-200"
              }`}
            />
          ))}
          <span className="text-[11px] text-[#8B6E4E] ml-1">
            ({p.reviews.toLocaleString("id-ID")})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xl font-extrabold text-[#1C1008]" style={ff.display}>
            Rp {p.price}
          </span>
          <button
            onClick={onAdd}
            className="bg-[#1C1008] text-white px-4 py-2 rounded-full text-[13px] font-extrabold hover:bg-[#E8340A] transition-colors active:scale-95 cursor-pointer"
          >
            + Tambah
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export const KripikPage: React.FC = () => {
  const [cart, setCart] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FEF3E2] text-[#1C1008] overflow-x-hidden" style={ff.body}>

      {/* ── NAV ────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-40 bg-[#FEF3E2]/92 backdrop-blur-md border-b-2 border-[#1C1008]">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <span className="text-2xl font-bold tracking-tight shrink-0" style={ff.display}>
            KRIUK!
          </span>

          <div className="hidden md:flex items-center gap-8">
            {["Produk", "Varian", "Tentang", "Blog"].map((l) => (
              <a
                key={l}
                href="#products"
                className="text-sm font-bold hover:text-[#E8340A] transition-colors"
              >
                {l}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative p-2 rounded-full hover:bg-[#F5C842]/30 transition-colors cursor-pointer"
              aria-label="Keranjang belanja"
            >
              <ShoppingCart className="w-5 h-5" />
              {cart > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-[#E8340A] text-white text-[10px] rounded-full flex items-center justify-center font-extrabold">
                  {cart}
                </span>
              )}
            </button>
            <a
              href="#products"
              className="hidden md:flex items-center gap-1.5 bg-[#E8340A] text-white px-5 py-2.5 rounded-full text-sm font-extrabold hover:bg-[#C42C08] transition-colors border-2 border-[#1C1008]"
            >
              Pesan Sekarang
            </a>
            <button
              className="md:hidden p-2 cursor-pointer"
              onClick={() => setMenuOpen((m) => !m)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t-2 border-[#1C1008] bg-[#FEF3E2] px-5 py-4 flex flex-col gap-3">
            {["Produk", "Varian", "Tentang", "Blog"].map((l) => (
              <a key={l} href="#products" className="text-sm font-bold py-1">
                {l}
              </a>
            ))}
            <a
              href="#products"
              className="bg-[#E8340A] text-white px-5 py-3 rounded-full text-sm font-extrabold text-center mt-2 border-2 border-[#1C1008]"
            >
              Pesan Sekarang
            </a>
          </div>
        )}
      </nav>

      {/* ── HERO ───────────────────────────────────────────── */}
      <section className="grid grid-cols-1 lg:grid-cols-[1fr_44%] min-h-[88vh]">
        {/* Text side */}
        <div className="flex flex-col justify-center px-8 md:px-16 lg:px-20 py-16 lg:py-0">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-[#F5C842] px-4 py-1.5 rounded-full text-xs font-extrabold uppercase tracking-widest mb-6 w-fit border-2 border-[#1C1008]"
          >
            🇮🇩 Snack Asli Indonesia
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl lg:text-[5.25rem] font-extrabold leading-none tracking-tight text-[#1C1008] mb-6"
            style={ff.display}
          >
            NGGAK ADA<br />
            YANG LEBIH<br />
            <span className="text-[#E8340A]">RENYAH.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-[#8B6E4E] text-lg max-w-md mb-8 leading-relaxed"
          >
            Dibuat dari singkong, tempe, dan ubi pilihan. Bumbu meresap, renyah awet, tanpa bahan pengawet.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4 mb-12"
          >
            <a
              href="#products"
              className="flex items-center gap-2 bg-[#E8340A] text-white px-7 py-3.5 rounded-full text-sm font-extrabold hover:bg-[#C42C08] transition-colors border-2 border-[#1C1008]"
            >
              Pilih Varian <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#about"
              className="flex items-center gap-2 border-2 border-[#1C1008] text-[#1C1008] px-7 py-3.5 rounded-full text-sm font-extrabold hover:bg-[#1C1008] hover:text-[#FEF3E2] transition-all"
            >
              Tentang Kami
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.55 }}
            className="flex gap-10"
          >
            {[
              ["50K+", "Pelanggan"],
              ["6", "Varian"],
              ["4.9★", "Rating"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="text-2xl font-extrabold text-[#1C1008]" style={ff.display}>
                  {num}
                </div>
                <div className="text-[11px] text-[#8B6E4E] uppercase tracking-wider font-bold">
                  {label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Photo side */}
        <div className="relative h-72 lg:h-auto overflow-hidden bg-[#87CEEB]">
          <motion.img
            src={snackBagsImg}
            alt="Berbagai varian kripik KRIUK! yang berwarna-warni"
            className="w-full h-full object-cover object-center"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          />
          {/* Rotating stamp */}
          <motion.div
            className="absolute bottom-8 left-8 bg-[#E8340A] text-white w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 border-white shadow-xl z-10"
            animate={{ rotate: [0, 6, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <span className="text-lg font-extrabold leading-none" style={ff.display}>
              KRIUK!
            </span>
            <span className="text-[9px] font-bold uppercase tracking-widest mt-0.5">
              since 2020
            </span>
          </motion.div>
        </div>
      </section>

      {/* ── MARQUEE ────────────────────────────────────────── */}
      <MarqueeBand />

      {/* ── PRODUCTS ───────────────────────────────────────── */}
      <section id="products" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
          >
            <div>
              <div className="text-[#E8340A] text-xs font-extrabold uppercase tracking-[0.25em] mb-3">
                — Pilih Favoritmu
              </div>
              <h2
                className="text-5xl lg:text-6xl font-extrabold text-[#1C1008] leading-none"
                style={ff.display}
              >
                SEMUA<br />VARIAN
              </h2>
            </div>
            <p className="text-[#8B6E4E] max-w-xs leading-relaxed text-sm">
              Enam varian dari bahan lokal terbaik Nusantara. Gurih, pedas, manis, sampai extreme — semua ada.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {PRODUCTS.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <ProductCard p={p} onAdd={() => setCart((c) => c + 1)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY KRIUK ──────────────────────────────────────── */}
      <section id="about" className="py-20 px-6 bg-[#F5C842] border-y-4 border-[#1C1008]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-5xl lg:text-6xl font-extrabold text-[#1C1008] leading-none mb-4"
              style={ff.display}
            >
              KENAPA KRIUK?
            </h2>
            <p className="text-[#4A2C1A] max-w-md mx-auto text-sm leading-relaxed">
              Bukan cuma soal rasa. Kami peduli bahan, proses, dan keamanan produk yang masuk ke mulut kamu.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURES.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-3xl p-6 border-2 border-[#1C1008] hover:shadow-lg transition-shadow"
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: f.color }}
                >
                  <f.Icon className="w-6 h-6 text-white" />
                </div>
                <h4
                  className="text-lg font-extrabold text-[#1C1008] mb-2"
                  style={ff.display}
                >
                  {f.title}
                </h4>
                <p className="text-[#8B6E4E] text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* Checklist */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-12 bg-white rounded-3xl border-2 border-[#1C1008] p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Tanpa MSG",
                "Tanpa Pengawet",
                "Tanpa Pewarna Buatan",
                "Bahan Lokal 100%",
                "HALAL MUI",
                "Sertifikat BPOM RI",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#2DB87A] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                  </div>
                  <span className="font-bold text-sm text-[#1C1008]">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section className="py-20 px-6 bg-[#1C1008]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2
              className="text-5xl lg:text-6xl font-extrabold text-white leading-none mb-4"
              style={ff.display}
            >
              MEREKA{" "}
              <span className="text-[#F5C842]">BILANG</span>{" "}
              APA?
            </h2>
            <p className="text-[#8B6E4E] text-sm max-w-sm mx-auto">
              Ribuan pelanggan setia KRIUK! dari seluruh Indonesia.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-[#2A1E16] rounded-3xl p-6 border-2 border-[#3A2E26] hover:border-[#F5C842] transition-colors"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.stars }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-[#F5C842] text-[#F5C842]" />
                  ))}
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-5 italic">
                  "{t.text}"
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-white font-extrabold text-sm">{t.name}</div>
                    <div className="text-[#8B6E4E] text-xs">{t.city}</div>
                  </div>
                  <div className="bg-[#E8340A] text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full">
                    {t.product}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-[#1C1008] py-14 px-6 border-t-4 border-[#E8340A]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8B6E4E]">
          <p>© 2026 KRIUK! Snack Nusantara • PacetGo Digital Platform.</p>
          <p>Dibuat dengan ❤️ di Indonesia</p>
        </div>
      </footer>
    </div>
  );
};
