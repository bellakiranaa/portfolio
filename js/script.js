/* =========================================================
   script.js — Bella Kirana (FINAL + KONTAK 2 KOLOM)
   ========================================================= */

const DATA = {
  profile: {
    name: "Bella Kirana",
    greeting: "Halo, Selamat Datang di Portofolio Saya!",
    program: "D3 Teknik Elektronika",
    institution: "Politeknik Negeri Semarang",
    description: "Saya merupakan lulusan D3 Teknik Elektronika dari Politeknik Negeri Semarang dengan IPK 3,52/4,00 (Sangat Memuaskan). Memiliki pengetahuan di bidang otomasi industri, pemrograman PLC, perancangan PCB, sistem kendali, mikrokontroler, dan integrasi sensor. Saya memiliki Sertifikasi Kompetensi BNSP bidang Otomasi Industri dengan kualifikasi Teknisi Otomasi Industri (Industry Automation Engineer), serta sertifikat pelatihan perancangan dan pembuatan PCB untuk industri dari PT INDOMAKER.",
    descriptionExtra: "Saya memiliki pengalaman praktik di lingkungan industri melalui kegiatan magang di PT Phapros Tbk pada bidang utilitas dan PT Altra Multi Sandang pada bidang produksi, yang memberikan pemahaman mengenai sistem kelistrikan, audit energi, operasional mesin produksi, serta penerapan prosedur kerja di lingkungan industri. Saya merupakan pribadi yang disiplin, teliti, bertanggung jawab, dan mampu bekerja secara mandiri maupun dalam tim.",
    profileImage: "images/bellaaa.png",
    aboutImage: "images/wisuda.png",
    info: { nama: "Bella Kirana", tanggalLahir: "19 Desember 2003", lokasi: "Wonogiri, Jawa Tengah", gelar: "A.Md.T." },
    email: "bkirana191203@gmail.com",
    phone: "+62 (895) 363-414341",
    socialMedia: [
      { platform: "GitHub", url: "https://github.com/bellakiranaa" },
      { platform: "LinkedIn", url: "https://www.linkedin.com/in/bella-kirana-0a8b05405" },
      { platform: "Instagram", url: "https://instagram.com/bella_kiranaaa" }
    ],
    cv: { text: "Unduh CV", file: "docs/CV_Bella.pdf", icon: "fas fa-download" },
    skills: [
      { name: "Pemrograman PLC", icon: "fas fa-industry", percent: 85 },
      { name: "Mikrokontroler", icon: "fas fa-microchip", percent: 88 },
      { name: "Sensor dan Transduser", icon: "fas fa-thermometer-half", percent: 88 },
      { name: "Internet of Things (IoT)", icon: "fas fa-network-wired", percent: 82 },
      { name: "Sistem Pneumatik", icon: "fas fa-gears", percent: 80 },
      { name: "CNC Dasar", icon: "fas fa-screwdriver-wrench", percent: 75 },
      { name: "Desain dan Simulasi PCB", icon: "fas fa-memory", percent: 83 },
      { name: "Sistem Otomasi Industri", icon: "fas fa-robot", percent: 85 },
      { name: "Elektronika Analog & Digital", icon: "fas fa-wave-square", percent: 80 },
      { name: "Komponen Elektronika", icon: "fas fa-diagram-project", percent: 72 },
      { name: "Pengukuran Listrik & Instrumentasi", icon: "fas fa-gauge-high", percent: 85 },
      { name: "Elektronika Daya", icon: "fas fa-plug", percent: 90 },
      { name: "Sistem Kendali (Kontinu & Diskrit)", icon: "fas fa-bullseye", percent: 87 },
      { name: "Mesin Listrik", icon: "fas fa-fan", percent: 90 },
      { name: "Pengkondisian Sinyal", icon: "fas fa-sliders", percent: 88 },
      { name: "Perawatan dan Perbaikan", icon: "fas fa-wrench", percent: 90 }
    ]
  },
  apps: {
    categories: [
      {
        category: "Office & Produktivitas",
        icon: "fas fa-briefcase",
        apps: [
          { name: "Microsoft Word",       icon: "images/apps/word.png" },
          { name: "Microsoft Excel",      icon: "images/apps/excel.png" },
          { name: "Microsoft PowerPoint", icon: "images/apps/powerpoint.png" },
          { name: "Google Drive",         icon: "images/apps/drive.png" },
          { name: "Canva",                icon: "images/apps/canva.png" }
        ]
      },
      {
        category: "Elektronika & IoT",
        icon: "fas fa-microchip",
        apps: [
          { name: "Arduino IDE",        icon: "images/apps/ide.png" },
          { name: "Node-RED",           icon: "images/apps/node.png" },
          { name: "Proteus",            icon: "images/apps/proteus.png" },
          { name: "CX-Programmer",      icon: "fas fa-plug" },
          { name: "CX-Designer",        icon: "fas fa-pen-ruler" },
          { name: "Eagle",              icon: "images/apps/eagle.png" },
          { name: "EasyEDA",            icon: "images/apps/eda.png" },
          { name: "MATLAB",             icon: "images/apps/mat.png" },
          { name: "Visual Studio Code", icon: "images/apps/vs.png" },
          { name: "Tinkercad",          icon: "images/apps/cad.png" }
        ]
      }
    ]
  },
  certificates: [
    {
      title: "Sertifikasi Kompetensi BNSP - Otomasi Industri",
      issuer: "LSP Politeknik Negeri Semarang",
      year: "2025",
      description: "Tersertifikasi sebagai Teknisi Otomasi Industri. No. Reg: INA.C.248.00037.2025. Masa berlaku 3 tahun (hingga 2028).",
      certificatePdf: "docs/Sertifikasi_Kuliah.pdf"
    },
    {
      title: "Sertifikasi Kompetensi BNSP - Teknik Mekatronika",
      issuer: "LSP SMK Negeri 2 Wonogiri",
      year: "2023",
      description: "Tersertifikasi sebagai Teknisi Tingkat III Teknik Mekatronika. No. Reg: MEK.736.00001855.2023. ⚠️ Masa berlaku 3 tahun (telah berakhir pada 2026).",
      certificatePdf: "docs/Sertifikasi_SMK.pdf"
    },
    {
      title: "Pelatihan Perancangan & Pembuatan PCB",
      issuer: "PT Indomaker",
      year: "2024",
      description: "Menyelesaikan pelatihan tentang Perancangan dan Pembuatan PCB untuk Industri. Sertifikat pelatihan (tidak ada masa kedaluwarsa).",
      certificatePdf: "docs/Pelatihan_PCB.pdf"
    },
    {
      title: "Surat Keterangan Magang - PT Phapros Tbk",
      issuer: "PT Phapros Tbk",
      year: "2026",
      description: "Diterbitkan oleh Hilman Firmansyah (GM SDM & Umum). Menerangkan bahwa Bella Kirana dari Politeknik Negeri Semarang (D3 Teknik Elektronika) telah selesai melaksanakan Magang di Divisi Produksi Departemen Utility mulai tanggal 1 September s.d. 19 Desember 2025. No. Surat: 012/S.Kt/SDM-PP/I/2026.",
      certificatePdf: "docs/sk_phapros.pdf"
    },
    {
      title: "Surat Keterangan PKL - PT. Altra Multi Sandang",
      issuer: "PT. Altra Multi Sandang",
      year: "2023",
      description: "Diterbitkan oleh Heru Setyawan, S.Pd. (Kabag HRD & Umum). Menerangkan bahwa Bella Kirana dari SMK Negeri 2 Wonogiri (Teknik Mekatronika) telah menyelesaikan Praktek Kerja Lapangan (PKL) mulai tanggal 26 September 2022 s.d. 24 Maret 2023. No. Surat: 003/SK-PKL/III/23.",
      certificatePdf: "docs/sk_altra.pdf"
    }
  ],
  education: [
    {
      university: "Politeknik Negeri Semarang",
      logo: "images/polines-logo.png",
      major: "D3 Teknik Elektronika",
      year: "2023 - 2026",
      description: "IPK 3,52/4,00 (Sangat Memuaskan). Berfokus pada otomasi industri, pemrograman PLC, dan perancangan PCB. Menguasai sistem kendali, mikrokontroler, serta integrasi sensor."
    },
    {
      university: "SMK Negeri 2 Wonogiri",
      logo: "images/smk.png",
      major: "Teknik Mekatronika",
      year: "2019 - 2023 (4 Tahun)",
      description: "Menyelesaikan program pendidikan vokasi selama 4 tahun. Berfokus pada sistem kelistrikan, elektronika, otomasi industri, dan sistem kendali berbasis PLC. Memiliki pengetahuan dan keterampilan praktik dalam pengoperasian serta perawatan peralatan listrik dan elektronik, sistem pneumatik, sensor, mesin CNC, dan sistem robotika industri. Serta mempelajari penerapan Keselamatan dan Kesehatan Kerja (K3) di lingkungan industri."
    }
  ],
  experience: [
    {
      company: "PT Phapros Tbk, Semarang",
      logo: "images/Phapros.png",
      position: "Intern - Produksi Departemen Utility",
      year: "September - Desember 2025",
      type: "Magang Industri",
      description: "• Melaksanakan kegiatan audit energi pada sistem kelistrikan Gedung TTD dan Gedung TTSK.<br>• Melakukan pengukuran dan pemantauan konsumsi energi menggunakan alat ukur Kyoritsu dan perangkat lunak KEW.<br>• Melakukan evaluasi penggunaan energi listrik serta menyusun laporan hasil audit energi.<br>• Ikut serta merancang panel sistem boiler."
    },
    {
      company: "PT Altra Multi Sandang, Sragen",
      logo: "images/altra.png",
      position: "Intern - Operator Produksi",
      year: "September 2022 - Maret 2023",
      type: "Magang Industri",
      description: "• Mengoperasikan mesin rajut (knitting machine) dalam kegiatan produksi dengan sistem kerja bergiliran (shift).<br>• Melakukan pemeriksaan rutin terhadap kondisi mesin produksi.<br>• Memastikan proses produksi berjalan sesuai Standar Operasional Prosedur (SOP).<br>• Menjaga kualitas hasil produksi dan kelancaran proses operasional."
    }
  ],
  projects: [
    {
      title: "Tempat Sampah Pintar Berbasis Arduino Uno",
      year: "2025",
      fund: "Proyek Mahasiswa",
      partner: "Politeknik Negeri Semarang",
      role: "Pengembang Sistem Tertanam",
      description: "Merancang dan mengembangkan tempat sampah pintar berbasis Arduino Uno yang mengintegrasikan sensor ultrasonik dan aktuator servo. Sistem ini dapat membuka tutup tempat sampah secara otomatis ketika mendeteksi keberadaan pengguna serta memantau tingkat kepenuhan sampah untuk mendukung pengelolaan sampah yang lebih efisien.",
      image: "images/T4 sampah.png"
    },
    {
      title: "Celengan Pintar Berbasis IoT dengan Notifikasi Telegram",
      year: "2025",
      partner: "Politeknik Negeri Semarang",
      role: "Pengembang Sistem Tertanam",
      description: "Merancang dan mengembangkan celengan pintar berbasis Internet of Things (IoT) menggunakan mikrokontroler ESP32 dan sensor warna TCS3200. Sistem ini dapat mendeteksi uang kertas yang dimasukkan, mencatat data tabungan secara otomatis, serta mengirimkan notifikasi melalui Telegram secara real-time setiap kali uang dimasukkan.",
      image: "images/C.png"
    },
    {
      title: "Perancangan Panel Kontrol Boiler",
      year: "2025",
      fund: "Proyek Magang",
      partner: "PT Phapros Tbk, Semarang",
      role: "Magang Teknik Listrik",
      description: "Merancang panel kontrol boiler selama pelaksanaan magang di PT Phapros Tbk. Kegiatan meliputi pemilihan komponen kelistrikan, perancangan tata letak panel, pengawatan, serta integrasi sistem untuk mendukung pengoperasian boiler yang aman dan efisien.",
      image: "images/PANEL.png"
    },
    {
      title: "Sistem Pengeringan Ikan Asin Pintar Berbasis Arduino",
      year: "2025",
      fund: "Proyek Mahasiswa",
      partner: "Politeknik Negeri Semarang",
      role: "Pengembang Sistem Tertanam",
      description: "Merancang sistem pengeringan ikan asin pintar berbasis Arduino yang mengintegrasikan sensor suhu LM35, pemanas, dan kipas ventilasi. Mengembangkan antarmuka MATLAB GUI untuk pemantauan suhu, waktu pengeringan, status pemanas, dan pengoperasian kipas secara real-time.",
      image: "images/ASIN.png"
    },
    {
      title: "Inkubator Telur Puyuh Berbasis Arduino",
      year: "2025",
      fund: "Proyek Mahasiswa",
      partner: "Politeknik Negeri Semarang",
      role: "Pengembang Sistem Tertanam",
      description: "Merancang dan mengembangkan mesin penetas telur puyuh berbasis Arduino Uno yang dilengkapi dengan sensor suhu, sistem pemanas, dan layar LCD. Sistem ini memantau dan mengendalikan suhu penetasan secara otomatis untuk menjaga kondisi suhu yang sesuai selama proses penetasan telur.",
      image: "images/telur.png"
    },
    {
      title: "Sistem Pemantauan Ketinggian Air, Curah Hujan, dan Sedimen Sungai Berbasis IoT untuk Deteksi Dini Banjir",
      year: "2026",
      fund: "Proyek Akhir",
      partner: "Politeknik Negeri Semarang",
      role: "Pengembang Sistem Tertanam & Desainer Sistem IoT",
      description: "Merancang sistem pemantauan sungai berbasis IoT untuk deteksi dini banjir menggunakan ESP32 yang terintegrasi dengan sensor ultrasonik, rain gauge, dan load cell. Data pengukuran dikirim via protokol MQTT ke dashboard web SIMBAS untuk pemantauan real-time, analisis historis, dan notifikasi peringatan dini. Sistem ini juga dilengkapi mekanisme otomatis untuk pengambilan, pengeringan, dan pengukuran sampel sedimen.",
      image: "images/simbas.png"
    },
    {
      title: "Pemesinan dan Simulasi CNC",
      year: "2022",
      fund: "Proyek Akademik",
      partner: "SMK Negeri 2 Wonogiri",
      role: "Operator CNC",
      description: "Melaksanakan kegiatan pemesinan CNC, termasuk mengoperasikan dan menyimulasikan proses pembubutan untuk menghasilkan komponen dengan tingkat presisi tertentu. Mempelajari cara membaca gambar teknik, memahami parameter pemesinan, serta menyimulasikan jalur pergerakan pahat (toolpath) menggunakan perangkat lunak CNC/CAM. Memperoleh pengetahuan praktis mengenai pengoperasian mesin, penggunaan alat potong, dan proses manufaktur.",
      image: "images/cnc.png"
    },
    {
      title: "Sistem PLC dan Pneumatik",
      year: "2022",
      fund: "Proyek Akademik",
      partner: "SMK Negeri 2 Wonogiri",
      role: "Programmer PLC",
      description: "Melaksanakan praktik pemrograman PLC menggunakan Omron CP1E yang terintegrasi dengan komponen pneumatik, sensor, dan aktuator. Membuat program Ladder Diagram untuk mengendalikan pergerakan silinder pneumatik dan menjalankan operasi secara berurutan. Melakukan pengawatan kelistrikan, konfigurasi rangkaian pneumatik, serta pengujian fungsi sistem untuk memahami penerapan otomasi industri berbasis PLC.",
      image: "images/plc-pneumatic.png"
    },
    {
      title: "Troubleshooting Sistem Pneumatik",
      year: "2022",
      fund: "Pelatihan Praktis",
      partner: "SMK Negeri 2 Wonogiri",
      role: "Teknisi Troubleshooting Pneumatik",
      description: "Melakukan praktik pemecahan masalah pada sistem pneumatik dengan mengidentifikasi dan memperbaiki gangguan pada rangkaian pneumatik yang telah dirakit. Kegiatan ini meliputi penelusuran koneksi rangkaian, pemeriksaan komponen pneumatik, serta identifikasi kesalahan konfigurasi katup dan selang. Menyelesaikan proses pemecahan masalah dalam batas waktu 30 menit untuk mengembalikan sistem ke kondisi operasional normal. Kegiatan ini mengembangkan kemampuan pemecahan masalah, analisis, dan penanganan gangguan teknis.",
      image: "images/pneumatic-troubleshooting.png"
    },
    {
      title: "Sistem Otomasi PLC dan Pneumatik",
      year: "2022",
      fund: "Proyek Akademik",
      partner: "SMK Negeri 2 Wonogiri",
      role: "Programmer PLC & Pengembang Sistem Otomasi",
      description: "Mengembangkan dan menguji sistem otomasi industri terintegrasi yang menggabungkan pemrograman PLC dan sistem kendali pneumatik. Melakukan konfigurasi aktuator pneumatik, sensor, dan komponen kendali untuk menjalankan proses secara otomatis. Menerapkan logika kendali untuk mengoordinasikan pergerakan aktuator dan memastikan sistem beroperasi sesuai urutan yang telah dirancang. Memperoleh pengalaman praktis dalam bidang otomasi berbasis PLC, kendali pneumatik, dan integrasi sistem industri.",
      image: "images/plc-automation.png"
    }
  ]
};

