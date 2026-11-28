import Heropage from "../components/Heropage/Heropage";
import Padge from "../components/Padge/Padge";
import Ratecard from "../components/Ratecard/Ratecard";
import { Gi3dStairs } from "react-icons/gi";
import { LuLightbulb, LuShieldCheck, LuUsers } from "react-icons/lu";
import { data } from '../data/data';
import TeamCard from "../components/TeamCard/TeamCard";
import Question from "../components/Question/Question";


const valueOfRate = [
  { icon: Gi3dStairs, title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: LuUsers, title: "المجتمع", text: "نبني مجتمعاً من المصورين المبدعين" },
  { icon: LuLightbulb, title: "الإبداع", text: "أفكار جديدة تلهمك في كل لقطة" },
  { icon: LuShieldCheck, title: "الموثوقية", text: "معلومات دقيقة يمكنك الاعتماد عليها" },
]
export default function About() {
  return (
    <>

    <Heropage 
      badge="من نحن"
      title={
        <>
          مهمتنا هي <span className="gradient-text">الإعلام والإلهام</span>
        </>
      }
      subtitle="مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة."
      stats={[
        { icon: "fa-solid fa-newspaper", value: "+2مليون", label: "قارئ شهرياً" },
        { icon: "fa-solid fa-users", value: "+500", label: "مقالة منشورة" },
        { icon: "fa-solid fa-folder-open", value: "+50", label: "كاتب خبير" },
        { icon: "fa-solid fa-pen-nib", value: "+15", label: "تصنيف" },
      ]}
    />

      <section className="w-full border-y border-white/10 bg-[#111111] py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12 text-center">
            <h2 className="mb-3 flex items-center justify-center gap-3 text-3xl font-bold text-white sm:text-4xl">
              <span className="h-8 w-1 rounded-full bg-[#ED5D0E]" />
              قيمنا
              <span className="h-8 w-1 rounded-full bg-[#ED5D0E]" />
            </h2>
            <p className="text-sm text-neutral-400 sm:text-base">
              المبادئ التي توجه كل ما نقوم بإنشائه
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {valueOfRate.map((p) => (
              <Ratecard key={p.title} {...p} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black py-20">
            <div className="flex flex-col justify-center items-center space-y-4">
              <Padge text="فريقنا"/>
              <h2 className="font-bold text-4xl">تعرف على كتابنا</h2>
              <p className="text-gray-400 text-lg">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
            </div>
            <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 mt-10">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {data.posts.map((post) => (
                  <TeamCard
                    key={post.id}
                    name={post.author.name}
                    image={post.author.avatar}
                    role={post.author.role}
                  />
                ))}
              </div>
            </div>
      </section>

        <Question />
    </>
  )
}
