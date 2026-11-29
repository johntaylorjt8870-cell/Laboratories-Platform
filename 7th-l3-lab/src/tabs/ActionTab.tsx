import { useState } from "react";
import { Repeat, Magnet, Wind, Snowflake, Rocket } from "lucide-react";
import { Card, SectionTitle, Definition, Callout, Check, Btn } from "../components/ui";
import { M } from "../components/Math";
import Magnets from "./action/Magnets";
import Balloon from "./action/Balloon";
import Skaters from "./action/Skaters";
import Gallery from "./action/Gallery";
import type { TabProps } from "./IntroTab";

const SCENES = [
  { id: "magnets", t: "مغناطيسان", icon: <Magnet size={16} /> },
  { id: "balloon", t: "البالون على سلك", icon: <Wind size={16} /> },
  { id: "skaters", t: "متزلجان على الجليد", icon: <Snowflake size={16} /> },
  { id: "gallery", t: "من الحياة", icon: <Rocket size={16} /> },
] as const;

export default function ActionTab({ go }: TabProps) {
  const [scene, setScene] = useState<(typeof SCENES)[number]["id"]>("magnets");
  return (
    <div className="space-y-6">
      <Card className="p-5 md:p-7">
        <SectionTitle number="5" title="مبدأ الفعل وردّ الفعل" sub="ص 35–36 من الكتاب" />
        <div className="grid gap-4 lg:grid-cols-2">
          <Definition title="مبدأ الفعل وردّ الفعل">
            لكل <b>فعل</b> ردّ فعل: يُطبَّق عليه <b>الحامل</b> نفسه، ويعاكسه <b>جهةً</b>، ويساويه <b>شدّةً</b>.
          </Definition>
          <div className="rounded-2xl bg-leaf-800 text-leaf-50 p-5">
            <div className="text-xs text-leaf-300 mb-1">بالرموز</div>
            <div className="text-sm mb-2">إذا أثّر الجسم A في الجسم B بقوة، فإن B يؤثر في A بقوة:</div>
            <div className="bg-white/10 rounded-xl p-3 text-center text-2xl">
              <M tex="\vec{F}_{BA} = -\,\vec{F}_{AB}" />
            </div>
            <div className="text-sm text-leaf-200 mt-2">الإشارة السالبة تعني «العكس في الجهة»، والشدّتان متساويتان: <M tex="F_{BA} = F_{AB}" /></div>
          </div>
        </div>
        <div className="mt-4">
          <Callout tone="warn" title="القاعدة الذهبية">
            قوتا الفعل وردّ الفعل <b>لا تؤثران في الجسم نفسه</b>، لذلك لا تلغي إحداهما الأخرى. كلُّ قوة تؤثر في جسم مختلف. (أمّا القوتان المتعاكستان مباشرة فتؤثران في جسم واحد.)
          </Callout>
        </div>
      </Card>

      <Card className="p-5 md:p-7">
        <SectionTitle icon={<Repeat />} title="مختبر الفعل وردّ الفعل" sub="اختر تجربة وجرّبها بنفسك" />
        <div className="flex flex-wrap gap-2 mb-5">
          {SCENES.map((s) => (
            <Btn key={s.id} variant="soft" active={scene === s.id} onClick={() => setScene(s.id)}>
              {s.icon}
              {s.t}
            </Btn>
          ))}
        </div>
        {scene === "magnets" && <Magnets />}
        {scene === "balloon" && <Balloon />}
        {scene === "skaters" && <Skaters />}
        {scene === "gallery" && <Gallery />}
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Check
          question={<>تجذب الأرض كتاباً نحو الأسفل (قوة الجاذبية). ما ردّ الفعل على هذه القوة؟</>}
          options={["الطاولة تدفع الكتاب نحو الأعلى", "الكتاب يجذب الأرض نحو الأعلى", "الكتاب يضغط على الطاولة نحو الأسفل"]}
          correct={1}
          explain="ردّ الفعل يؤثر في الجسم الآخر في التفاعل: الأرض تؤثر في الكتاب، فالكتاب يؤثر في الأرض بقوة مساوية ومعاكسة. أمّا دفع الطاولة فهو قوة أخرى تؤثر في الكتاب نفسه."
        />
        <Check
          question={<>عندما تدفع حائطاً بيدك بقوة <M tex="50\,\mathrm{N}" />، فإن الحائط يدفع يدك بقوة:</>}
          options={[<M key="a" tex="0\,\mathrm{N}" />, <M key="b" tex="50\,\mathrm{N}" />, <M key="c" tex="100\,\mathrm{N}" />]}
          correct={1}
          explain="الفعل وردّ الفعل متساويان في الشدّة دائماً، حتى لو كان الحائط لا يتحرك."
        />
        <Check
          question="لماذا يتحرك المتزلج الخفيف أكثر من الثقيل عندما يدفع أحدهما الآخر على الجليد؟"
          options={["لأن القوة المؤثرة فيه أكبر", "لأن القوتين متساويتان لكن كتلته أصغر", "لأن ردّ الفعل أقوى من الفعل"]}
          correct={1}
          explain="القوتان متساويتان تماماً، لكن القوة نفسها تُحدث تغيراً أكبر في حركة الجسم الأخفّ."
        />
        <Check
          question="أي مما يلي مثال على الفعل وردّ الفعل؟"
          options={["الكتاب على الطاولة: الوزن والدعم", "الصاروخ والغازات المنطلقة منه", "قوتان تشدّان صندوقاً من جهتين"]}
          correct={1}
          explain="في الصاروخ: الصاروخ يدفع الغازات والغازات تدفع الصاروخ، فهما جسمان مختلفان. أما الخيارات الأخرى فالقوتان فيها تؤثران في جسم واحد."
        />
      </div>

      <Callout tone="fact" title="إثراء: قانون نيوتن الثالث">
        اكتشف إسحاق نيوتن هذا المبدأ وسمّاه «القانون الثالث للحركة». ويمكن ملاحظته حولنا في كل مكان: عندما تقفز من قارب صغير يتحرك القارب للخلف، وعندما ترتدّ البندقية عند إطلاق الرصاصة، وعندما يطير الحبّار في الماء بدفع الماء خلفه.
        <div className="mt-3 flex gap-2 flex-wrap">
          <Btn onClick={() => go("algebra")}>التالي: المحصّلة الجبرية</Btn>
        </div>
      </Callout>
    </div>
  );
}
