import { logoIcon, logoFull } from './logo';

const wa =
  'https://wa.me/6282247909996?text=Halo%20DK%20Studio%2C%20saya%20ingin%20konsultasi%20website%20untuk%20usaha%20saya';

const layanan = [
  {
    ikon: '🌐',
    judul: 'Website UMKM',
    isi: 'Profil usaha profesional yang mudah ditemukan calon pembeli di internet. Buka 24 jam, bahkan saat toko tutup.',
    poin: ['Tampil di pencarian Google', 'Profil & lokasi usaha', 'Tombol WhatsApp'],
  },
  {
    ikon: '🛍️',
    judul: 'Landing Page Katalog',
    isi: 'Semua produk dan harga rapi dalam satu link. Pembeli tinggal pilih, lalu pesan lewat WhatsApp.',
    poin: ['Katalog per kategori', 'Harga selalu terlihat', 'Order tanpa ribet'],
  },
  {
    ikon: '📊',
    judul: 'Dashboard Penjualan & Stok',
    isi: 'Catat penjualan dan stok sekali, laba terhitung otomatis. Tahu produk terlaris tanpa hitung manual.',
    poin: ['Omzet & laba otomatis', 'Peringatan stok menipis', 'Ringkasan usaha rapi'],
  },
];

const langkah = [
  ['💬', 'Konsultasi gratis', 'Ceritakan usaha dan kebutuhan Anda lewat WhatsApp.'],
  ['🎨', 'Contoh konsep', 'Kami buatkan contoh tampilan khusus untuk usaha Anda.'],
  ['🛠️', 'Pembuatan & revisi', 'Website dibuat sesuai konsep yang Anda setujui.'],
  ['🚀', 'Siap jualan', 'Link katalog siap dibagikan ke Instagram, Facebook, dan WhatsApp.'],
];

