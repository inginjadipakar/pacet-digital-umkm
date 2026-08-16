import React, { useState } from 'react'

const NAV_ITEMS = [
  { icon: '🏠', label: 'Beranda', sub: 'Home' },
  { icon: '📋', label: 'Panduan', sub: 'Cultivation Guide' },
  { icon: '🛒', label: 'Toko', sub: 'Shop' },
  { icon: '🍄', label: 'Varietas', sub: 'Mushroom Types' },
  { icon: '🌿', label: 'Panen Segar', sub: 'Fresh Harvest' },
  { icon: '📞', label: 'Kontak', sub: 'Contact' },
]

const FEATURES = [
  {
    num: '1',
    title: 'Tanpa Pestisida',
    desc: 'Dibudidayakan 100% organik tanpa bahan kimia berbahaya',
    img: 'https://images.unsplash.com/photo-1542913235-1f46ce06443d?w=300&h=300&fit=crop&auto=format',
  },
  {
    num: '2',
    title: 'Panen Tiap Hari',
    desc: 'Stok segar tersedia setiap hari langsung dari kebun',
    img: 'https://images.unsplash.com/photo-1611281404780-95799250d540?w=300&h=300&fit=crop&auto=format',
  },
  {
    num: '3',
    title: 'Media Tanam Alami',
    desc: 'Menggunakan serbuk kayu pilihan tanpa campuran kimia',
    img: 'https://images.unsplash.com/photo-1615382596404-fbce9f0fdd6a?w=300&h=300&fit=crop&auto=format',
  },
  {
    num: '4',
    title: 'Ramah Lingkungan',
    desc: 'Limbah baglog diolah menjadi kompos berkualitas tinggi',
    img: 'https://images.unsplash.com/photo-1726177972548-eaa673458ec2?w=300&h=300&fit=crop&auto=format',
  },
  {
    num: '5',
    title: 'Kualitas Premium',
    desc: 'Dipanen pada waktu optimal untuk tekstur dan rasa terbaik',
    img: 'https://images.unsplash.com/photo-1719936597105-07b2d0219632?w=300&h=300&fit=crop&auto=format',
  },
]

const VARIETIES = [
  {
    name: 'Jamur Tiram Putih',
    latin: 'Pleurotus ostreatus',
    price: 'Rp 15.000 / kg',
    desc: 'Tekstur lembut, rasa gurih, cocok untuk berbagai masakan Indonesia.',
    badge: 'Terlaris',
    color: '#eaf4e2',
    img: 'https://images.unsplash.com/photo-1611938700738-9228b326cf38?w=400&h=300&fit=crop&auto=format',
  },
  {
    name: 'Jamur Shiitake',
    latin: 'Lentinula edodes',
    price: 'Rp 45.000 / kg',
    desc: 'Aroma khas yang kuat, kaya umami, sangat populer di masakan Asia.',
    badge: 'Premium',
    color: '#fdf6d8',
    img: 'https://images.unsplash.com/photo-1542913235-1f46ce06443d?w=400&h=300&fit=crop&auto=format',
  },
  {
    name: 'Jamur Merang',
    latin: 'Volvariella volvacea',
    price: 'Rp 25.000 / kg',
    desc: 'Tumbuh pada jerami padi, rasa manis alami yang disukai keluarga.',
    badge: 'Favorit',
    color: '#f5ede6',
    img: 'https://images.unsplash.com/photo-1615382596404-fbce9f0fdd6a?w=400&h=300&fit=crop&auto=format',
  },
]