/* ============ HELPERS ============ */
const $ = (id) => document.getElementById(id);
const setText = (id, v) => { const el = $(id); if (el) el.textContent = v; };
function container(id, label) {
  const el = $(id);
  if (!el) { console.error(`⛔ Kontainer #${id} (${label}) TIDAK ADA di index.html!`); return null; }
  return el;
}
const SOCIAL_ICONS = { GitHub: "fab fa-github", LinkedIn: "fab fa-linkedin-in", Instagram: "fab fa-instagram" };

const APP_FA_ICON = {
  "Microsoft Word":       "fas fa-file-word",
  "Microsoft Excel":      "fas fa-file-excel",
  "Microsoft PowerPoint": "fas fa-file-powerpoint",
  "Google Drive":         "fab fa-google-drive",
  "Canva":                "fas fa-palette",
  "Arduino IDE":          "fas fa-microchip",
  "Node-RED":             "fas fa-project-diagram",
  "Proteus":              "fas fa-microchip",
  "CX-Programmer":        "fas fa-plug",
  "CX-Designer":          "fas fa-pen-ruler",
  "Eagle":                "fas fa-draw-polygon",
  "EasyEDA":              "fas fa-cloud",
  "MATLAB":               "fas fa-square-root-variable",
  "Visual Studio Code":   "fas fa-code",
  "Tinkercad":            "fas fa-cube"
};

