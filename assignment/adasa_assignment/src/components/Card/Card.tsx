
import { Link } from "react-router";
import type { Post } from "../../data/data";
import { LuClock, LuCalendarDays, LuArrowLeft } from "react-icons/lu";

export default function Card(props: Post) {
  return (
    <Link
      to={`/blogdetails/${props.id}`}
      className="group block"
    >
      <article
        dir="rtl"
        className="flex flex-col md:flex-row min-h-[280px] overflow-hidden rounded-2xl border border-white/10 bg-[#161616] transition-all duration-300 hover:border-[#ED5D0E]/50"      >
        {/* Image */}
        <div  className="relative h-60 shrink-0 overflow-hidden md:h-auto md:w-[320px] lg:w-[380px]">
          <img
            src={props.image}
            alt="صورة المقال"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-6 lg:p-8">

          {/* Top Section */}
          <div>
            {/* Category + Read Time + Date */}
            <div className="mb-4 flex flex-wrap items-center gap-3 text-xs text-neutral-500">

              <span className="rounded-full border border-[#ED5D0E]/40 bg-[#ED5D0E]/10 px-3 py-1 font-medium text-[#ED5D0E]">
                {props.category}
              </span>

              <span className="inline-flex items-center gap-1">
                <LuClock size={14} />
                {props.readTime}
              </span>

              <span className="inline-flex items-center gap-1">
                <LuCalendarDays size={14} />
                {props.date}
              </span>

            </div>

            {/* Title */}
            <h3 className="mb-4 text-2xl font-bold leading-relaxed text-white transition-colors duration-300 group-hover:text-[#ED5D0E]">
              {props.title}
            </h3>

            {/* Description */}
            <p className="mb-5 text-sm leading-relaxed text-neutral-400">
              {props.excerpt}
            </p>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between gap-3">

            {/* Author */}
            <div className="flex items-center gap-3">

              <img
                src={props.author.avatar}
                alt="الكاتب"
                className="h-11 w-11 rounded-full border-2 border-white/10 object-cover"
              />

              <div className="leading-tight">
                <p className="text-sm font-bold text-white">
                  {props.author.name}
                </p>

                <p className="text-xs text-neutral-500">
                  {props.author.role}
                </p>
              </div>

            </div>

            {/* Read More */}
            <span className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#ED5D0E] transition-all duration-300 group-hover:gap-3">
              اقرأ المقال
              <LuArrowLeft size={17} />
            </span>

          </div>

        </div>
      </article>
    </Link>
  );
}
