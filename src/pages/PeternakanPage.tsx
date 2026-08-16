import React, { useState, useEffect, useRef } from 'react'

/* ─── palette ───────────────────────────────────────────────── */
const C = {
  bg: '#F8FAF5',
  bgAlt: '#F0F6EB',
  white: '#FFFFFF',
  sky: '#EAF3FA',
  skyMid: '#C8DEEE',
  meadow900: '#152E20',
  meadow800: '#1E4430',
  meadow700: '#2A5C3F',
  meadow600: '#3D6B4A',
  meadow400: '#5A9068',
  meadow200: '#C0D9C8',
  meadow100: '#E0EDE4',
  amber: '#B87820',
  amberLight: '#D4962A',
  soil: '#7A5C38',
  soilLight: '#A08060',
  text: '#1A1A14',
  textMid: '#3A3A30',
  textMuted: '#6B7A62',
  border: '#D4E0CF',
  borderLight: '#E8F0E4',
}

type Category = 'semua' | 'bibit' | 'potong' | 'perah' | 'turunan'

interface Product {
  id: number
  name: string
  breed: string
  category: Category
  price: string
  priceUnit: string
  weight: string
  age: string
  badge?: string
  img: string
  desc: string
  stock: number
}

const PRODUCTS: Product[] = [
  {
    id: 1, name: 'Sapi Limosin', breed: 'Limousin', category: 'potong',
    price: 'Rp 28.500.000', priceUnit: '/ ekor', weight: '350–450 kg', age: '18–24 bln',
    badge: 'Terlaris',
    img: 'https://images.unsplash.com/photo-1649107606694-68739ba11dba?w=600&h=420&fit=crop&auto=format',
    desc: 'Ras unggulan dengan persentase karkas tinggi hingga 62%. Dagingnya tebal, berurat halus, dan sangat diminati pasar premium.',
    stock: 14,
  },
  {
    id: 2, name: 'Sapi Brahman', breed: 'Brahman', category: 'bibit',
    price: 'Rp 12.000.000', priceUnit: '/ ekor', weight: '180–220 kg', age: '4–6 bln',
    badge: 'Bibit Unggul',
    img: 'https://images.unsplash.com/photo-1641939458180-6bdc3dca9e40?w=600&h=420&fit=crop&auto=format',
    desc: 'Bibit jantan muda dengan genetika tropis terkuat. Tahan panas, adaptif, dan efisien dalam konversi pakan.',
    stock: 8,
  },
  {
    id: 3, name: 'Sapi Simmental', breed: 'Simmental', category: 'potong',
    price: 'Rp 32.000.000', priceUnit: '/ ekor', weight: '400–500 kg', age: '24–30 bln',
    img: 'https://images.unsplash.com/photo-1762021269181-85f73c18e7dd?w=600&h=420&fit=crop&auto=format',
    desc: 'Sapi potong Eropa berbobot badan besar. Daging merah merata dengan lemak minimal, sesuai untuk restoran kelas atas.',
    stock: 6,
  },
  {
    id: 4, name: 'Sapi Angus Hitam', breed: 'Black Angus', category: 'potong',
    price: 'Rp 45.000.000', priceUnit: '/ ekor', weight: '480–550 kg', age: '28–36 bln',
    badge: 'Premium',
    img: 'https://images.unsplash.com/photo-1761509597743-24702216960e?w=600&h=420&fit=crop&auto=format',
    desc: 'Raja daging marbling dunia. Marbling Score 5+ menghasilkan tekstur lembut dan rasa umami yang khas.',
    stock: 3,
  },
  {
    id: 5, name: 'Sapi Perah FH', breed: 'Friesian Holstein', category: 'perah',
    price: 'Rp 22.000.000', priceUnit: '/ ekor', weight: '500–600 kg', age: '24–36 bln',
    badge: 'Produksi Tinggi',
    img: 'https://images.unsplash.com/photo-1783464114479-56b0baed4535?w=600&h=420&fit=crop&auto=format',
    desc: 'Produksi susu 18–22 liter/hari dengan kadar lemak 3,8%. Melewati tes kesehatan ternak bersertifikat.',
    stock: 11,
  },
  {
    id: 6, name: 'Anak Sapi Limosin', breed: 'Limousin Pedet', category: 'bibit',
    price: 'Rp 7.500.000', priceUnit: '/ ekor', weight: '60–90 kg', age: '1–3 bln',
    img: 'https://images.unsplash.com/photo-1769466100846-86239ba740aa?w=600&h=420&fit=crop&auto=format',
    desc: 'Pedet jantan dan betina pilihan. Vaksinasi lengkap, bebas PMK, siap pengiriman ke seluruh Jawa.',
    stock: 20,
  },
  {
    id: 7, name: 'Daging Sapi Grade A', breed: 'Mixed Breed', category: 'turunan',
    price: 'Rp 145.000', priceUnit: '/ kg', weight: 'Min. 5 kg', age: '—',
    badge: 'Fresh Cut',
    img: 'https://images.unsplash.com/photo-1712348327436-8958a61449db?w=600&h=420&fit=crop&auto=format',
    desc: 'Daging segar langsung dari kandang. Dipotong higienis, dikemas vakum, tersedia has dalam, sandung lamur, dan iga.',
    stock: 999,
  },
  {
    id: 8, name: 'Sirloin Wagyu Lokal', breed: 'Wagyu Cross', category: 'turunan',
    price: 'Rp 380.000', priceUnit: '/ kg', weight: 'Min. 2 kg', age: '—',
    badge: 'Eksklusif',
    img: 'https://images.unsplash.com/photo-1777898967209-2d124602a601?w=600&h=420&fit=crop&auto=format',
    desc: 'Potongan sirloin wagyu silang lokal dengan marbling cantik. Direkomendasikan untuk steakhouse dan butcher premium.',
    stock: 50,
  },
]