/* ============ RENDER: HERO ============ */
function renderHero() {
  const p = DATA.profile;
  setText("hero-greeting", p.greeting);
  setText("hero-name", p.name);
  setText("hero-program", p.program);
  setText("hero-campus", p.institution);
  const pic = $("profile-pic");
  if (pic) { pic.src = p.profileImage; pic.alt = "Foto Profil " + p.name; }
  const box = container("hero-social", "sosial hero");
  if (box) box.innerHTML = p.socialMedia.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener" title="${s.platform}"><i class="${SOCIAL_ICONS[s.platform] || "fas fa-link"}"></i></a>`).join("");
}

/* ============ RENDER: TENTANG ============ */
function renderAbout() {
  const p = DATA.profile;
  const ap = $("about-pic"); if (ap) { ap.src = p.aboutImage; ap.alt = "Foto " + p.name; }
  setText("about-desc-1", p.description);
  setText("about-desc-2", p.descriptionExtra);
  setText("info-nama", p.info.nama);
  setText("info-lahir", p.info.tanggalLahir);
  setText("info-lokasi", p.info.lokasi);
  setText("info-gelar", p.info.gelar);
  const cv = $("cv-download");
  if (cv) { cv.href = p.cv.file; cv.innerHTML = `<i class="${p.cv.icon}"></i> ${p.cv.text}`; }
}

