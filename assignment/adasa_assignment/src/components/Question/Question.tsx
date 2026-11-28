import { LuMail } from "react-icons/lu";
import { Link } from "react-router";

export default function Question() {
  return (
    <>
      <section className="w-full bg-gradient-to-br from-[#f94d00] via-[#ff6a00] to-[#eab308]  sm:py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl">
          لديك أسئلة؟ دعنا نتحدث!
        </h2>

        <p className="mb-8 text-sm leading-relaxed text-white/90 sm:text-base">
          نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو
          تريد فقط إلقاء التحية، لا تتردد في التواصل.
        </p>

        <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/contact"
            className="flex items-center justify-center gap-2 rounded-xl bg-[#0a0a0a] px-6 py-4 text-sm font-bold text-white transition hover:bg-black/80"
          >
            <LuMail size={16} />
            تواصل معنا
          </Link>

          <Link
            to="/blog"
            className="rounded-xl border border-white/40 px-6 py-4 text-sm font-bold text-white transition hover:bg-white/10"
          >
            تصفح المقالات
          </Link>
        </div>
      </div>
    </section>
    </>
  )
}
