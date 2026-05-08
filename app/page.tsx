import Link from "next/link";
import { products, formatRupiah } from "@/data/products";
import { Zap, HardDrive, Blocks, MonitorPlay } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#030504] text-white overflow-hidden">
      <section className="relative px-4 py-24 md:py-32 text-center border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.25),transparent_45%)]" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/40 text-green-400 text-xs font-black uppercase tracking-widest mb-6">
            <Zap className="w-4 h-4" />
            Resolume Arena Ready
          </div>

          <h1 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter leading-none mb-6">
            Koleksi <span className="text-green-400">3 Terabyte</span>
            <br />
            Visual Terlengkap
          </h1>

          <p className="max-w-3xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
            Gak perlu capek cari aset. Kebutuhan konser, wedding, live music,
            sampai visual event profesional tersedia dalam satu katalog.
          </p>

          <Link
            href="#produk"
            className="inline-flex items-center gap-3 bg-green-500 text-black px-8 py-5 rounded-2xl font-black uppercase text-lg shadow-[0_0_30px_rgba(16,185,129,0.5)] hover:scale-105 transition"
          >
            Cek Katalog Produk
            <Zap className="w-5 h-5" />
          </Link>
        </div>
      </section>

      <section className="px-4 py-20 bg-[#080B09]">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <HardDrive className="w-10 h-10 text-green-400 mb-4" />
              <h3 className="font-black text-xl uppercase mb-2">DXV3 Friendly</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Format visual lebih ringan untuk workflow Resolume dibanding MP4 biasa.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <MonitorPlay className="w-10 h-10 text-green-400 mb-4" />
              <h3 className="font-black text-xl uppercase mb-2">Siap Event</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Cocok untuk wedding, konser, live music, corporate, dan stage LED.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <Blocks className="w-10 h-10 text-green-400 mb-4" />
              <h3 className="font-black text-xl uppercase mb-2">Banyak Pilihan</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Produk bisa ditambah, diedit, dan diarahkan ke halaman detail masing-masing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="produk" className="px-4 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter">
              Pilih <span className="text-green-400">Produk</span>
            </h2>
            <p className="text-gray-400 mt-3">
              Klik produk untuk melihat penjelasan dan lanjut isi email.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group rounded-3xl border border-white/10 bg-white/[0.03] p-8 hover:border-green-500 hover:-translate-y-2 transition-all"
              >
                <div className="mb-6 inline-flex px-3 py-1 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-black uppercase">
                  {product.badge}
                </div>

                <h3 className="text-2xl font-black uppercase italic mb-3 group-hover:text-green-400 transition">
                  {product.name}
                </h3>

                <p className="text-gray-400 text-sm leading-relaxed mb-8">
                  {product.shortDescription}
                </p>

                <div className="border-t border-white/10 pt-6">
                  {product.normalPrice && (
                    <p className="text-sm text-gray-500 line-through mb-1">
                      {formatRupiah(product.normalPrice)}
                    </p>
                  )}

                  <p className="text-3xl font-black text-white mb-5">
                    {formatRupiah(product.price)}
                  </p>

                  <div className="bg-white text-black text-center rounded-xl py-4 font-black uppercase text-sm group-hover:bg-green-500 transition">
                    Lihat Detail
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}