/* ============ RENDER: KEAHLIAN ============ */
function renderSkills() {
  const grid = container("skills-grid", "Keahlian"); if (!grid) return;
  grid.innerHTML = DATA.profile.skills.map(s => `
    <div class="skill-card reveal">
      <div class="skill-top">
        <div class="skill-icon"><i class="${s.icon}"></i></div>
        <span class="skill-name">${s.name}</span>
        <span class="skill-percent" data-target="${s.percent}">0%</span>
      </div>
      <div class="skill-bar"><div class="skill-fill" data-width="${s.percent}"></div></div>
    </div>`).join("");
}

/* ============ RENDER: APLIKASI (AUTO-CARI FOLDER + EKSTENSI) ============ */
function renderApps() {
  const wrap = container("apps-container", "Aplikasi"); if (!wrap) return;

  const FOLDERS = ["images/apps/", "images/"];
  const EXTS    = [".png", ".jpg", ".jpeg", ".webp", ".svg"];

  const baseName = (s) => {
    const noDir = s.split("/").pop();
    return noDir.replace(/\.[a-z0-9]+$/i, "");
  };

  const candidates = (base) =>
    FOLDERS.flatMap(f => EXTS.map(e => f + base + e));

  wrap.innerHTML = DATA.apps.categories.map(c => `
    <div class="apps-category reveal">
      <div class="apps-category-title"><i class="${c.icon}"></i> ${c.category}</div><hr>
      <div class="apps-grid">
        ${c.apps.map(a => {
          const isFA = a.icon && (a.icon.startsWith("fas ") || a.icon.startsWith("fab "));
          const fallbackIcon = APP_FA_ICON[a.name] || "fas fa-cog";

          if (isFA) {
            return `
              <div class="app-tile">
                <i class="${a.icon}"></i>
                <span>${a.name}</span>
              </div>`;
          }

          return `
            <div class="app-tile">
              <img alt="${a.name}" style="display:none;"
                   data-base="${baseName(a.icon)}">
              <i class="${fallbackIcon}"></i>
              <span>${a.name}</span>
            </div>`;
        }).join("")}
      </div>
    </div>`).join("");

  wrap.querySelectorAll(".app-tile img").forEach(img => {
    const list = candidates(img.dataset.base);
    const icon = img.nextElementSibling;
    let i = 0;

    const tryNext = () => {
      if (i >= list.length) return;
      const probe = new Image();
      probe.onload  = () => { img.src = list[i]; img.style.display = "block"; icon.style.display = "none"; };
      probe.onerror = () => { i++; tryNext(); };
      probe.src = list[i];
    };
    tryNext();
  });
}