const CATS: { key: Category; label: string }[] = [
  { key: 'semua', label: 'Semua' },
  { key: 'bibit', label: 'Bibit Sapi' },
  { key: 'potong', label: 'Sapi Potong' },
  { key: 'perah', label: 'Sapi Perah' },
  { key: 'turunan', label: 'Produk Turunan' },
]

const STATS = [
  { value: '1.200+', label: 'Ekor Terjual', sub: 'sejak 2015' },
  { value: '98%', label: 'Kepuasan Klien', sub: 'dari survei 2024' },
  { value: '47', label: 'Kabupaten Terlayani', sub: 'di Pulau Jawa' },
  { value: '12', label: 'Penghargaan Ternak', sub: 'tingkat nasional' },
]

const TESTIMONIALS = [
  {
    name: 'Pak Hendra Santoso', role: 'Peternak, Jombang',
    text: 'Sapi Limosin dari Kandang Nusantara benar-benar berbeda kualitasnya. Berat badan naik konsisten, kondisi ternak terjaga. Sudah beli 4 kali dan tidak pernah kecewa.',
    rating: 5,
  },
  {
    name: 'Ibu Dewi Rahayu', role: 'Pengusaha Restoran, Surabaya',
    text: 'Daging Grade A nya fresh dan konsisten. Kami order rutin 40 kg per minggu. Packaging rapi, pengiriman tepat waktu, dokumen lengkap.',
    rating: 5,
  },
  {
    name: 'Mas Rony Kurniawan', role: 'Butcher & Supplier, Malang',
    text: 'Sirloin wagyu lokalnya luar biasa. Marbling-nya bisa compete sama produk impor tapi harga jauh lebih terjangkau. Pelanggan selalu request yang dari sini.',
    rating: 5,
  },
]

function StarRating({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={i < n ? C.amber : C.meadow200}>
          <path d="M7 1l1.545 3.09L12 4.635l-2.5 2.455.59 3.41L7 8.9l-3.09 1.6.59-3.41L2 4.635l3.455-.545z" />
        </svg>
      ))}
    </div>
  )
}

function Badge({ text, green }: { text: string; green?: boolean }) {
  return (
    <span className="inline-block px-2 py-0.5 text-xs tracking-wide rounded-sm"
      style={{
        background: green ? C.meadow700 : C.amber,
        color: '#fff',
        fontWeight: 500,
        letterSpacing: '0.04em',
      }}>
      {text}
    </span>
  )
}

