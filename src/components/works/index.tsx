import { TileBackground, TileWrapper, TileContent, Tile } from "./title";
import {
  WorkBackground,
  WorkContainer,
  WorkLeft,
  WorkRight,
} from "./work";
import { site } from "@/content/site";
import WorkDeviceMock from "./work-device-mock";

const Works: React.FC = () => (
  <TileWrapper numOfPages={site.works.length}>
    <TileBackground>
      <WorkBackground />
    </TileBackground>
    <TileContent>
      {site.works.map((work, page) => (
        <Tile
          key={work.title}
          page={page}
          renderContent={({ progress }) => (
            <WorkContainer>
              <WorkLeft progress={progress}>
                <div className="text-2xl md:text-3xl mb-4">{work.lead}</div>
                <div className="text-3xl md:text-4xl font-semibold tracking-tight leading-snug">
                  {work.title}
                </div>
                <p className="mt-6 text-lg md:text-xl text-zinc-500 font-normal max-w-md leading-relaxed">
                  {work.summary}
                </p>
              </WorkLeft>
              <WorkRight progress={progress}>
                <WorkDeviceMock screenSrc={work.image} alt={work.imageAlt} />
              </WorkRight>
            </WorkContainer>
          )}
        />
      ))}
    </TileContent>
  </TileWrapper>
);

export default Works;
