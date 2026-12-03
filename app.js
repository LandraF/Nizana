const WHATSAPP = "https://wa.me/6289649920566";
const INSTAGRAM = "https://www.instagram.com/nizana.id/";
const EMAIL = "mailto:nizanahhijab@gmail.com";
const SHOPEE = "https://shopee.co.id/nizanahhijab";

const products = [
  {
    slug: "bergo-rayon-active-fit",
    name: "Bergo Rayon",
    collection: "Active Fit Series",
    category: "Bergo",
    image: "assets/bergo-rayon-active-fit.jpg",
    webp: "assets/bergo-rayon-active-fit.webp",
    alt: "Model mengenakan Bergo Rayon Nizana warna navy",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "ciput-bandana",
    name: "Ciput Bandana",
    collection: "Koleksi NIZANA",
    category: "Ciput",
    image: "assets/products/Ciput%20Bandana.jpeg",
    alt: "Foto koleksi Ciput Bandana NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "khimar-bandana",
    name: "Khimar Bandana",
    collection: "Koleksi NIZANA",
    category: "Khimar",
    image: "assets/products/Khimar%20Bandana.jpeg",
    alt: "Model mengenakan Khimar Bandana NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "june-blose",
    name: "June Blose",
    collection: "Koleksi NIZANA",
    category: "Blouse",
    image: "assets/products/June%20Blose.jpeg",
    alt: "Model mengenakan June Blose NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "bergo-karet",
    name: "Bergo Karet",
    collection: "Koleksi NIZANA",
    category: "Bergo",
    image: "assets/products/Bergo%20Karet.jpeg",
    alt: "Model mengenakan Bergo Karet NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "raana-series",
    name: "Raana Series",
    collection: "Koleksi NIZANA",
    category: "Series",
    image: "assets/products/Raana%20Series.jpeg",
    alt: "Model mengenakan Raana Series NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "pashmina-banda",
    name: "Pashmina Banda",
    collection: "Koleksi NIZANA",
    category: "Pashmina",
    image: "assets/products/Pashmina%20Banda.jpeg",
    alt: "Model mengenakan Pashmina Banda NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
  {
    slug: "fawwaz-twotone-bergo",
    name: "Fawwaz Twotone Bergo",
    collection: "Koleksi NIZANA",
    category: "Bergo",
    image: "assets/products/Fawwaz%20Twotone%20Bergo.jpeg",
    alt: "Dua warna Fawwaz Twotone Bergo NIZANA",
    price: null,
    description: "",
    colors: [],
    characteristics: [],
  },
];

const locations = [
  {
    name: "NIZANA – Head Office",
    category: "Head Office",
    type: "office",
    description: "Lokasi pusat NIZANA sebagai informasi alamat perusahaan.",
    address: "Margawangi Estate, Jl. Margakencana VII No. 26, Cijawura, Buahbatu, Bandung, Jawa Barat, Indonesia.",
  },
  {
    name: "NIZANA Paris Van Java",
    category: "Store Outlet",
    type: "outlet",
    description: "Outlet NIZANA yang berlokasi di Paris Van Java Resort Lifestyle Place, Bandung.",
    address: "Paris Van Java Resort Lifestyle Place, Jl. Sukajadi No. 131–139, Cipedes, Kec. Sukajadi, Kota Bandung, Jawa Barat 40162, Indonesia.",
  },
  {
    name: "NIZANA Tenth Avenue Mall",
    category: "Store Outlet",
    type: "outlet",
    description: "Outlet NIZANA yang berlokasi di Tenth Avenue Mall, Bandung.",
    address: "Tenth Avenue Mall, Jl. Soekarno-Hatta No. 526, Cijaura, Kec. Buahbatu, Kota Bandung, Jawa Barat 40286, Indonesia.",
  },
];

const featuredProducts = ["bergo-rayon-active-fit", "pashmina-banda", "fawwaz-twotone-bergo", "ciput-bandana"]
  .map((slug) => products.find((product) => product.slug === slug))
  .filter(Boolean);
const productCategories = [...new Set(products.map((product) => product.category))];
const formatPrice = (price) => price === null
  ? "Harga belum tersedia"
  : new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(price);

const routes = {
  home: { title: "NIZANA Hijab — Hijab Wanita Anggun & Nyaman", description: "Kenali NIZANA dan jelajahi koleksi hijab wanita yang anggun dan nyaman. Hubungi kami untuk informasi produk resmi." },
  about: { title: "Tentang NIZANA — Identitas Brand Hijab", description: "Kenali profil, visi, dan misi NIZANA, brand hijab dengan konsep Sustainable Chic and Casual Fashion." },
  products: { title: "Koleksi Hijab NIZANA", description: "Jelajahi koleksi hijab dan busana NIZANA. Tanyakan harga, detail, dan ketersediaan terbaru melalui WhatsApp." },
  location: { title: "Find Us – Discover NIZANA", description: "Temukan kantor pusat NIZANA serta outlet Paris Van Java dan Tenth Avenue Mall, Bandung, lengkap dengan peta dan petunjuk arah." },
  contact: { title: "Hubungi NIZANA — WhatsApp, Instagram & Shopee", description: "Hubungi NIZANA melalui WhatsApp, Instagram, email, atau kunjungi toko resmi NIZANA di Shopee." },
  faq: { title: "Pertanyaan Umum — NIZANA Hijab", description: "Temukan jawaban tentang koleksi hijab, outlet, dan cara menghubungi NIZANA." },
};

const link = (path, label, className = "") =>
  `<a class="${className}" href="#/${path}">${label}</a>`;

const contactLink = (href, label, className = "", external = false) =>
  `<a class="${className}" href="${href}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`;

function header(activeRoute) {
  const nav = [
    ["home", "Home"],
    ["about", "About Us"],
    ["products", "Products"],
    ["location", "Location"],
    ["faq", "FAQ"],
    ["contact", "Contact"],
  ];

  return `
    <header class="site-header">
      <div class="header-inner">
        ${link("home", '<img src="assets/nizana-logo.png" alt="Nizana" class="brand-logo">', "brand")}
        <button class="menu-toggle" type="button" aria-label="Buka navigasi" aria-expanded="false" aria-controls="primary-navigation">
          <span></span><span></span>
        </button>
        <nav class="primary-navigation" id="primary-navigation" aria-label="Navigasi utama">
          ${nav.map(([route, label]) => `<a href="#/${route}"${activeRoute === route ? ' aria-current="page"' : ""}>${label}</a>`).join("")}
          ${link("contact", "Hubungi Kami", "button button-small")}
        </nav>
      </div>
    </header>`;
}

function footer() {
  return `
    <footer class="site-footer">
      <div class="footer-main wrap">
        <div class="footer-brand">
          ${link("home", '<img src="assets/nizana-logo.png" alt="Nizana" class="footer-logo">', "brand")}
          <p>Keanggunan yang terasa nyaman, untuk menemani beragam cerita.</p>
        </div>
        <div>
          <h2 class="footer-heading">Jelajahi</h2>
          <ul class="footer-links">
            <li>${link("about", "Tentang Nizana")}</li>
            <li>${link("products", "Koleksi")}</li>
            <li>${link("location", "Lokasi outlet")}</li>
            <li>${link("faq", "Pertanyaan umum")}</li>
          </ul>
        </div>
        <div>
          <h2 class="footer-heading">Hubungi</h2>
          <ul class="footer-links">
            <li>${contactLink(WHATSAPP, "WhatsApp", "", true)}</li>
            <li>${contactLink(INSTAGRAM, "Instagram @nizana.id", "", true)}</li>
            <li>${contactLink(EMAIL, "Email Nizana")}</li>
            <li>${contactLink(SHOPEE, "Shopee @nizanahhijab", "", true)}</li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom wrap">
        <span>© ${new Date().getFullYear()} Nizana</span>
        <span>Koleksi hijab lokal NIZANA</span>
      </div>
    </footer>`;
}

function featuredProductCard(product) {
  return `
    <article class="product-card">
      <a class="product-image-link" href="#/products/${product.slug}" aria-label="Lihat detail ${product.name}">
        <picture>${product.webp ? `<source srcset="${product.webp}" type="image/webp">` : ""}<img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async"></picture>
        <span class="image-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="product-card-copy">
        <div>
          <p class="eyebrow">${product.category}</p>
          <h3>${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        ${link(`products/${product.slug}`, "Lihat detail", "text-link")}
      </div>
    </article>`;
}

function productCard(product) {
  const message = encodeURIComponent(`Halo Nizana, saya ingin membeli atau menanyakan ${product.name}. Mohon info harga dan ketersediaannya.`);
  return `
    <article class="product-card catalog-product-card" data-product-name="${product.name.toLowerCase()}" data-product-category="${product.category}">
      <a class="product-image-link" href="#/products/${product.slug}" aria-label="Lihat detail ${product.name}">
        <img src="${product.image}" alt="${product.alt}" loading="lazy" decoding="async">
        <span class="image-arrow" aria-hidden="true">↗</span>
      </a>
      <div class="product-card-copy">
        <div class="catalog-product-copy">
          <p class="eyebrow">${product.category}</p>
          <h3>${product.name}</h3>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
        <div class="product-card-actions">
          ${link(`products/${product.slug}`, "Lihat Detail", "button button-outline product-action")}
          ${contactLink(`${WHATSAPP}?text=${message}`, "Beli Sekarang", "button product-action", true)}
        </div>
      </div>
    </article>`;
}

function locationCard(location, index) {
  const query = encodeURIComponent(location.address);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&amp;query=${query}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&amp;destination=${query}`;
  const mapUrl = `https://www.google.com/maps?q=${query}&amp;output=embed`;
  const officeClass = location.type === "office" ? " location-card-office" : "";
  return `
    <article class="location-card${officeClass}">
      <div class="location-card-copy">
        <div class="location-card-heading">
          <span class="location-icon" aria-hidden="true">⌖</span>
          <span class="location-category">${location.category}</span>
          <span class="location-index">0${index + 1}</span>
        </div>
        <p class="eyebrow">Lokasi NIZANA</p>
        <h2>${location.name}</h2>
        <p class="location-card-description">${location.description}</p>
        <address class="location-address">${location.address}</address>
        <div class="location-actions">
          ${contactLink(mapsUrl, "View on Google Maps", "button button-outline", true)}
          ${contactLink(directionsUrl, "Get Directions", "button", true)}
        </div>
      </div>
      <div class="location-map">
        <iframe src="${mapUrl}" title="Google Maps: ${location.name}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>
      </div>
    </article>`;
}

function homePage() {
  return `
    <main id="main-content" tabindex="-1">
      <section class="hero wrap">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-dot"></span> Sustainable Chic and Casual Fashion</p>
          <h1>Keanggunan yang <em>abadi</em> dalam setiap lipatan.</h1>
          <p class="hero-description">Temukan koleksi hijab Nizana yang memadukan keanggunan dan kenyamanan untuk menemani beragam momen.</p>
          <div class="hero-actions">
            ${link("products", "Jelajahi Koleksi", "button")}
            ${link("about", "Kenali Nizana", "button button-outline")}
          </div>
          <div class="home-proof-row" aria-label="Informasi NIZANA">
            <div><strong>${products.length}</strong><span>koleksi NIZANA</span></div>
            <div><strong>Bandung</strong><span>lokasi outlet</span></div>
            <div><strong>WhatsApp</strong><span>tanya admin</span></div>
          </div>
        </div>
        <div class="hero-visual">
          <div class="hero-image-frame">
            <picture><source srcset="assets/nizana-outdoor-look.webp" type="image/webp"><img src="assets/nizana-outdoor-look.jpg" alt="Model mengenakan hijab Nizana dalam suasana luar ruang" fetchpriority="high"></picture>
          </div>
          <div class="hero-caption"><span>Koleksi Nizana</span><span>Foto koleksi</span></div>
          <a class="home-floating-product" href="#/products/fawwaz-twotone-bergo" aria-label="Lihat detail Fawwaz Twotone Bergo">
            <img src="assets/products/Fawwaz%20Twotone%20Bergo.jpeg" alt="" loading="lazy" decoding="async">
            <span class="home-floating-copy"><span class="eyebrow">Pilihan NIZANA</span><strong>Fawwaz Twotone Bergo</strong><small>${formatPrice(products.find((product) => product.slug === "fawwaz-twotone-bergo").price)}</small></span>
            <span class="home-floating-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section class="home-statement">
        <div class="home-statement-inner wrap">
          <span class="home-quote-mark" aria-hidden="true">“</span>
          <blockquote>Anggun, nyaman, dan dekat dengan keseharian—setiap perempuan punya cara tersendiri untuk mengekspresikan dirinya.</blockquote>
          <p class="eyebrow">Nilai NIZANA</p>
          <p class="home-statement-note">Koleksi yang merayakan keanggunan, kenyamanan, dan keberagaman.</p>
        </div>
      </section>

      <section class="section wrap home-collection">
        <div class="section-heading">
          <div>
            <p class="eyebrow">Koleksi terpilih</p>
            <h2>Koleksi Unggulan <em>Musim Ini</em></h2>
          </div>
          ${link("products", "Lihat koleksi", "text-link")}
        </div>
        <div class="product-grid home-featured-grid">${featuredProducts.map(featuredProductCard).join("")}</div>
      </section>

      <section class="home-benefits-section">
        <div class="wrap">
          <div class="home-benefits-heading">
            <p class="eyebrow">Cerita bersama NIZANA</p>
            <h2>Mengapa Memilih <em>NIZANA</em></h2>
            <p>Temukan koleksi, informasi, dan cara terhubung dengan kami.</p>
          </div>
          <div class="home-benefit-grid">
            <article class="home-benefit-card"><span class="home-benefit-icon" aria-hidden="true">✳</span><h3>Pilihan mudah dijelajahi</h3><p>Lihat koleksi dan detail produk dalam satu katalog.</p></article>
            <article class="home-benefit-card"><span class="home-benefit-icon" aria-hidden="true">♡</span><h3>Informasi transparan</h3><p>Harga dan detail yang belum tersedia ditandai agar bisa dikonfirmasi.</p></article>
            <article class="home-benefit-card"><span class="home-benefit-icon" aria-hidden="true">↗</span><h3>Terhubung langsung</h3><p>Tanyakan produk dan pemesanan melalui WhatsApp NIZANA.</p>${contactLink(`${WHATSAPP}?text=${encodeURIComponent("Halo Nizana, saya ingin bertanya tentang koleksi.")}`, "Tanya via WhatsApp", "text-link home-benefit-link", true)}</article>
            <article class="home-benefit-card"><span class="home-benefit-icon" aria-hidden="true">⌖</span><h3>Temukan outlet</h3><p>NIZANA hadir di Paris Van Java dan Tenth Avenue Mall. Konfirmasi info kunjungan ke admin.</p>${link("location", "Info outlet", "text-link home-benefit-link")}</article>
          </div>
        </div>
      </section>
    </main>`;
}

function aboutPage() {
  const mission = [
    ["01", "Mendorong keberagaman dan inklusivitas", "Menghadirkan desain yang mencerminkan beragam gaya hidup, kebutuhan, dan preferensi."],
    ["02", "Pendidikan tentang hijab", "Membantu masyarakat mengenal makna serta keberagaman di balik hijab."],
    ["03", "Memberdayakan wanita melalui gaya", "Mendukung rasa percaya diri melalui gaya yang memadukan fungsi dan keindahan."],
    ["04", "Inovasi dalam desain", "Terus berinovasi menjawab inspirasi masa kini sambil mempertahankan nilai tradisional."],
  ];
  const vision = "Menjadi pilihan utama bagi wanita yang menghargai keunikan dan kualitas, kami berkomitmen untuk menghadirkan koleksi hijab lokal yang tidak hanya memenuhi kebutuhan gaya hidup modern, tetapi juga merayakan keindahan dan keberagaman budaya Indonesia. Dengan semangat inovasi, kami bertekad untuk memberdayakan wanita melalui desain yang elegan, bahan berkualitas, dan pesan positif, menciptakan pengalaman berbelanja yang membangkitkan rasa percaya diri dan kebanggaan akan identitas budaya.";
  return `
    <main id="main-content" tabindex="-1">
      <section class="about-hero wrap">
        <div class="about-copy">
          <p class="eyebrow">Cerita NIZANA</p>
          <h1>Sustainable Chic <em>and Casual Fashion.</em></h1>
          <p class="about-lead">Nizana, sebuah brand hijab yang memukau dan menginspirasi dengan sentuhan Sustainable Chic and Casual Fashion. Dalam setiap jahitan dan desain, Nizana menghadirkan busana muslim eksklusif yang tidak hanya memancarkan keanggunan, tetapi juga bertujuan untuk menciptakan jejak positif bagi lingkungan.</p>
          <div class="hero-actions">
            ${link("products", "Jelajahi koleksi", "button")}
            ${link("location", "Temukan outlet", "button button-outline")}
          </div>
        </div>
        <aside class="about-manifesto-card">
          <span class="about-quote-mark" aria-hidden="true">“</span>
          <p class="eyebrow">Nilai NIZANA</p>
          <blockquote>Setiap perempuan memiliki cara tersendiri untuk mengekspresikan rasa percaya diri dan keanggunannya.</blockquote>
          <div class="about-manifesto-signoff"><span>NIZANA</span><span>Keanggunan &amp; keberagaman</span></div>
        </aside>
      </section>

      <section class="about-editorial-grid wrap">
        <figure class="about-editorial-feature">
          <picture><img src="assets/products/Khimar%20Bandana.jpeg" alt="Model mengenakan Khimar Bandana NIZANA" loading="lazy" decoding="async"></picture>
          <figcaption><span class="eyebrow">Cerita NIZANA</span><strong>Hijab &amp; keseharian</strong></figcaption>
        </figure>
        <div class="about-editorial-side">
          <figure class="about-fabric-feature">
            <picture><source srcset="assets/fabric-colors.webp" type="image/webp"><img src="assets/fabric-colors.jpg" alt="Pilihan warna kain hijab NIZANA" loading="lazy" decoding="async"></picture>
            <figcaption class="about-image-label">Koleksi NIZANA</figcaption>
          </figure>
          <div class="about-editorial-note">
            <span class="about-note-icon" aria-hidden="true">✳</span>
            <div><p class="eyebrow">Ruang untuk berekspresi</p><p>Jelajahi koleksi dan temukan cerita gayamu bersama NIZANA.</p></div>
            ${link("products", "Jelajahi koleksi", "text-link")}
          </div>
        </div>
      </section>

      <section class="about-vision-section">
        <div class="about-vision-grid wrap">
          <figure class="about-vision-visual">
            <div class="about-vision-image"><picture><source srcset="assets/nizana-outdoor-look.webp" type="image/webp"><img src="assets/nizana-outdoor-look.jpg" alt="Model mengenakan hijab NIZANA dalam suasana luar ruang" loading="lazy" decoding="async"></picture></div>
            <figcaption class="about-vision-caption"><span class="eyebrow">Koleksi NIZANA</span><strong>Anggun dalam keseharian</strong></figcaption>
          </figure>
          <div class="about-vision-copy">
            <p class="eyebrow">Arah &amp; tujuan</p>
            <h2>Visi &amp; Misi <em>NIZANA</em></h2>
            <article class="about-vision-card">
              <p class="eyebrow">Visi NIZANA</p>
              <blockquote>${vision}</blockquote>
            </article>
            <p class="eyebrow about-mission-label">Pilar misi utama</p>
            <div class="about-mission-list">${mission.map(([number, title, copy]) => `<article class="about-mission-item"><span>${number}</span><div><h3>${title}</h3><p>${copy}</p></div></article>`).join("")}</div>
          </div>
        </div>
      </section>
    </main>`;
}

function productsPage() {
  return `
    <main id="main-content" tabindex="-1">
      <section class="catalog-hero wrap">
        <div>
          <p class="eyebrow">Koleksi NIZANA</p>
          <h1>Temukan pilihan yang terasa <em>paling dirimu.</em></h1>
        </div>
        <p>Jelajahi koleksi hijab NIZANA. Untuk harga, detail, dan ketersediaan terbaru, silakan hubungi admin.</p>
      </section>
      <section class="section wrap catalog-section">
        <div class="catalog-controls">
          <label class="catalog-control" for="catalog-search"><span>Cari produk</span><input class="catalog-search" id="catalog-search" type="search" placeholder="Cari nama produk..." autocomplete="off"></label>
          <label class="catalog-control" for="catalog-category"><span>Kategori</span><select class="catalog-filter" id="catalog-category">
              <option value="">Semua kategori</option>
              ${productCategories.map((category) => `<option value="${category}">${category}</option>`).join("")}
            </select></label>
        </div>
        <div class="catalog-meta"><span id="catalog-count" aria-live="polite">Menampilkan ${products.length} produk</span><span>Harga dan ketersediaan dapat dikonfirmasi melalui admin</span></div>
        <div class="product-grid">${products.map(productCard).join("")}</div>
        <p class="catalog-empty" hidden>Tidak ada produk yang sesuai. Coba kata kunci atau kategori lain.</p>
      </section>
      <section class="catalog-note wrap"><span aria-hidden="true">✳</span><p>Harga dan deskripsi produk belum tersedia. Silakan hubungi admin untuk informasi resmi mengenai produk.</p></section>
    </main>`;
}

function productDetailPage(slug) {
  const product = products.find((item) => item.slug === slug);
  if (!product) return notFoundPage();
  const message = encodeURIComponent(`Halo Nizana, saya ingin membeli atau menanyakan ${product.name}. Mohon info harga dan ketersediaannya.`);
  const description = product.description || "Deskripsi produk belum tersedia. Silakan hubungi admin untuk informasi resmi.";
  return `
    <main id="main-content" tabindex="-1">
      <div class="wrap breadcrumb"><a href="#/products">Koleksi</a><span aria-hidden="true">/</span><span>${product.name}</span></div>
      <section class="product-detail wrap">
        <a class="detail-image" href="${product.image}" target="_blank" rel="noopener noreferrer" aria-label="Buka foto ${product.name} ukuran penuh">
          <img src="${product.image}" alt="${product.alt}" fetchpriority="high">
        </a>
        <div class="detail-copy">
          <p class="eyebrow">${product.collection}</p>
          <h1>${product.name}</h1>
          <p class="detail-price">${formatPrice(product.price)}</p>
          <p class="detail-intro">${description}</p>
          <div class="detail-rule"></div>
          <p class="eyebrow">Informasi produk</p>
          ${product.colors.length ? `<p class="detail-info-note"><strong>Pilihan warna:</strong> ${product.colors.join(", ")}</p>` : ""}
          ${product.characteristics.length ? `<ul class="detail-characteristics">${product.characteristics.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
          <p class="detail-info-note">Harga, pilihan warna, dan ketersediaan dapat dikonfirmasi melalui admin.</p>
          ${contactLink(`${WHATSAPP}?text=${message}`, "Beli Sekarang via WhatsApp", "button", true)}
          ${link("products", "Kembali ke koleksi", "text-link")}
        </div>
      </section>
    </main>`;
}

function locationPage() {
  return `
    <main id="main-content" tabindex="-1">
      <section class="location-page-hero wrap">
        <p class="eyebrow">Lokasi NIZANA · Bandung</p>
        <h1>Find Us <em>– Discover NIZANA</em></h1>
        <p>Visit our locations and discover the elegance of NIZANA. We are here to bring you a graceful shopping experience.</p>
      </section>
      <section class="location-section wrap">
        <div class="location-section-heading">
          <p class="eyebrow">Kantor pusat</p>
          <h2>Our <em>Head Office</em></h2>
        </div>
        <div class="location-grid location-grid-office">
          ${locationCard(locations[0], 0)}
        </div>
        <div class="location-section-heading location-outlets-heading">
          <p class="eyebrow">Store outlets</p>
          <h2>Visit us in <em>Bandung</em></h2>
          <p>Kunjungi outlet NIZANA dan temukan lokasi yang paling dekat dengan Anda.</p>
        </div>
        <div class="location-grid location-grid-outlets">
          ${locations.slice(1).map((location, index) => locationCard(location, index + 1)).join("")}
        </div>
      </section>
    </main>`;
}

function contactPage() {
  return `
    <main id="main-content" tabindex="-1">
      <section class="page-hero page-hero-compact wrap">
        <p class="eyebrow">Hubungi Nizana</p>
        <h1>Kami senang mendengar <em>ceritamu.</em></h1>
        <p>Pilih kanal resmi Nizana untuk bertanya seputar koleksi maupun informasi outlet.</p>
      </section>
      <section class="section wrap contact-section">
        <div class="contact-intro"><p class="eyebrow">Mari terhubung</p><h2>Temukan jawaban dengan cara yang <em>nyaman.</em></h2><p>Untuk menanyakan harga, informasi produk, atau lokasi outlet, silakan hubungi admin melalui salah satu kanal berikut.</p></div>
        <div class="contact-list">
          <a class="contact-row" href="${WHATSAPP}" target="_blank" rel="noopener noreferrer"><span class="contact-number">01</span><span><small>WhatsApp</small><strong>+62 896-4992-0566</strong></span><span aria-hidden="true">↗</span></a>
          <a class="contact-row" href="${INSTAGRAM}" target="_blank" rel="noopener noreferrer"><span class="contact-number">02</span><span><small>Instagram</small><strong>@nizana.id</strong></span><span aria-hidden="true">↗</span></a>
          <a class="contact-row" href="${EMAIL}"><span class="contact-number">03</span><span><small>Email</small><strong>nizanahhijab@gmail.com</strong></span><span aria-hidden="true">↗</span></a>
          <a class="contact-row" href="${SHOPEE}" target="_blank" rel="noopener noreferrer"><span class="contact-number">04</span><span><small>Shopee</small><strong>@nizanahhijab</strong></span><span aria-hidden="true">↗</span></a>
        </div>
        <p class="content-note">Alamat kantor pusat dan outlet NIZANA tersedia di ${link("location", "halaman lokasi")}.</p>
      </section>
    </main>`;
}

function faqPage() {
  const faqs = [
    ["Bagaimana cara menanyakan atau memesan produk?", "Silakan hubungi Nizana melalui WhatsApp resmi untuk bertanya tentang produk dan proses pemesanan."],
    ["Di mana saya bisa melihat harga dan ketersediaan produk?", "Harga dan ketersediaan belum dicantumkan karena perlu diperbarui serta dikonfirmasi oleh Nizana. Tanyakan informasi terbaru melalui WhatsApp."],
    ["Bagaimana cara mengetahui bahan, motif, atau ukuran produk?", "Informasi bahan, motif, ukuran, dan pilihan warna akan diberikan oleh admin setelah dikonfirmasi untuk koleksi yang ditanyakan."],
    ["Di mana lokasi NIZANA?", "NIZANA memiliki kantor pusat di Buahbatu, Bandung, serta outlet di Paris Van Java dan Tenth Avenue Mall. Alamat dan peta tersedia di halaman Location; hubungi admin untuk memastikan jam operasional."],
    ["Bagaimana cara menghubungi Nizana?", `Anda dapat menghubungi Nizana melalui WhatsApp ${"+62 896-4992-0566"}, Instagram @nizana.id, atau email nizanahhijab@gmail.com.`],
    ["Apakah NIZANA memiliki toko di Shopee?", `Kunjungi toko resmi NIZANA di <a href="${SHOPEE}" target="_blank" rel="noopener noreferrer">Shopee @nizanahhijab</a>.`],
  ];
  return `
    <main id="main-content" tabindex="-1">
      <section class="page-hero page-hero-compact wrap">
        <p class="eyebrow">Bantuan & informasi</p>
        <h1>Pertanyaan yang <em>sering diajukan.</em></h1>
        <p>Informasi ringkas untuk membantu mengenal koleksi dan menghubungi Nizana.</p>
      </section>
      <section class="faq-section wrap">
        <div class="faq-list">${faqs.map(([question, answer]) => `<details class="faq-item"><summary>${question}<span aria-hidden="true"></span></summary><p>${answer}</p></details>`).join("")}</div>
        <aside class="faq-help"><p class="eyebrow">Butuh bantuan lebih lanjut?</p><h2>Kami siap membantu.</h2><p>Hubungi tim Nizana untuk pertanyaan spesifik seputar produk dan outlet.</p>${contactLink(`${WHATSAPP}?text=${encodeURIComponent("Halo Nizana, saya memiliki pertanyaan.")}`, "Tanya via WhatsApp", "button", true)}</aside>
      </section>
    </main>`;
}

function notFoundPage() {
  return `<main id="main-content" class="not-found wrap" tabindex="-1"><p class="eyebrow">Halaman tidak ditemukan</p><h1>Sepertinya tautan ini belum tersedia.</h1>${link("home", "Kembali ke beranda", "button")}</main>`;
}

function currentRoute() {
  const path = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (path.length === 0) return { route: "home", html: homePage() };
  if (path[0] === "products" && path.length > 1) return { route: "products", html: productDetailPage(path[1]) };
  const routePages = {
    home: homePage,
    about: aboutPage,
    products: productsPage,
    location: locationPage,
    contact: contactPage,
    faq: faqPage,
  };
  const page = routePages[path[0]];
  return page ? { route: path[0], html: page() } : { route: "home", html: notFoundPage() };
}

function render() {
  const page = currentRoute();
  const productSlug = window.location.hash.match(/^#\/products\/([^/]+)$/)?.[1];
  const product = products.find((item) => item.slug === productSlug);
  const meta = product
    ? {
        title: `${product.name} — ${product.collection} | NIZANA Hijab`,
        description: `Kenali ${product.name} dari koleksi ${product.collection} NIZANA. Hubungi kami untuk informasi harga dan ketersediaan terbaru.`,
      }
    : routes[page.route] || routes.home;
  document.title = meta.title;
  document.querySelector('meta[name="description"]').content = meta.description;
  document.querySelector('meta[property="og:title"]').content = meta.title;
  document.querySelector('meta[property="og:description"]').content = meta.description;
  document.querySelector('meta[property="og:image"]').content = new URL(product?.webp || "assets/nizana-outdoor-look.webp", window.location.href).href;
  document.querySelector('meta[property="og:image:alt"]').content = product?.alt || "Model mengenakan hijab NIZANA dalam suasana luar ruang";
  document.getElementById("app").innerHTML = `${header(page.route)}${page.html}${footer()}`;
  updateCatalog();
  window.scrollTo(0, 0);
}

function updateCatalog() {
  const search = document.querySelector(".catalog-search");
  const category = document.querySelector(".catalog-filter");
  if (!search || !category) return;

  const query = search.value.trim().toLocaleLowerCase("id");
  const selectedCategory = category.value;
  const cards = [...document.querySelectorAll(".catalog-product-card")];
  let visibleCount = 0;

  cards.forEach((card) => {
    const matchesName = card.dataset.productName.includes(query);
    const matchesCategory = !selectedCategory || card.dataset.productCategory === selectedCategory;
    const isVisible = matchesName && matchesCategory;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  document.getElementById("catalog-count").textContent = `Menampilkan ${visibleCount} dari ${cards.length} produk`;
  document.querySelector(".catalog-empty").hidden = visibleCount > 0;
}

function closeMobileNavigation() {
  const nav = document.getElementById("primary-navigation");
  const toggle = document.querySelector(".menu-toggle");
  nav?.classList.remove("is-open");
  toggle?.setAttribute("aria-expanded", "false");
  toggle?.setAttribute("aria-label", "Buka navigasi");
}

document.addEventListener("click", (event) => {
  const toggle = event.target.closest(".menu-toggle");
  if (!toggle) return;
  const nav = document.getElementById("primary-navigation");
  const isExpanded = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!isExpanded));
  toggle.setAttribute("aria-label", isExpanded ? "Buka navigasi" : "Tutup navigasi");
  nav.classList.toggle("is-open", !isExpanded);
});

document.addEventListener("click", (event) => {
  if (event.target.closest("#primary-navigation a")) closeMobileNavigation();
});

document.addEventListener("input", (event) => {
  if (event.target.matches(".catalog-search")) updateCatalog();
});

document.addEventListener("change", (event) => {
  if (event.target.matches(".catalog-filter")) updateCatalog();
});

document.addEventListener("keydown", (event) => {
  const toggle = document.querySelector(".menu-toggle");
  if (event.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") {
    closeMobileNavigation();
    toggle.focus();
  }
});

window.addEventListener("hashchange", () => {
  if (window.location.hash.startsWith("#/")) render();
});
render();
