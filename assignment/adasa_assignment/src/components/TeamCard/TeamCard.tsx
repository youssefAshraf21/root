import { FaGithub, FaLinkedinIn, FaXTwitter } from 'react-icons/fa6'
import { LuCheck } from 'react-icons/lu'

type teamCardProps = {
    name: string;
    role: string;
    image: string
}

export default function TeamCard({name, image , role}: teamCardProps) {
  return (
    <>
      <div className="group mx-auto w-full max-w-sm rounded-3xl border border-white/10 bg-[#161616] px-6 py-10 text-center hover:border-orange-500 transition-all duration-300">
      {/* Avatar */}
      <div className="relative mx-auto mb-6 h-28 w-28">
        <img
          src={image}
          alt=""
          className="h-full w-full rounded-full object-cover ring-4 ring-[#2a2a2a] transition duration-300 group-hover:ring-[#ED5D0E]"
        />
        <span className="absolute bottom-0 right-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#ED5D0E] text-white ring-4 ring-[#161616]">
          <LuCheck size={14} />
        </span>
      </div>

      {/* Name + role */}
      <h3 className="mb-1 text-xl font-bold text-white">{name}</h3>
      <p className="mb-6 text-sm text-[#ED5D0E]">{role}</p>

      {/* Social icons */}
      <div className="flex items-center justify-center gap-3">
        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#262626] text-neutral-400 transition hover:text-[#ED5D0E]">
          <FaLinkedinIn size={16} />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#262626] text-neutral-400 transition hover:text-[#ED5D0E]">
          <FaGithub size={16} />
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#262626] text-neutral-400 transition hover:text-[#ED5D0E]">
          <FaXTwitter size={16} />
        </button>
      </div>
    </div>
    </>
  )
}
