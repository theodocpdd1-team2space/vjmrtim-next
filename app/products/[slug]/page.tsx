import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, formatRupiah } from "@/data/products";
import { CheckCircle, ArrowLeft, Zap } from "lucide-react";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#030504] text-white px-4 py-10">
      <div className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-green-400 mb-10 text-sm font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke katalog
        </Link>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          <section className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-10">
            <div className="inline-flex px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 text-xs font-black uppercase mb-6">
              {product.badge}
            </div>

            <h1 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-6">
              {product.name}
            </h1>

            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="space-y-4">
              {product.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                  <p className="text-gray-300">{feature}</p>
                </div>
              ))}
            </div>
          </section>

          <aside className="rounded-[2rem] border border-green-500/30 bg-green-500/[0.06] p-8 md:p-10 sticky top-8">
            <p className="text-gray-400 font-bold uppercase text-xs tracking-widest mb-2">
              Harga Produk
            </p>

            {product.normalPrice && (
              <p className="text-gray-500 line-through text-lg">
                {formatRupiah(product.normalPrice)}
              </p>
            )}

            <p className="text-5xl font-black text-white mb-8">
              {formatRupiah(product.price)}
            </p>

            <Link
              href={`/checkout/${product.slug}`}
              className="w-full flex items-center justify-center gap-3 bg-green-500 text-black py-5 rounded-2xl font-black uppercase text-lg hover:scale-105 transition shadow-[0_0_30px_rgba(16,185,129,0.45)]"
            >
              Lanjut Isi Email
              <Zap className="w-5 h-5" />
            </Link>

            <p className="text-gray-500 text-xs leading-relaxed mt-5 text-center">
              Setelah sistem payment aktif, link download akan dikirim otomatis ke email pembeli.
            </p>
          </aside>
        </div>
      </div>
    </main>
  );
}