/* ============ RENDER: TIMELINE ============ */
function timelineHTML(items, titleKey, subKey) {
  return items.map(it => `
    <div class="timeline-item reveal">
      <div class="timeline-card">
        <div class="tl-header">
          <div class="tl-logo"><img src="${it.logo}" alt="${it[titleKey]}" onerror="this.style.display='none'"></div>
          <div><div class="tl-title">${it[titleKey]}</div><div class="tl-subtitle">${it[subKey]}</div></div>
        </div>
        <div class="tl-badges">
          <span class="tl-badge"><i class="fas fa-calendar"></i> ${it.year}</span>
          ${it.type ? `<span class="tl-badge"><i class="fas fa-briefcase"></i> ${it.type}</span>` : ""}
        </div>
        <p class="tl-desc">${it.description}</p>
      </div>
    </div>`).join("");
}

function renderExperience() { const el = container("experience-list", "Pengalaman"); if (el) el.innerHTML = timelineHTML(DATA.experience, "company", "position"); }
function renderEducation()  { const el = container("education-list", "Pendidikan");  if (el) el.innerHTML = timelineHTML(DATA.education, "university", "major"); }

/* ============ RENDER: SERTIFIKAT ============ */
function renderCertificates() {
  const grid = container("certificates-grid", "Sertifikat"); if (!grid) return;
  grid.innerHTML = DATA.certificates.map((c, i) => `
    <div class="certificate-card reveal">
      <div class="certificate-pdf-preview">
        <i class="fas fa-file-pdf pdf-icon"></i>
        <div class="certificate-overlay"><button class="view-cert-btn" data-index="${i}"><i class="fas fa-eye"></i> Lihat Sertifikat</button></div>
      </div>
      <div class="certificate-info">
        <h3>${c.title}</h3>
        <p class="issuer"><i class="fas fa-award"></i> ${c.issuer}</p>
        <p class="year"><i class="fas fa-calendar"></i> ${c.year}</p>
        <p class="description">${c.description}</p>
      </div>
    </div>`).join("");
}