const kategori = ['Butik & Fashion', 'Toko Online', 'Baby Shop', 'Kuliner & Kafe', 'Jasa Lokal', 'Kerajinan', 'Kecantikan', 'Oleh-oleh Khas NTT'];

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="logo" href="#">
            <img className="logo-img" src={logoIcon} alt="Logo DK Studio" /> DK STUDIO
          </a>
          <nav>
            <a href="#layanan">Layanan</a>
            <a href="#cara">Cara Kerja</a>
            <a href="#kontak">Kontak</a>
          </nav>
          <a className="btn small" href={wa}>Konsultasi Gratis</a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="wrap hero-grid">
            <div>
              <img className="hero-logo" src={logoFull} alt="dkstudio — Digitalisasi UMKM" />
              <div className="badge">📍 Kupang · Nusa Tenggara Timur</div>
              <h1>
                Bantu UMKM tampil online, <em>rapi dalam satu link</em>
              </h1>
              <p className="lead">
                Pembeli sekarang mencari dulu di internet. DK Studio membuat
                website dan katalog online supaya usaha Anda mudah ditemukan,
                terlihat profesional, dan pembeli bisa langsung pesan lewat
                WhatsApp.
              </p>
              <div className="actions">
                <a className="btn" href={wa}>💬 Chat WhatsApp Sekarang</a>
                <a className="btn ghost" href="#layanan">Lihat Layanan ↓</a>
              </div>
              <div className="stats">
                <div><strong>24 jam</strong><span>toko online selalu buka</span></div>
                <div><strong>1 link</strong><span>semua produk & harga</span></div>
                <div><strong>Gratis</strong><span>konsultasi pertama</span></div>
              </div>
            </div>

            <div className="phone-wrap">
              <div className="phone">
                <div className="phone-head">
                  <span>TOKO ANDA</span>
                  <strong>Katalog Online</strong>
                  <small>Belanja gampang, order via WhatsApp</small>
                </div>
                <div className="chips">
                  <span className="on">Semua</span><span>Fashion</span><span>Promo</span>
                </div>
                <div className="products">
                  <div className="product"><div className="thumb t1">👗</div><b>Dress Pilihan</b><span>Rp149.000</span></div>
                  <div className="product"><div className="thumb t2">👜</div><b>Tas & Aksesoris</b><span>Rp99.000</span></div>
                  <div className="product"><div className="thumb t3">👠</div><b>Sepatu Terbaru</b><span>Rp179.000</span></div>
                  <div className="product"><div className="thumb t4">💄</div><b>Beauty Care</b><span>Rp49.000</span></div>
                </div>
                <a className="order" href={wa}>Order via WhatsApp</a>
              </div>
              <div className="float f1">✅ Pesanan masuk!</div>
              <div className="float f2">📈 Penjualan tercatat</div>
            </div>
          </div>
        </section>

        <div className="marquee">
          <div className="marquee-track">
            {[...kategori, ...kategori].map((k, i) => (
              <span key={i}>✦ {k}</span>
            ))}
          </div>
        </div>

        <section id="layanan" className="section">
          <div className="wrap">
            <div className="badge center">Layanan Kami</div>
            <h2>Solusi digital yang siap dipakai jualan</h2>
            <p className="sub">Sederhana, elegan, dan didampingi sampai jadi.</p>
            <div className="grid">
              {layanan.map((item) => (
                <article className="card" key={item.judul}>
                  <div className="icon">{item.ikon}</div>
                  <h3>{item.judul}</h3>
                  <p>{item.isi}</p>
                  <ul>
                    {item.poin.map((p) => <li key={p}>✓ {p}</li>)}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section soft">
          <div className="wrap split">
            <div>
              <div className="badge">Kenapa Perlu Website?</div>
              <h2 className="left">Kalau tidak ditemukan, pembeli pindah ke pesaing</h2>
              <p className="lead small">
                Postingan Instagram tenggelam, harga harus ditanya satu-satu,
                dan order bolak-balik DM. Katalog online menyelesaikan
                semuanya dalam satu link yang bisa dibagikan ke mana saja.
              </p>
              <a className="btn" href={wa}>Minta Contoh Konsep Gratis</a>
            </div>
            <div className="compare">
              <div className="compare-card bad">
                <h3>😟 Tanpa katalog</h3>
                <p>“Harga berapa, Kak?”</p>
                <p>“Stoknya masih ada?”</p>
                <p>“Scroll dulu ya, Kak…”</p>
              </div>
              <div className="compare-card good">
                <h3>😍 Dengan katalog DK Studio</h3>
                <p>✓ Produk & harga terlihat jelas</p>
                <p>✓ Pembeli langsung klik WhatsApp</p>
                <p>✓ Usaha terlihat profesional</p>
              </div>
            </div>
          </div>
        </section>

        <section id="cara" className="section">
          <div className="wrap">
            <div className="badge center">Cara Kerja</div>
            <h2>Dari konsultasi sampai siap jualan</h2>
            <p className="sub">Empat langkah sederhana, tanpa ribet.</p>
            <div className="grid steps-grid">
              {langkah.map(([ikon, judul, isi], i) => (
                <article className="step-card" key={judul}>
                  <div className="step-num">{i + 1}</div>
                  <div className="icon">{ikon}</div>
                  <h3>{judul}</h3>
                  <p>{isi}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="wrap">
          <div className="cta" id="kontak">
            <div className="cta-emoji">🚀</div>
            <h2>Siap membuat usaha Anda naik kelas?</h2>
            <p>Konsultasi gratis dan contoh konsep khusus untuk usaha Anda, tanpa kewajiban membeli.</p>
            <a className="btn white" href={wa}>💬 Chat WhatsApp 0822-4790-9996</a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <img className="footer-logo" src={logoFull} alt="dkstudio — Digitalisasi UMKM" /><br /><strong>DK STUDIO</strong> · Website, IT & Data untuk UMKM · Kupang, NTT
          <br />
          Instagram <a href="https://www.instagram.com/dk_studio91/">@dk_studio91</a> ·
          Facebook <a href="https://www.facebook.com/profile.php?id=61597752126227">DK Studio UMKM</a> ·
          WhatsApp <a href={wa}>0822-4790-9996</a>
        </div>
      </footer>

      <a className="wa-float" href={wa} aria-label="Chat WhatsApp">💬</a>
    </>
  );
}
