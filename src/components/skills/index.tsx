import s from "@/styles/skills.module.css";
import { ScrollContext } from "@/utils/scroll-observer";
import { useContext, useRef } from "react";
import { site } from "@/content/site";

const opacityForBlock = (sectionProgress: number, blockNo: number) => {
  const progress = sectionProgress - blockNo;
  if (progress >= 0 && progress < 1) return 1;
  return 0.2;
};

const Skills: React.FC = () => {
  const { scrollY } = useContext(ScrollContext);
  const refContainer = useRef<HTMLDivElement>(null);
  const numOfPages = site.skills.length;
  let progress = 0;
  const { current: elContainer } = refContainer;
  if (elContainer) {
    const { clientHeight, offsetTop } = elContainer;
    const screenH = window.innerHeight;
    const halfH = screenH / 2;
    const percentY =
      Math.min(
        clientHeight + halfH,
        Math.max(-screenH, scrollY - offsetTop) + halfH
      ) / clientHeight;
    progress = Math.min(
      numOfPages - 0.5,
      Math.max(0.5, percentY * numOfPages)
    );
  }

  return (
    <div ref={refContainer} className="bg-black text-white">
      <div className="min-h-screen max-w-5xl mx-auto px-10 lg:px-20 py-24 md:py-28 lg:py-36 flex flex-col justify-center items-center text-3xl md:text-5xl lg:text-6xl tracking-tight font-semibold">
        <div className="leading-relaxed">
          {site.skills.map((text, index) => (
            <span
              key={index}
              className={`${s.skillText} ${index < site.skills.length - 1 ? "inline-block after:content-['_']" : "inline-block"}`}
              style={{ opacity: opacityForBlock(progress, index) }}
            >
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
