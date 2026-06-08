import s from "@/styles/skills.module.css";
import { ScrollContext } from "@/utils/scroll-observer";
import { getSectionScrollPercent } from "@/utils/scroll-progress";
import { useContext, useLayoutEffect, useRef, useState } from "react";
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
  const [progress, setProgress] = useState(0);

  useLayoutEffect(() => {
    const el = refContainer.current;
    if (!el) return;
    const percentY = getSectionScrollPercent(
      scrollY,
      el.clientHeight,
      el.offsetTop,
    );
    setProgress(
      Math.min(numOfPages - 0.5, Math.max(0.5, percentY * numOfPages)),
    );
  }, [scrollY, numOfPages]);

  return (
    <div ref={refContainer} className="bg-black text-white">
      <div className="min-h-screen max-w-5xl mx-auto px-10 lg:px-20 py-24 md:py-28 lg:py-36 flex flex-col justify-center items-center">
        <div className="w-full space-y-10 md:space-y-12">
          {site.skills.map((skill, index) => (
            <div
              key={skill.title}
              className={`${s.skillText} tracking-tight`}
              style={{ opacity: opacityForBlock(progress, index) }}
            >
              <p className="text-3xl md:text-5xl lg:text-6xl font-semibold leading-snug">
                {skill.title}
              </p>
              <p className="mt-3 text-xl md:text-2xl lg:text-3xl font-normal text-zinc-400 leading-relaxed">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;