const STEPS = [
  {
    num: '01',
    title: 'Persiapan Media',
    desc: 'Serbuk kayu dicampur dedak dan kapur, dikukus selama 8 jam untuk sterilisasi.',
  },
  {
    num: '02',
    title: 'Inokulasi Bibit',
    desc: 'Bibit F2 murni diinokulasikan ke baglog dalam kondisi steril di ruang khusus.',
  },
  {
    num: '03',
    title: 'Masa Inkubasi',
    desc: 'Baglog disimpan 30–40 hari di ruang gelap 25–28°C hingga miselium penuh.',
  },
  {
    num: '04',
    title: 'Fruiting & Perawatan',
    desc: 'Baglog dibuka, dijaga kelembaban 80–90% dengan penyiraman dua kali sehari.',
  },
  {
    num: '05',
    title: 'Panen Segar',
    desc: 'Dipanen saat tudung belum mekar penuh untuk kualitas dan umur simpan optimal.',
  },
]

const TESTIMONIALS = [
  {
    name: 'Bu Sari Wulandari',
    location: 'Depok, Jawa Barat',
    text: 'Jamur tiramnya segar banget, beda jauh sama yang di pasar. Sekarang jadi langganan tetap setiap minggu!',
    avatar: 'SW',
  },
  {
    name: 'Pak Andi Firmansyah',
    location: 'Bogor, Jawa Barat',
    text: 'Mulai budidaya sendiri setelah ikut pelatihan di sini. Omzet bulan pertama sudah balik modal baglog.',
    avatar: 'AF',
  },
  {
    name: 'Chef Ratna Dewi',
    location: 'Jakarta Selatan',
    text: 'Shiitake-nya konsisten, cocok untuk restoran saya. Pengiriman tepat waktu dan selalu fresh.',
    avatar: 'RD',
  },
]

function WaveDown({ fill = '#f5f0e6' }: { fill?: string }) {
  return (
    <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="w-full block -mb-1">
      <path
        d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
        fill={fill}
      />
    </svg>
  )
}

function WaveUp({ fill = '#f5f0e6' }: { fill?: string }) {
  return (
    <svg viewBox="0 0 1440 80" xmlns="http://www.w3.org/2000/svg" className="w-full block -mt-1">
      <path
        d="M0,40 C240,0 480,80 720,40 C960,0 1200,80 1440,40 L1440,0 L0,0 Z"
        fill={fill}
      />
    </svg>
  )
}