/* ============ RENDER: PROYEK ============ */
function renderProjects() {
  const grid = container("projects-grid", "Proyek"); if (!grid) return;
  grid.innerHTML = DATA.projects.map(pr => `
    <div class="project-card reveal">
      <div class="project-image"><img src="${pr.image}" alt="${pr.title}" loading="lazy"></div>
      <div class="project-info">
        <h3>${pr.title}</h3>
        <div class="project-meta">
          <span><i class="fas fa-calendar"></i> ${pr.year}</span>
          ${pr.fund ? `<span><i class="fas fa-tag"></i> ${pr.fund}</span>` : ""}
          <span><i class="fas fa-building"></i> ${pr.partner}</span>
          <span><i class="fas fa-user-gear"></i> ${pr.role}</span>
        </div>
        <p>${pr.description}</p>
      </div>
    </div>`).join("");
  grid.querySelectorAll(".project-image img").forEach(img => img.addEventListener("error", () => {
    img.parentElement.innerHTML = `<div style="height:100%;display:flex;align-items:center;justify-content:center;background:var(--bg-soft)"><i class="fas fa-image" style="font-size:2.5rem;color:var(--primary-light)"></i></div>`;
  }));
}

/* ============ RENDER: KONTAK (INFO) ============ */
function renderContact() {
  const p = DATA.profile;
  const em = $("contact-email"); if (em) { em.textContent = p.email; em.href = "mailto:" + p.email; }
  const ph = $("contact-phone"); if (ph) { ph.textContent = p.phone; ph.href = "tel:" + p.phone.replace(/[^+\d]/g, ""); }
  setText("contact-location", p.info.lokasi);
  const box = container("contact-social", "sosial kontak");
  if (box) box.innerHTML = p.socialMedia.map(s =>
    `<a href="${s.url}" target="_blank" rel="noopener" title="${s.platform}"><i class="${SOCIAL_ICONS[s.platform] || "fas fa-link"}"></i></a>`).join("");
}

