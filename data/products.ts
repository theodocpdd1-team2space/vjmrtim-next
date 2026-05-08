export const products = [
  {
    slug: "visual-library-3-tera",
    name: "Visual Library 3 Tera",
    shortDescription:
      "Paket komplit visual konser, wedding, live music, EDM, Nailong, dan berbagai aset DXV3 siap pakai.",
    description:
      "Visual Library 3 Tera adalah paket aset visual premium untuk VJ, operator LED, vendor event, wedding, konser, live music, dan kebutuhan panggung profesional. File disiapkan agar mudah digunakan di Resolume dan cocok untuk workflow event.",
    price: 79000,
    normalPrice: 3500000,
    badge: "Sisa 5 Diskon",
    features: [
      "Ribuan visual siap pakai",
      "Format DXV3 lebih ringan untuk Resolume",
      "Cocok untuk wedding, konser, live music, EDM",
      "Akses download via Google Drive",
      "Bisa dipakai untuk project komersial",
    ],
  },
  {
    slug: "bundle-plugin-resolume",
    name: "Bundle Plugin Resolume",
    shortDescription:
      "Koleksi plugin dan efek khusus untuk membuat visual Resolume lebih hidup.",
    description:
      "Bundle Plugin Resolume berisi kumpulan efek tambahan untuk membantu VJ membuat visual lebih agresif, dinamis, dan profesional.",
    price: 20000,
    normalPrice: null,
    badge: "Mulai Dari",
    features: [
      "Cocok untuk eksperimen visual",
      "Bisa dipakai untuk live performance",
      "Workflow lebih cepat",
      "Pilihan beli satuan atau bundle",
    ],
  },
  {
    slug: "remote-resolume",
    name: "Remote Resolume",
    shortDescription:
      "Kontrol Resolume via HP atau tablet agar workflow terlihat lebih pro.",
    description:
      "Remote Resolume membantu operator mengontrol visual dari perangkat mobile sehingga lebih fleksibel ketika event berlangsung.",
    price: 10000,
    normalPrice: null,
    badge: "Murah",
    features: [
      "Kontrol via HP atau tablet",
      "Workflow lebih fleksibel",
      "Cocok untuk pemula dan operator event",
    ],
  },
  {
    slug: "slice-refiner",
    name: "Plugin Slice Refiner",
    shortDescription:
      "Plugin untuk membantu mapping LED lebih detail, tajam, dan presisi.",
    description:
      "Slice Refiner cocok untuk kebutuhan mapping LED custom, bentuk stage tidak biasa, dan workflow visual yang butuh presisi tinggi.",
    price: 125000,
    normalPrice: null,
    badge: "Best Seller",
    features: [
      "Membantu mapping LED",
      "Cocok untuk layout tidak biasa",
      "Lebih presisi saat live event",
    ],
  },
  {
    slug: "border-techno-40",
    name: "Border Techno Isi 40",
    shortDescription:
      "40 aset border video loop transparan dan foto resolusi tinggi.",
    description:
      "Border Techno berisi aset frame LED bernuansa hi-tech, sci-fi, futuristic, dan cocok untuk thumbnail maupun visual panggung.",
    price: 25000,
    normalPrice: null,
    badge: "New",
    features: [
      "40 aset border",
      "Video loop transparan",
      "Foto resolusi tinggi",
      "Cocok untuk LED frame dan konten visual",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}