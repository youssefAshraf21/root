import type { IconType } from "react-icons";

type RatecardProps = {
  icon: IconType;
  title: string;
  text: string;
};

export default function Ratecard({ icon: Icon, title, text }: RatecardProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-[#161616] px-4 py-8 text-center transition duration-300 hover:-translate-y-1 hover:border-[#ED5D0E]/50 hover:bg-orange-500/10">
      <Icon size={30} className="text-[#ED5D0E]" />
      <h3 className="text-base font-bold text-white">{title}</h3>
      <p className="text-xs text-neutral-400">{text}</p>
    </div>
  );
}