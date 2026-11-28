


type Props = {
  name: string;
  active: boolean;
  onClick: () => void;
};

export default function CategoryPadge({ name, active, onClick }: Props) {
  


  return (

    <>
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
          <button
          onClick={onClick}

          className={`rounded-xl border px-5 py-2 text-sm font-medium transition duration-300 ${
        active
          ? "bg-[#ff7a2b] border-[#ff7a2b] text-white"
          : "bg-[#161616] border-[#242424] text-[#9b9b9b] hover:border-[#ff7a2b]"
          }`}
          >
            {name}
          </button>
        </div>
    </>
  );
}