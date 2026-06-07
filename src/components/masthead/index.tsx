import Image from "next/image";
import { useRef, useContext, useState, useCallback, useLayoutEffect } from "react";
import { ScrollContext } from "@/utils/scroll-observer";
import { site } from "@/content/site";
import HeroBackground from "./hero-background";

const Masthead: React.FC = () => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const refContainer = useRef<HTMLDivElement>(null);
  const { scrollY } = useContext(ScrollContext);

  useLayoutEffect(() => {
    const el = refContainer.current;
    if (!el) return;
    setProgress(Math.min(1, scrollY / el.clientHeight));
  }, [scrollY]);

  const handleImageLoaded = useCallback(() => {
    setImageLoaded(true);
  }, []);

  return (
    <div
      ref={refContainer}
      className="relative min-h-screen flex flex-col items-center justify-center sticky top-0 -z-10 overflow-hidden"
      style={{
        transform: `translateY(-${progress * 20}vh)`,
      }}
    >
      <HeroBackground />
      <div
        className={`grow-0 pt-10 transition-opacity duration-1000 ${
          imageLoaded ? "opacity-95" : "opacity-0 -translate-y-10"
        }`}
      >
        <Image
          src="/assets/logo.svg"
          alt={site.company.shortName}
          width={128 / 3}
          height={114 / 3}
        />
      </div>
      <div className="p-12 font-bold z-10 text-white drop-shadow-[0_5px_3px_rgba(0,0,0,0.4)] text-center flex-1 flex items-center justify-center flex-col">
        <h1 className="mb-6 text-4xl xl:text-5xl">{site.masthead.title}</h1>
        <h2 className="mb-2 text-2xl xl:text-3xl tracking-tight font-normal leading-relaxed inline-block translate-x-4">
          <span>{site.masthead.slogan[0]}</span>{" "}
          <span>{site.masthead.slogan[1]}</span>
        </h2>
      </div>
      <div
        className={`opacity-95 grow-0 pb-20 md:pd-10 transition-all duration-1000 ${
          imageLoaded ? "opacity-95" : "opacity-0 -translate-y-10"
        }`}
      >
        <Image
          src="/assets/arrow-down.svg"
          alt="向下滚动"
          width={188 / 3}
          height={105 / 3}
          onLoad={handleImageLoaded}
        />
      </div>
    </div>
  );
};

export default Masthead;