/* ============ FORM KONTAK ============ */
function setupContactForm() {
  const form = $("contactForm");
  if (!form) return;
  const status = $("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name    = $("cf-name").value.trim();
    const email   = $("cf-email").value.trim();
    const subject = $("cf-subject").value.trim();
    const message = $("cf-message").value.trim();

    if (!name || !email || !subject || !message) {
      status.textContent = "⚠️ Mohon isi semua kolom terlebih dahulu.";
      status.className = "form-status error";
      return;
    }
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk) {
      status.textContent = "⚠️ Format email tidak valid.";
      status.className = "form-status error";
      return;
    }

    const to      = DATA.profile.email;
    const mailSub = encodeURIComponent(`[Portofolio] ${subject}`);
    const mailBody = encodeURIComponent(
      `Nama   : ${name}\n` +
      `Email  : ${email}\n\n` +
      `Pesan:\n${message}`
    );
    window.location.href = `mailto:${to}?subject=${mailSub}&body=${mailBody}`;

    status.textContent = "✅ Terima kasih! Pesan kamu sedang disiapkan di aplikasi email.";
    status.className = "form-status success";
    form.reset();
    setTimeout(() => { status.textContent = ""; status.className = "form-status"; }, 5000);
  });
}

/* ============ MODAL SERTIFIKAT ============ */
function setupModal() {
  const modal = document.createElement("div");
  modal.className = "certificate-modal";
  modal.innerHTML = `
    <div class="pdf-modal-content">
      <button class="close-modal" aria-label="Tutup">&times;</button>
      <iframe title="Preview Sertifikat"></iframe>
      <div class="pdf-actions"><h3></h3>
        <a class="download-pdf-btn" download><i class="fas fa-download"></i> Unduh PDF</a></div>
    </div>`;
  document.body.appendChild(modal);
  const iframe = modal.querySelector("iframe"), title = modal.querySelector("h3"), dl = modal.querySelector(".download-pdf-btn");
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".view-cert-btn"); if (!btn) return;
    const c = DATA.certificates[+btn.dataset.index];
    iframe.src = c.certificatePdf; title.textContent = c.title; dl.href = c.certificatePdf;
    modal.style.display = "flex"; document.body.style.overflow = "hidden";
  });
  const close = () => { modal.style.display = "none"; iframe.src = ""; document.body.style.overflow = ""; };
  modal.querySelector(".close-modal").addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* ============ NAVBAR ============ */