export const JamurPage: React.FC = () => {
  const [activeNav, setActiveNav] = useState('Beranda')
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f5f0e6', fontFamily: 'Nunito, system-ui, sans-serif' }}>

      {/* ── STICKY NAVBAR ────────────────────────────────────── */}
      <header
        className="sticky top-0 z-50 shadow-sm"
        style={{ backgroundColor: '#f5f0e6', borderBottom: '1px solid #c8e0b8' }}
      >
        <div className="max-w-4xl mx-auto px-4 py-3">
          {/* Logo row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold shadow"
                style={{ backgroundColor: '#2a5c2e', color: '#fff', fontFamily: 'Fraunces, serif' }}
              >
                🍄
              </div>
              <div>
                <div className="font-bold text-base leading-tight" style={{ color: '#2a5c2e', fontFamily: 'Fraunces, serif' }}>
                  Nusantara Jamur
                </div>
                <div className="text-[10px]" style={{ color: '#7a4f2d' }}>Kebun Organik Alami</div>
              </div>
            </div>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg"
              style={{ backgroundColor: '#c8e0b8' }}
            >
              <span className="text-lg">{mobileMenuOpen ? '✕' : '☰'}</span>
            </button>
            {/* Desktop nav links */}
            <nav className="hidden md:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.label === 'Beranda' ? '#' : `#${item.label.toLowerCase()}`}
                  onClick={() => setActiveNav(item.label)}
                  className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all"
                  style={{
                    backgroundColor: activeNav === item.label ? '#2a5c2e' : 'transparent',
                    color: activeNav === item.label ? '#fff' : '#2a5c2e',
                    textDecoration: 'none',
                  }}
                >
                  <span className="text-lg">{item.icon}</span>
                  <span className="font-bold text-[11px]">{item.label}</span>
                </a>
              ))}
            </nav>
          </div>

          {/* Mobile nav links */}
          {mobileMenuOpen && (
            <nav className="mt-3 pt-3 flex flex-wrap gap-2 justify-center" style={{ borderTop: '1px solid #c8e0b8' }}>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.label === 'Beranda' ? '#' : `#${item.label.toLowerCase()}`}
                  onClick={() => { setActiveNav(item.label); setMobileMenuOpen(false) }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl transition-all"
                  style={{
                    backgroundColor: activeNav === item.label ? '#2a5c2e' : '#c8e0b820',
                    color: activeNav === item.label ? '#fff' : '#2a5c2e',
                    textDecoration: 'none',
                    fontSize: '13px',
                    fontWeight: 700,
                  }}
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* ── HERO ────────────────────────────────────────────── */}
      <section className="relative h-[85vh] min-h-[520px] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1611938700738-9228b326cf38?w=1600&h=900&fit=crop&auto=format"
          alt="Kebun budidaya jamur organik"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

        {/* floating contact badge */}
        <a
          href="#kontak"
          className="absolute top-6 right-6 z-20 flex flex-col items-center justify-center w-16 h-16 rounded-full text-center text-xs font-bold leading-tight shadow-lg transition-transform hover:scale-105"
          style={{ backgroundColor: '#2a5c2e', color: '#fff', fontSize: '10px' }}
        >
          <span>📞</span>
          <span>Hubungi</span>
          <span>Kami</span>
        </a>

        {/* hero text */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full px-6 text-center text-white">
          <p className="text-sm tracking-[0.25em] uppercase mb-3 opacity-80" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Budidaya Organik Alami
          </p>
          <h1
            className="text-4xl md:text-6xl font-bold leading-tight mb-6 max-w-3xl"
            style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic' }}
          >
            Jamur Segar Tanpa<br />Pestisida dari Kebun Kami
          </h1>
          <p className="text-base md:text-lg opacity-90 max-w-xl mb-8" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Dibudidayakan dengan cinta dan metode organik alami — untuk keluarga Indonesia yang sehat.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="#varietas"
              className="px-7 py-3 rounded-full font-bold text-white shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              style={{ backgroundColor: '#2a5c2e', fontFamily: 'Nunito, sans-serif' }}
            >
              Lihat Varietas
            </a>
            <a
              href="#proses"
              className="px-7 py-3 rounded-full font-bold transition-all hover:scale-105"
              style={{ backgroundColor: 'rgba(255,255,255,0.2)', border: '2px solid white', color: 'white', backdropFilter: 'blur(4px)' }}
            >
              Cara Budidaya
            </a>
          </div>
        </div>

        {/* wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <WaveDown fill="#f5f0e6" />
        </div>
      </section>



      {/* ── FEATURES / KEUNGGULAN ───────────────────────────── */}
      <section className="py-16 px-6" style={{ backgroundColor: '#f5f0e6' }}>
        <div className="max-w-5xl mx-auto text-center mb-12">
          <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#7a4f2d' }}>
            \ Kenapa Pilih Kami? /
          </p>
          <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Fraunces, Georgia, serif', color: '#2a5c2e' }}>
            Keunggulan Nusantara Jamur
          </h2>
        </div>

        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
          {FEATURES.map((f) => (
            <div key={f.num} className="flex flex-col items-center gap-3 group cursor-pointer">
              <div className="relative">
                <div
                  className="w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 shadow-md transition-transform group-hover:scale-105"
                  style={{ borderColor: '#2a5c2e', backgroundColor: '#c8e0b8' }}
                >
                  <img
                    src={f.img}
                    alt={f.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div
                  className="absolute -top-2 -left-2 w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shadow"
                  style={{ backgroundColor: '#e2c135', color: '#2a5c2e' }}
                >
                  {f.num}
                </div>
              </div>
              <div className="text-center">
                <p className="font-bold text-sm" style={{ color: '#2a5c2e', fontFamily: 'Fraunces, serif' }}>{f.title}</p>
                <p className="text-xs leading-relaxed mt-1" style={{ color: '#555' }}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA BANNER ──────────────────────────────────────── */}
      <div style={{ backgroundColor: '#f5f0e6' }}>
        <WaveUp fill="#2a5c2e" />
      </div>
      <section className="relative overflow-hidden py-16 px-6" style={{ backgroundColor: '#2a5c2e' }}>
        {/* decorative dots */}
        <div className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-white text-center md:text-left">
            <p className="text-sm tracking-widest uppercase opacity-70 mb-2">Mulai Sekarang</p>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-4" style={{ fontFamily: 'Fraunces, Georgia, serif', fontStyle: 'italic' }}>
              Mulai Budidaya<br />Jamur Sendiri
            </h2>
            <p className="opacity-80 max-w-md mb-6" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Dapatkan starter kit lengkap: 10 baglog siap panen + panduan budidaya + konsultasi gratis 30 hari.
            </p>
            <a
              href="#kontak"
              className="inline-block px-8 py-3 rounded-full font-bold text-sm transition-all hover:scale-105 shadow-lg"
              style={{ backgroundColor: '#e2c135', color: '#2a5c2e', fontFamily: 'Nunito, sans-serif' }}
            >
              Pesan Starter Kit — Rp 180.000
            </a>
          </div>

          {/* speech bubble + photo */}
          <div className="relative flex-shrink-0">
            <div
              className="w-40 h-40 md:w-52 md:h-52 rounded-full overflow-hidden border-4 shadow-xl"
              style={{ borderColor: '#e2c135', backgroundColor: '#4a8a3c' }}
            >
              <img
                src="https://images.unsplash.com/photo-1719936597105-07b2d0219632?w=400&h=400&fit=crop&auto=format"
                alt="Jamur segar hasil panen"
                className="w-full h-full object-cover"
              />
            </div>
            {/* speech bubble */}
            <div
              className="absolute -top-4 -right-4 md:-right-8 rounded-2xl px-4 py-3 shadow-lg text-center"
              style={{ backgroundColor: '#e2c135', minWidth: '110px' }}
            >
              <p className="text-xs font-bold" style={{ color: '#2a5c2e' }}>Bebas Ongkir!</p>
              <p className="text-lg font-bold" style={{ color: '#2a5c2e', fontFamily: 'Fraunces, serif' }}>Bogor & Depok</p>
              <div className="absolute bottom-[-8px] left-6 w-4 h-4 rotate-45" style={{ backgroundColor: '#e2c135' }} />
            </div>
          </div>
        </div>
      </section>
      <div style={{ backgroundColor: '#f5f0e6' }}>
        <WaveDown fill="#2a5c2e" />
      </div>

      {/* ── VARIETAS ────────────────────────────────────────── */}
      <section id="varietas" className="py-16 px-6" style={{ backgroundColor: '#f5f0e6' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#7a4f2d' }}>Varietas Unggulan</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Fraunces, Georgia, serif', color: '#2a5c2e' }}>
              Pilihan Jamur Kami
            </h2>
            <p className="mt-2 text-sm opacity-70 max-w-md mx-auto">Tiga varietas terpopuler, dipanen segar dan siap diantar ke rumah Anda</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {VARIETIES.map((v) => (
              <div
                key={v.name}
                className="rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group"
                style={{ backgroundColor: v.color, border: '1.5px solid #c8e0b8' }}
              >
                <div className="relative h-44 overflow-hidden bg-green-100">
                  <img
                    src={v.img}
                    alt={v.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div
                    className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold shadow"
                    style={{ backgroundColor: '#2a5c2e', color: '#fff' }}
                  >
                    {v.badge}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-xs italic mb-0.5" style={{ color: '#7a4f2d' }}>{v.latin}</p>
                  <h3 className="text-lg font-bold mb-2" style={{ fontFamily: 'Fraunces, serif', color: '#2a5c2e' }}>{v.name}</h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: '#555' }}>{v.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-base" style={{ color: '#2a5c2e', fontFamily: 'Fraunces, serif' }}>{v.price}</span>
                    <button
                      className="px-4 py-1.5 rounded-full text-xs font-bold transition-all hover:scale-105 cursor-pointer"
                      style={{ backgroundColor: '#2a5c2e', color: '#fff' }}
                    >
                      Beli Sekarang
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROSES BUDIDAYA ─────────────────────────────────── */}
      <section id="proses" style={{ backgroundColor: '#eaf4e2' }} className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#7a4f2d' }}>Cara Kerja</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Fraunces, Georgia, serif', color: '#2a5c2e' }}>
              Proses Budidaya Jamur
            </h2>
            <p className="mt-2 text-sm opacity-70 max-w-md mx-auto">Lima tahap teliti dari persiapan media hingga panen segar di tangan Anda</p>
          </div>

          <div className="flex flex-col gap-0">
            {STEPS.map((s, i) => (
              <div key={s.num} className="flex gap-4 md:gap-8 items-start">
                {/* connector line */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm shadow-md flex-shrink-0"
                    style={{ backgroundColor: '#2a5c2e', color: '#e2c135', fontFamily: 'Fraunces, serif', fontSize: '15px' }}
                  >
                    {s.num}
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="w-0.5 h-12 mt-1" style={{ backgroundColor: '#c8e0b8' }} />
                  )}
                </div>
                <div className="pb-10">
                  <h3 className="font-bold text-base mb-1" style={{ color: '#2a5c2e', fontFamily: 'Fraunces, serif' }}>{s.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#555' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* inline photo strip */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              'https://images.unsplash.com/photo-1542913235-1f46ce06443d?w=400&h=240&fit=crop&auto=format',
              'https://images.unsplash.com/photo-1611938700738-9228b326cf38?w=400&h=240&fit=crop&auto=format',
              'https://images.unsplash.com/photo-1726177972548-eaa673458ec2?w=400&h=240&fit=crop&auto=format',
            ].map((src, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-sm aspect-[4/3] bg-green-100">
                <img src={src} alt="Proses budidaya jamur" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ────────────────────────────────────── */}
      <section className="py-16 px-6" style={{ backgroundColor: '#f5f0e6' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#7a4f2d' }}>Kata Mereka</p>
            <h2 className="text-3xl md:text-4xl font-bold" style={{ fontFamily: 'Fraunces, Georgia, serif', color: '#2a5c2e' }}>
              Dipercaya Pelanggan Setia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow"
                style={{ backgroundColor: '#fff', border: '1.5px solid #c8e0b8' }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0"
                    style={{ backgroundColor: '#2a5c2e', color: '#e2c135' }}
                  >
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: '#2a5c2e' }}>{t.name}</p>
                    <p className="text-xs" style={{ color: '#7a4f2d' }}>{t.location}</p>
                  </div>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#444' }}>"{t.text}"</p>
                <div className="mt-3 flex gap-0.5">
                  {[1,2,3,4,5].map(n => (
                    <span key={n} className="text-base" style={{ color: '#e2c135' }}>★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ─────────────────────────────────────────────── */}
      <section style={{ backgroundColor: '#eaf4e2' }} className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: '#7a4f2d' }}>Tanya Jawab</p>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'Fraunces, Georgia, serif', color: '#2a5c2e' }}>
              Pertanyaan Umum
            </h2>
          </div>
          {[
            { q: 'Apakah jamur bisa ditanam di rumah tanpa lahan?', a: 'Ya! Jamur tiram sangat cocok untuk budidaya skala rumah. Cukup dengan rak sederhana di ruangan lembab seperti gudang atau kamar mandi yang tidak terpakai.' },
            { q: 'Berapa lama dari baglog siap hingga panen pertama?', a: 'Sekitar 7–14 hari setelah baglog dibuka. Satu baglog bisa dipanen 4–6 kali dalam 2–3 bulan.' },
            { q: 'Apakah tersedia kelas atau pelatihan budidaya?', a: 'Kami menyelenggarakan kelas offline setiap bulan di kebun kami, Bogor. Tersedia juga panduan video online gratis untuk pembeli starter kit.' },
            { q: 'Bagaimana sistem pengiriman baglog ke luar kota?', a: 'Pengiriman baglog aktif dilayani ke seluruh Jawa dengan packing khusus. Untuk luar Jawa tersedia bibit F2 dalam kemasan kering yang tahan perjalanan jauh.' },
          ].map((faq, i) => (
            <div
              key={i}
              className="mb-3 rounded-2xl overflow-hidden shadow-sm"
              style={{ backgroundColor: '#fff', border: '1.5px solid #c8e0b8' }}
            >
              <button
                className="w-full flex items-center justify-between px-6 py-4 text-left font-bold text-sm transition-colors cursor-pointer"
                style={{ color: '#2a5c2e' }}
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
              >
                <span>{faq.q}</span>
                <span className="text-xl ml-4 flex-shrink-0 transition-transform" style={{ transform: openFaq === i ? 'rotate(45deg)' : 'none', color: '#e2c135' }}>+</span>
              </button>
              {openFaq === i && (
                <div className="px-6 pb-4 text-sm leading-relaxed" style={{ color: '#555' }}>
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer id="kontak" style={{ backgroundColor: '#2a5c2e', color: '#eaf4e2' }} className="pt-16 pb-8 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            {/* brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{ backgroundColor: '#e2c135' }}>🍄</div>
                <span className="font-bold text-lg" style={{ fontFamily: 'Fraunces, serif' }}>Nusantara Jamur</span>
              </div>
              <p className="text-xs opacity-70 leading-relaxed mb-4">Kebun jamur organik alami, Bogor, Jawa Barat</p>
              <div className="flex flex-col gap-1 text-xs opacity-80">
                <p>📞 0812-3456-7890</p>
                <p>✉️ hello@nusantarajamur.id</p>
              </div>
            </div>

            {/* Produk */}
            <div>
              <h4 className="font-bold text-sm mb-4 opacity-60 uppercase tracking-widest">Produk</h4>
              <ul className="flex flex-col gap-2 text-sm opacity-80">
                {['Jamur Tiram Putih', 'Jamur Shiitake', 'Jamur Merang', 'Baglog Siap Panen', 'Bibit F2 Murni'].map(item => (
                  <li key={item}><a href="#" className="hover:opacity-100 transition-opacity">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Budidaya */}
            <div>
              <h4 className="font-bold text-sm mb-4 opacity-60 uppercase tracking-widest">Budidaya</h4>
              <ul className="flex flex-col gap-2 text-sm opacity-80">
                {['Panduan Pemula', 'Persiapan Baglog', 'Ruang Fruiting', 'Jadwal Panen', 'Pelatihan Offline'].map(item => (
                  <li key={item}><a href="#" className="hover:opacity-100 transition-opacity">{item}</a></li>
                ))}
              </ul>
            </div>

            {/* Info */}
            <div>
              <h4 className="font-bold text-sm mb-4 opacity-60 uppercase tracking-widest">Info</h4>
              <ul className="flex flex-col gap-2 text-sm opacity-80">
                {['Tentang Kami', 'Blog & Tips', 'Kemitraan', 'Testimoni', 'Cara Pemesanan'].map(item => (
                  <li key={item}><a href="#" className="hover:opacity-100 transition-opacity">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="h-px opacity-20" style={{ backgroundColor: '#c8e0b8' }} />
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs opacity-50">
            <p>© 2026 Nusantara Jamur • PacetGo Digital Platform.</p>
            <p>Dibudidayakan dengan 🍄 di Bogor, Indonesia</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
