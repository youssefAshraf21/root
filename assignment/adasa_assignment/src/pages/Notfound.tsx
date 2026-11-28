import { Link } from "react-router";
import { LuHouse, LuCamera } from "react-icons/lu";

export default function Notfound() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-[#0a0a0a] px-4 text-center">
      <div className="max-w-lg">
        <span className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#ED5D0E]/30 bg-[#ED5D0E]/10 text-[#ED5D0E]">
          <LuCamera size={28} />
        </span>

        <h1 className="mb-2 text-8xl font-extrabold text-[#ED5D0E] sm:text-9xl">
          404
        </h1>

        <h2 className="mb-3 text-2xl font-bold text-white sm:text-3xl">
          الصفحة غير موجودة
        </h2>

        <p className="mb-8 text-sm leading-relaxed text-neutral-400 sm:text-base">
          يبدو أن اللقطة التي تبحث عنها خارج الإطار. ربما تم حذف الصفحة أو أن
          الرابط غير صحيح.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 rounded-lg bg-[#ED5D0E] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#ff7a2b]"
          >
            <LuHouse size={16} />
            العودة للرئيسية
          </Link>
          <Link
            to="/blog"
            className="rounded-lg border border-white/10 px-6 py-3 text-sm font-bold text-neutral-300 transition hover:border-[#ED5D0E] hover:text-[#ED5D0E]"
          >
            تصفح المقالات
          </Link>
        </div>
      </div>
    </section>
  );
}