function setupNavbar() {
  const navbar = $("navbar"), toggle = $("navToggle"), menu = $("navMenu");
  const links = document.querySelectorAll(".nav-link");
  if (toggle && menu) {
    toggle.addEventListener("click", () => menu.classList.toggle("open"));
    links.forEach(l => l.addEventListener("click", () => menu.classList.remove("open")));
  }
  const onScroll = () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
    let current = "beranda";
    document.querySelectorAll("main section").forEach(sec => { if (window.scrollY >= sec.offsetTop - 120) current = sec.id; });
    links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + current));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ============ ANIMASI ============ */
function animateCount(el) {
  const target = +el.dataset.target, dur = 1200, t0 = performance.now();
  const step = (t) => { const k = Math.min((t - t0) / dur, 1); el.textContent = Math.round(target * k) + "%"; if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      en.target.classList.add("in-view");
      en.target.querySelectorAll(".skill-fill").forEach(f => { f.style.width = f.dataset.width + "%"; });
      en.target.querySelectorAll(".skill-percent").forEach(animateCount);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => io.observe(el));
}

/* ============ INIT ============ */
document.addEventListener("DOMContentLoaded", () => {
  const steps = [
    ["Beranda", renderHero], ["Tentang", renderAbout], ["Keahlian", renderSkills],
    ["Aplikasi", renderApps], ["Pengalaman", renderExperience], ["Pendidikan", renderEducation],
    ["Sertifikat", renderCertificates], ["Proyek", renderProjects], ["Kontak", renderContact],
    ["Form Kontak", setupContactForm],
    ["Modal", setupModal], ["Navbar", setupNavbar], ["Animasi", setupReveal]
  ];
  steps.forEach(([name, fn]) => { try { fn(); } catch (e) { console.error(`⛔ Error di bagian [${name}]:`, e); } });
  const y = $("current-year"); if (y) y.textContent = new Date().getFullYear();
  console.log("%c ✅ Portfolio Bella Kirana dimuat", "color:#9d5b76;font-weight:bold;");
});