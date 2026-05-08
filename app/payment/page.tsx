import Link from "next/link";
import { getProductBySlug, formatRupiah } from "@/data/products";
import { Wrench } from "lucide-react";

type Props = {
  searchParams: Promise<{
    product?: string;
    email?: string;
  }>;
};

export default async function PaymentPage({ searchParams }: Props) {
  const params = await searchParams;
  const product = params.product ? getProductBySlug(params.product) : null;
  const email = params.email;

  return (
    <main className="min-h-screen bg-[#030504] text-white px-4 py-16 flex items-center">
      <div className="max-w-xl mx-auto w-full text-center rounded-[2rem] border border-yellow-500/30 bg-yellow-500/[0.06] p-8 md:p-10">
        <div className="w-20 h-20 rounded-full bg-yellow-500/10 border border-yellow-500/30 mx-auto flex items-center justify-center mb-6">
          <Wrench className="w-10 h-10 text-yellow-400" />
        </div>

        <h1 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
          Maaf, Payment Sedang Dalam Perbaikan
        </h1>

        <p className="text-gray-300 leading-relaxed mb-8">
          Halaman pembayaran sedang kami siapkan. Data checkout kamu sudah masuk ke halaman ini sebagai simulasi flow.
        </p>

        {product && (
          <div className="text-left rounded-2xl bg-black/40 border border-white/10 p-5 mb-6">
            <p className="text-gray-400 text-sm">Produk</p>
            <p className="font-black text-xl">{product.name}</p>
            <p className="text-green-400 font-black text-2xl mt-2">
              {formatRupiah(product.price)}
            </p>

            {email && (
              <>
                <p className="text-gray-400 text-sm mt-5">Email</p>
                <p className="font-bold">{email}</p>
              </>
            )}
          </div>
        )}

        <Link
          href="/"
          className="inline-flex justify-center bg-white text-black px-8 py-4 rounded-xl font-black uppercase hover:bg-green-500 transition"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}