import React from 'react'
import { Link } from 'react-router-dom'
import { Sprout, Flame, Milk, ArrowRight, ShieldCheck, Zap, Globe, Layers } from 'lucide-react'

export const HomeHub: React.FC = () => {
  const websites = [
    {
      id: 'jamur',
      title: 'Budidaya Jamur Organik',
      subtitle: 'Nusantara Jamur',
      category: 'Pertanian & Budidaya',
      description: 'Website resmi budidaya jamur tiram, shiitake, dan merang 100% organik tanpa pestisida langsung dari kebun.',
      image: 'https://images.unsplash.com/photo-1611938700738-9228b326cf38?w=800&h=500&fit=crop&auto=format',
      badge: 'Organik & Segar',
      badgeColor: 'bg-emerald-500 text-white',
      path: '/jamur',
      icon: Sprout,
      colorGradient: 'from-emerald-900/80 via-emerald-800/40 to-slate-900',
      accentColor: 'text-emerald-400',
      btnColor: 'bg-emerald-600 hover:bg-emerald-500',
      tags: ['Jamur Tiram', 'Shiitake', 'Baglog', 'Starter Kit'],
    },
    {
      id: 'kripik',
      title: 'Kriuk! Snack Nusantara',
      subtitle: 'Kripik Renyah Autentik',
      category: 'Kuliner & Makanan Ringan',
      description: 'Brand makanan ringan lokal renyah tahan lama buatan Indonesia. Singkong, tempe, ubi ungu, hingga level pedas extreme!',
      image: 'https://images.unsplash.com/photo-1542913235-1f46ce06443d?w=800&h=500&fit=crop&auto=format',
      badge: '100% Lokal',
      badgeColor: 'bg-amber-500 text-slate-950 font-black',
      path: '/kripik',
      icon: Flame,
      colorGradient: 'from-amber-900/80 via-amber-800/40 to-slate-900',
      accentColor: 'text-amber-400',
      btnColor: 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold',
      tags: ['Singkong Balado', 'Tempe Manis', 'Ubi Ungu', 'Extreme Chili'],
    },
    {
      id: 'peternakan',
      title: 'Kandang Nusantara',
      subtitle: 'Katalog Ternak & Daging Premium',
      category: 'Peternakan & Daging Segar',
      description: 'Katalog ternak sapi unggulan (Limousin, Brahman, Angus, Wagyu) dan produk daging segar bersertifikat medis & halal.',
      image: 'https://images.unsplash.com/photo-1649107606694-68739ba11dba?w=800&h=500&fit=crop&auto=format',
      badge: 'Bersertifikat SKKN',
      badgeColor: 'bg-teal-500 text-white',
      path: '/peternakan',
      icon: Milk,
      colorGradient: 'from-teal-900/80 via-teal-800/40 to-slate-900',
      accentColor: 'text-teal-400',
      btnColor: 'bg-teal-600 hover:bg-teal-500',
      tags: ['Sapi Limosin', 'Brahman', 'Daging Fresh', 'Sirloin Wagyu'],
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 md:py-24 bg-gradient-to-b from-slate-900 via-slate-950 to-slate-950">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent opacity-70 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-emerald-500/30 text-emerald-400 text-xs font-semibold tracking-wide mb-8 shadow-inner">
            <Globe className="w-4 h-4 animate-spin-slow" />
            <span>PacetGo Digital Hub • Satu Domain, Tiga Layanan</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-tight text-white mb-6">
            Ekosistem Produk & Services <br className="hidden sm:block" />
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400 bg-clip-text text-transparent">
              PacetGo Digital
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-xl max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
            Selamat datang di Portal Utama. Pilih unit bisnis atau produk digital yang ingin Anda tuju di bawah ini. Semua halaman terintegrasi cepat dalam satu platform hosting terpadu.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-6 border-t border-slate-800/80">
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">3</div>
              <div className="text-xs text-slate-400 font-medium">Website Utama</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-black text-amber-400">100%</div>
              <div className="text-xs text-slate-400 font-medium">Fast Loading SPA</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-black text-teal-400">1</div>
              <div className="text-xs text-slate-400 font-medium">Single Hosting & Domain</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800/60">
              <div className="text-2xl sm:text-3xl font-black text-sky-400">24/7</div>
              <div className="text-xs text-slate-400 font-medium">Akses Online</div>
            </div>
          </div>
        </div>
      </section>

      {/* Website Showcase Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              Pilih Platform Website
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              Klik salah satu halaman di bawah untuk langsung menuju aplikasi yang dituju.
            </p>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-emerald-400 bg-emerald-950/40 px-3 py-1.5 rounded-lg border border-emerald-800/50">
            <Layers className="w-4 h-4" />
            <span>Integrated React SPA</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {websites.map((web) => {
            const Icon = web.icon
            return (
              <div
                key={web.id}
                className="group relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 hover:border-slate-700 transition-all duration-500 flex flex-col shadow-2xl hover:-translate-y-1.5"
              >
                {/* Image Cover */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={web.image}
                    alt={web.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${web.colorGradient}`} />

                  {/* Top Badge */}
                  <span className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-lg ${web.badgeColor}`}>
                    {web.badge}
                  </span>

                  {/* Subtitle / Category */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-xs font-semibold text-slate-300 uppercase tracking-widest block mb-1">
                      {web.category}
                    </span>
                    <h3 className="text-xl font-black text-white leading-tight flex items-center gap-2">
                      <Icon className={`w-5 h-5 ${web.accentColor}`} />
                      <span>{web.title}</span>
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <p className="text-slate-300 text-sm leading-relaxed mb-4">
                      {web.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {web.tags.map((tag) => (
                        <span key={tag} className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800 text-slate-400 font-medium">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Button Link */}
                  <Link
                    to={web.path}
                    className={`w-full py-3.5 px-6 rounded-2xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-lg ${web.btnColor}`}
                  >
                    <span>Buka {web.subtitle}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* Deployment Benefits Section */}
      <section className="bg-slate-900/60 border-y border-slate-800/80 py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Kenapa Arsitektur Ini Terbaik?
            </h2>
            <p className="text-slate-400 text-sm mt-2">
              Satu domain dan hosting untuk mengelola seluruh ekosistem bisnis digital Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-emerald-950/60 text-emerald-400 border border-emerald-800/50 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base mb-1">Hemat Biaya Hosting</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Tidak perlu beli hosting & domain terpisah untuk tiap projek. Semua cukup dalam 1 akun cPanel atau Vercel.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-amber-950/60 text-amber-400 border border-amber-800/50 shrink-0">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base mb-1">Kecepatan Maksimal (SPA)</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Perpindahan antar website (`/jamur`, `/kripik`, `/peternakan`) instan tanpa jeda putih/reload server.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-4">
              <div className="p-3 rounded-xl bg-teal-950/60 text-teal-400 border border-teal-800/50 shrink-0">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-white text-base mb-1">SEO & Branding Kuat</h4>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Meningkatkan otoritas domain utama `pacetgodigital.com` karena memiliki lalu lintas terpusat.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-500 py-8 px-4 text-center text-xs border-t border-slate-900">
        <p>© 2026 PacetGo Digital. Semua hak cipta dilindungi.</p>
        <p className="mt-1 text-slate-600">Dikelola dalam 1 Domain & 1 Hosting Terpadu.</p>
      </footer>
    </div>
  )
}
