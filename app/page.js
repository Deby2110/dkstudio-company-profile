const layanan = [
  {
    judul: 'Website UMKM',
    isi: 'Profil usaha yang profesional dan mudah ditemukan calon pembeli di internet, buka 24 jam.',
  },
  {
    judul: 'Landing Page Katalog',
    isi: 'Semua produk dan harga rapi dalam satu link, lengkap dengan tombol order WhatsApp.',
  },
  {
    judul: 'Dashboard Penjualan & Stok',
    isi: 'Pencatatan penjualan, stok, dan laba yang otomatis terhitung, tanpa ribet.',
  },
];

const langkah = [
  ['Konsultasi gratis', 'Ceritakan usaha dan kebutuhan Anda lewat WhatsApp.'],
  ['Contoh konsep', 'Kami buatkan contoh tampilan khusus untuk usaha Anda.'],
  ['Pembuatan & revisi', 'Website dibuat sesuai konsep yang Anda setujui.'],
  ['Siap jualan', 'Link katalog siap dibagikan ke Instagram, Facebook, dan WhatsApp.'],
];

const wa =
  'https://wa.me/6282247909996?text=Halo%20DK%20Studio%2C%20saya%20ingin%20konsultasi%20website%20untuk%20usaha%20saya';

export default function Home() {
  return (
    <div className="wrap">
      <header>
        <div className="logo">DK STUDIO</div>
        <nav>
          <a href="#layanan">Layanan</a>
          <a href="#cara">Cara Kerja</a>
          <a href="#kontak">Kontak</a>
        </nav>
      </header>

      <section className="hero">
        <div className="kicker">Kupang · Nusa Tenggara Timur</div>
        <h1>
          Bantu UMKM tampil online, <em>rapi dalam satu link</em>
        </h1>
        <p>
          DK Studio membuat website, landing page katalog, dan dashboard
          penjualan sederhana supaya pembeli mudah menemukan produk Anda dan
          langsung pesan lewat WhatsApp.
        </p>
        <div className="actions">
          <a className="btn" href={wa}>
            Konsultasi via WhatsApp
          </a>
          <a className="btn ghost" href="#layanan">
            Lihat Layanan
          </a>
        </div>
      </section>

      <section id="layanan">
        <h2>Layanan Kami</h2>
        <p className="sub">Solusi digital sederhana yang siap dipakai jualan.</p>
        <div className="grid">
          {layanan.map((item) => (
            <article className="card" key={item.judul}>
              <h3>{item.judul}</h3>
              <p>{item.isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="cara">
        <h2>Cara Kerja</h2>
        <p className="sub">Sederhana, transparan, dan didampingi sampai jadi.</p>
        <div className="steps">
          {langkah.map(([judul, isi], i) => (
            <div className="step" key={judul}>
              <b>{i + 1}</b>
              <div>
                <strong>{judul}</strong>
                <br />
                {isi}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta" id="kontak">
        <h2>Siap membuat usaha Anda naik kelas?</h2>
        <p className="sub">Konsultasi gratis, tanpa kewajiban membeli.</p>
        <a className="btn" href={wa}>
          Chat WhatsApp 0822-4790-9996
        </a>
      </section>

      <footer>
        DK Studio · Kupang, NTT
        <br />
        Instagram{' '}
        <a href="https://www.instagram.com/dk_studio91/">@dk_studio91</a> ·
        Facebook{' '}
        <a href="https://www.facebook.com/profile.php?id=61597752126227">
          DK Studio UMKM
        </a>
      </footer>
    </div>
  );
}