function ProductCard({ p, onSelect }: { p: Product; onSelect: (p: Product) => void }) {
  const [hovered, setHovered] = useState(false)
  return (
    <article
      className="flex flex-col cursor-pointer overflow-hidden transition-all duration-300"
      style={{
        background: C.white,
        border: `1px solid ${hovered ? C.meadow400 : C.border}`,
        borderRadius: '4px',
        boxShadow: hovered ? `0 12px 40px ${C.meadow200}88` : '0 2px 8px #00000008',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onSelect(p)}
    >
      <div className="relative overflow-hidden" style={{ height: 210, background: C.meadow100 }}>
        <img src={p.img} alt={p.name} className="w-full h-full object-cover transition-transform duration-500"
          style={{ transform: hovered ? 'scale(1.05)' : 'scale(1)' }} />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #00000022 0%, transparent 60%)' }} />
        {p.badge && <div className="absolute top-3 left-3"><Badge text={p.badge} green={p.category === 'bibit' || p.category === 'perah'} /></div>}
        <div className="absolute top-3 right-3 text-xs px-2 py-0.5 rounded-sm"
          style={{ background: '#ffffffCC', color: p.stock <= 5 ? '#B87820' : C.meadow700, border: `1px solid ${C.border}`, fontWeight: 500 }}>
          {p.stock > 50 ? '✓ Tersedia' : p.stock <= 5 ? `⚠ ${p.stock} tersisa` : `${p.stock} ekor`}
        </div>
      </div>

      <div className="flex flex-col gap-3 p-5 flex-1">
        <div>
          <p className="text-xs tracking-widest uppercase mb-1" style={{ color: C.textMuted }}>
            {p.breed}
          </p>
          <h3 className="font-bold text-xl leading-tight" style={{ color: C.text, fontFamily: 'Fraunces, serif' }}>
            {p.name}
          </h3>
        </div>
        <p className="text-sm leading-relaxed" style={{ color: C.soilLight, fontSize: '0.82rem' }}>
          {p.desc}
        </p>
        <div className="flex gap-4 text-xs" style={{ color: C.textMuted }}>
          <span>⚖ {p.weight}</span>
          <span>📅 {p.age}</span>
        </div>
        <div className="flex items-end justify-between mt-auto pt-3" style={{ borderTop: `1px solid ${C.borderLight}` }}>
          <div>
            <p className="font-bold text-lg leading-none" style={{ color: C.meadow700, fontFamily: 'Fraunces, serif' }}>
              {p.price}
            </p>
            <p className="text-xs mt-0.5" style={{ color: C.textMuted }}>{p.priceUnit}</p>
          </div>
          <button
            className="text-xs px-4 py-2 transition-all duration-200 cursor-pointer"
            style={{
              background: hovered ? C.meadow700 : 'transparent',
              color: hovered ? '#fff' : C.meadow700,
              border: `1px solid ${C.meadow700}`,
              borderRadius: '3px',
              fontWeight: 500,
              letterSpacing: '0.04em',
            }}>
            Pesan
          </button>
        </div>
      </div>
    </article>
  )
}

function Modal({ p, onClose }: { p: Product; onClose: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: '#1E4430CC', backdropFilter: 'blur(8px)' }}
      onClick={onClose}>
      <div className="relative w-full max-w-2xl overflow-hidden"
        style={{ background: C.white, border: `1px solid ${C.border}`, borderRadius: '6px', maxHeight: '90vh', overflowY: 'auto' }}
        onClick={e => e.stopPropagation()}>
        <div className="relative" style={{ height: 280 }}>
          <img src={p.img.replace('w=600', 'w=800')} alt={p.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #ffffff88 0%, transparent 60%)' }} />
          <button onClick={onClose}
            className="absolute top-4 right-4 flex items-center justify-center w-8 h-8 transition-colors cursor-pointer"
            style={{ background: C.white, border: `1px solid ${C.border}`, color: C.text, borderRadius: '50%' }}>
            ✕
          </button>
          {p.badge && <div className="absolute bottom-4 left-6"><Badge text={p.badge} green={p.category === 'bibit'} /></div>}
        </div>
        <div className="p-8">
          <p className="text-xs tracking-widest uppercase mb-2" style={{ color: C.textMuted }}>{p.breed}</p>
          <h2 className="text-3xl font-bold mb-3" style={{ color: C.text, fontFamily: 'Fraunces, serif' }}>{p.name}</h2>
          <p className="leading-relaxed mb-6" style={{ color: C.soilLight }}>{p.desc}</p>
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[['Berat Badan', p.weight], ['Usia', p.age], ['Kategori', p.category], ['Stok', p.stock > 50 ? 'Tersedia' : `${p.stock} ekor`]].map(([k, v]) => (
              <div key={k} className="p-4" style={{ background: C.bgAlt, border: `1px solid ${C.borderLight}`, borderRadius: '3px' }}>
                <p className="text-xs uppercase tracking-widest mb-1" style={{ color: C.textMuted }}>{k}</p>
                <p className="font-medium" style={{ color: C.text }}>{v}</p>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-3xl font-bold" style={{ color: C.meadow700, fontFamily: 'Fraunces, serif' }}>{p.price}</p>
              <p className="text-sm mt-0.5" style={{ color: C.textMuted }}>{p.priceUnit}</p>
            </div>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noreferrer"
              className="flex items-center gap-2 px-6 py-3 font-medium transition-all duration-200 hover:opacity-90"
              style={{ background: C.meadow700, color: '#fff', borderRadius: '3px', textDecoration: 'none' }}>
              <span>💬 Hubungi via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}

export const PeternakanPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('semua')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const catalogRef = useRef<HTMLElement>(null)

  const filtered = activeCategory === 'semua' ? PRODUCTS : PRODUCTS.filter(p => p.category === activeCategory)

  return (
    <div style={{ background: C.bg, color: C.text, fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── STICKY NAVBAR ── */}
      <header
        className="sticky top-0 z-50"
        style={{ background: C.white, borderBottom: `1px solid ${C.border}`, boxShadow: '0 1px 12px #00000010' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-6">
          {/* Logo */}
          <a href="#" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-base font-bold flex-shrink-0"
              style={{ background: C.meadow700, color: '#fff' }}
            >
              🐄
            </div>
            <div>
              <div className="font-bold text-base leading-tight" style={{ color: C.meadow900, fontFamily: 'Fraunces, serif' }}>
                Kandang Nusantara
              </div>
              <div className="text-[10px] tracking-wide" style={{ color: C.textMuted }}>Peternakan Sapi Premium</div>
            </div>
          </a>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { label: 'Beranda', href: '#' },
              { label: 'Tentang', href: '#about' },
              { label: 'Katalog', href: '#catalog' },
              { label: 'Statistik', href: '#stats' },
              { label: 'Testimoni', href: '#testimonials' },
            ].map(link => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-medium px-3 py-1.5 rounded-lg transition-all"
                style={{
                  color: C.textMid,
                  textDecoration: 'none',
                }}
                onMouseEnter={e => {
                  (e.target as HTMLElement).style.background = C.meadow100
                  ;(e.target as HTMLElement).style.color = C.meadow700
                }}
                onMouseLeave={e => {
                  (e.target as HTMLElement).style.background = 'transparent'
                  ;(e.target as HTMLElement).style.color = C.textMid
                }}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="hidden md:flex items-center gap-2 text-sm font-medium px-5 py-2 rounded-full transition-all hover:opacity-90"
            style={{ background: C.meadow700, color: '#fff', textDecoration: 'none' }}
          >
            💬 Hubungi Kami
          </a>

          {/* Mobile hamburger */}
          <button
            id="peternakan-mobile-toggle"
            className="md:hidden p-2 rounded-lg cursor-pointer"
            style={{ border: `1px solid ${C.border}` }}
            onClick={() => {
              const mob = document.getElementById('peternakan-mobile-menu')
              if (mob) mob.style.display = mob.style.display === 'flex' ? 'none' : 'flex'
            }}
          >
            <span style={{ color: C.meadow700, fontSize: '18px' }}>☰</span>
          </button>
        </div>

        {/* Mobile menu */}
        <div
          id="peternakan-mobile-menu"
          className="md:hidden flex-col gap-1 px-6 pb-4"
          style={{ display: 'none', borderTop: `1px solid ${C.border}` }}
        >
          {[
            { label: 'Beranda', href: '#' },
            { label: 'Tentang', href: '#about' },
            { label: 'Katalog', href: '#catalog' },
            { label: 'Statistik', href: '#stats' },
            { label: 'Testimoni', href: '#testimonials' },
          ].map(link => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-medium py-2"
              style={{ color: C.textMid, textDecoration: 'none' }}
              onClick={() => {
                const mob = document.getElementById('peternakan-mobile-menu')
                if (mob) mob.style.display = 'none'
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 text-sm font-medium px-5 py-2.5 rounded-full"
            style={{ background: C.meadow700, color: '#fff', textDecoration: 'none' }}
          >
            💬 Hubungi Kami
          </a>
        </div>
      </header>

      {/* ── HERO ── */}
      <section className="relative min-h-[85vh] flex flex-col justify-end overflow-hidden">
        {/* sky gradient background */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, #C8DEEE 0%, #E6F2F8 25%, #EFF7EA 55%, #D8EDCE 75%, #B8D9A8 100%)'
        }} />

        {/* photo overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1649107606694-68739ba11dba?w=1600&h=1000&fit=crop&auto=format"
            alt="Kawanan sapi merumput di padang hijau"
            className="w-full h-full object-cover"
            style={{ opacity: 0.55, mixBlendMode: 'multiply' }}
          />
        </div>

        {/* bottom ground fade */}
        <div className="absolute bottom-0 left-0 right-0 h-48"
          style={{ background: 'linear-gradient(to top, #F8FAF5 0%, transparent 100%)' }} />

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-20 pt-28 w-full">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full text-xs font-medium tracking-wide"
              style={{ background: '#ffffffBB', color: C.meadow800, border: `1px solid ${C.meadow200}` }}>
              <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: C.meadow600 }} />
              Peternakan Sapi Premium — Est. 2015
            </div>

            <h1 className="font-bold leading-[0.95] mb-6"
              style={{ fontSize: 'clamp(3.2rem, 7vw, 5.5rem)', color: C.meadow900, fontFamily: 'Fraunces, serif' }}>
              Dari Padang<br />
              <em style={{ color: C.meadow600, fontStyle: 'italic' }}>Hijau,</em><br />
              untuk Anda
            </h1>

            <p className="max-w-md mb-8 leading-relaxed text-base" style={{ color: C.meadow800, opacity: 0.9 }}>
              Katalog ternak pilihan — bibit unggul, sapi potong bersertifikat, dan produk segar langsung dari peternakan kami.
            </p>

            <div className="flex flex-wrap gap-3">
              <button onClick={() => catalogRef.current?.scrollIntoView({ behavior: 'smooth' })}
                className="font-medium px-7 py-3.5 transition-all duration-200 hover:opacity-90 cursor-pointer shadow-lg"
                style={{ background: C.meadow700, color: '#fff', borderRadius: '24px', letterSpacing: '0.02em' }}>
                Lihat Katalog
              </button>
              <a href="#about"
                className="font-medium px-7 py-3.5 transition-all duration-200"
                style={{ color: C.meadow800, border: `1.5px solid ${C.meadow700}55`, borderRadius: '24px', textDecoration: 'none', background: '#ffffffBB' }}>
                Tentang Kandang
              </a>
            </div>
          </div>

          {/* hero stat strip */}
          <div className="flex flex-wrap gap-6 mt-14 pt-8" style={{ borderTop: `1px solid ${C.meadow200}` }}>
            {[['1.200+', 'Ekor Terjual'], ['47', 'Kab. Terlayani'], ['9 Tahun', 'Pengalaman']].map(([v, l]) => (
              <div key={l} className="px-5 py-3 rounded-xl" style={{ background: '#ffffffBB', border: `1px solid ${C.meadow200}` }}>
                <p className="font-bold text-2xl leading-none" style={{ color: C.meadow700, fontFamily: 'Fraunces, serif' }}>{v}</p>
                <p className="text-xs uppercase tracking-widest mt-1" style={{ color: C.textMuted }}>{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24" style={{ background: C.white }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-16 grid-cols-1 md:grid-cols-2">
            <div className="flex flex-col justify-center">
              <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: C.meadow600 }}>Tentang Kami</p>
              <h2 className="font-bold leading-tight mb-6 text-3xl md:text-5xl"
                style={{ color: C.text, fontFamily: 'Fraunces, serif' }}>
                Peternakan berakar,<br />
                <em style={{ color: C.meadow600 }}>bukan sekadar kandang biasa</em>
              </h2>
              <p className="leading-relaxed mb-5 text-sm" style={{ color: C.soilLight }}>
                Berdiri sejak 2015 di kaki Gunung Lawu, Kandang Nusantara memulai dari 12 ekor sapi Brahman. Kini kami mengelola lebih dari 400 ekor ternak dari berbagai ras unggulan.
              </p>
              <p className="leading-relaxed mb-8 text-sm" style={{ color: C.soilLight }}>
                Setiap hewan mendapat pakan alami, air sumber pegunungan, dan pengawasan dokter hewan resmi. Kualitas adalah reputasi utama kami.
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Sertifikasi Kesehatan Ternak Nasional (SKKN)',
                  'Pakan non-GMO, bebas hormon sintetis',
                  'Pengiriman ke seluruh Pulau Jawa & Bali',
                ].map(item => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 flex-shrink-0 flex items-center justify-center rounded-full"
                      style={{ background: C.meadow100, border: `1px solid ${C.meadow200}` }}>
                      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                        <path d="M2 5l2.5 2.5L8 3" stroke={C.meadow700} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                    <p className="text-sm" style={{ color: C.textMid }}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative min-h-[350px]">
              <img src="https://images.unsplash.com/photo-1762021269181-85f73c18e7dd?w=600&h=360&fit=crop&auto=format"
                alt="Sapi di padang" className="w-full h-full object-cover rounded-2xl shadow-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* ── CATALOG ── */}
      <section id="catalog" ref={catalogRef} className="py-24" style={{ background: C.bgAlt }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: C.meadow600 }}>Katalog Produk</p>
              <h2 className="font-bold leading-tight text-3xl md:text-5xl"
                style={{ color: C.text, fontFamily: 'Fraunces, serif' }}>
                Pilih sesuai kebutuhan Anda
              </h2>
            </div>
            <p className="text-sm" style={{ color: C.textMuted }}>
              {filtered.length} produk tersedia
            </p>
          </div>

          {/* filter tabs */}
          <div className="flex flex-wrap gap-2 mb-10">
            {CATS.map(cat => {
              const active = cat.key === activeCategory
              return (
                <button key={cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className="text-sm px-5 py-2 transition-all duration-200 cursor-pointer"
                  style={{
                    background: active ? C.meadow700 : C.white,
                    color: active ? '#fff' : C.textMuted,
                    border: `1px solid ${active ? C.meadow700 : C.border}`,
                    borderRadius: '20px',
                    fontWeight: active ? 500 : 400,
                  }}>
                  {cat.label}
                </button>
              )
            })}
          </div>

          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map(p => <ProductCard key={p.id} p={p} onSelect={setSelectedProduct} />)}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section id="stats" className="py-24" style={{ background: C.meadow800 }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid gap-px mb-16 grid-cols-2 md:grid-cols-4 bg-emerald-900/40 border border-emerald-700/40 rounded-2xl overflow-hidden">
            {STATS.map((s, i) => (
              <div key={i} className="p-8 flex flex-col" style={{ background: C.meadow800 }}>
                <p className="font-bold text-4xl mb-2"
                  style={{ color: '#A8D4B8', fontFamily: 'Fraunces, serif' }}>{s.value}</p>
                <p className="font-medium mb-1 text-white text-sm">{s.label}</p>
                <p className="text-xs" style={{ color: C.meadow200 }}>{s.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-24" style={{ background: C.bgAlt }}>
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs tracking-[0.3em] uppercase mb-4" style={{ color: C.meadow600 }}>Kata Mereka</p>
          <h2 className="font-bold mb-14 text-3xl md:text-4xl" style={{ color: C.text, fontFamily: 'Fraunces, serif' }}>
            Dipercaya ribuan peternak & pelaku bisnis
          </h2>
          <div className="grid gap-5 grid-cols-1 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="p-8 flex flex-col gap-4 rounded-xl"
                style={{ background: C.white, border: `1px solid ${C.border}` }}>
                <StarRating n={t.rating} />
                <p className="leading-relaxed flex-1 italic text-sm" style={{ color: C.soilLight }}>
                  "{t.text}"
                </p>
                <div className="pt-4" style={{ borderTop: `1px solid ${C.borderLight}` }}>
                  <p className="font-medium text-sm" style={{ color: C.text }}>{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: C.textMuted }}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-16" style={{ background: C.meadow900, color: '#A8D4B8' }}>
        <div className="max-w-7xl mx-auto px-6 text-center text-xs opacity-75">
          <p>© 2026 Kandang Nusantara • PacetGo Digital Platform.</p>
        </div>
      </footer>

      {selectedProduct && <Modal p={selectedProduct} onClose={() => setSelectedProduct(null)} />}
    </div>
  )
}
