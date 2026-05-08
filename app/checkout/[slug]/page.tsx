import { notFound } from "next/navigation";
import { getProductBySlug, formatRupiah } from "@/data/products";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CheckoutPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#030504] text-white px-4 py-16 flex items-center">
      <div className="max-w-xl mx-auto w-full rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-10">
        <p className="text-green-400 font-black uppercase text-xs tracking-widest mb-3">
          Checkout
        </p>

        <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
          Isi Email Kamu
        </h1>

        <p className="text-gray-400 mb-8 leading-relaxed">
          Email ini nanti dipakai untuk menerima link download produk setelah pembayaran berhasil.
        </p>

        <div className="rounded-2xl bg-black/40 border border-white/10 p-5 mb-8">
          <p className="text-gray-400 text-sm mb-1">Produk</p>
          <p className="font-black text-xl">{product.name}</p>
          <p className="text-green-400 font-black text-2xl mt-2">
            {formatRupiah(product.price)}
          </p>
        </div>

        <form action="/payment" method="GET" className="space-y-5">
          <input type="hidden" name="product" value={product.slug} />

          <div>
            <label className="block text-sm font-bold text-gray-300 mb-2">
              Email aktif
            </label>
            <input
              type="email"
              name="email"
              required
              placeholder="contoh@email.com"
              className="w-full rounded-xl bg-black/60 border border-white/10 px-5 py-4 text-white outline-none focus:border-green-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-500 text-black py-5 rounded-2xl font-black uppercase text-lg hover:scale-105 transition shadow-[0_0_30px_rgba(16,185,129,0.45)]"
          >
            Lanjut ke Payment
          </button>
        </form>
      </div>
    </main>
  );
}