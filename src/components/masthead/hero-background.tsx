import styles from "@/styles/masthead.module.css";

type Star = {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
};

type Meteor = {
  x: number;
  y: number;
  delay: number;
  duration: number;
  /** Screen-space travel angle: 0 = right, 90 = down */
  travelDeg: number;
  distance: number;
  length: number;
};

function createSeededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function generateStars(count: number): Star[] {
  const random = createSeededRandom(20260607);
  const stars: Star[] = [];

  for (let i = 0; i < count; i += 1) {
    stars.push({
      x: random() * 100,
      y: random() * 46,
      size: 0.8 + random() * 2.8,
      delay: random() * 6,
      duration: 3 + random() * 5,
    });
  }

  return stars;
}

function meteorMotion(meteor: Meteor): { dx: number; dy: number } {
  const rad = (meteor.travelDeg * Math.PI) / 180;
  return {
    dx: Math.cos(rad) * meteor.distance,
    dy: Math.sin(rad) * meteor.distance,
  };
}

const STARS = generateStars(48);

const METEORS: Meteor[] = [
  { x: 78, y: 8, delay: 0, duration: 14, travelDeg: 135, distance: 160, length: 100 },
  { x: 18, y: 12, delay: 4, duration: 16, travelDeg: 55, distance: 150, length: 90 },
  { x: 62, y: 5, delay: 8, duration: 13, travelDeg: 118, distance: 170, length: 105 },
  { x: 42, y: 10, delay: 2, duration: 15, travelDeg: 68, distance: 140, length: 95 },
  { x: 88, y: 7, delay: 6, duration: 17, travelDeg: 128, distance: 155, length: 92 },
  { x: 30, y: 6, delay: 10, duration: 14, travelDeg: 62, distance: 145, length: 88 },
];

const HeroBackground: React.FC = () => {
  return (
    <div className={styles.heroBackground} aria-hidden="true">
      <div className={styles.sky} />

      <div className={styles.starsLayer}>
        {STARS.map((star, index) => (
          <span
            key={`star-${index}`}
            className={styles.star}
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
              animationDuration: `${star.duration}s`,
            }}
          />
        ))}

        {METEORS.map((meteor, index) => {
          const { dx, dy } = meteorMotion(meteor);

          return (
            <span
              key={`meteor-${index}`}
              className={styles.meteorTrack}
              style={
                {
                  left: `${meteor.x}%`,
                  top: `${meteor.y}%`,
                  "--dx": `${dx}px`,
                  "--dy": `${dy}px`,
                  animationDelay: `${meteor.delay}s`,
                  animationDuration: `${meteor.duration}s`,
                } as React.CSSProperties
              }
            >
              <span
                className={styles.meteorStreak}
                style={
                  {
                    width: meteor.length,
                    "--travel": `${meteor.travelDeg}deg`,
                  } as React.CSSProperties
                }
              />
            </span>
          );
        })}
      </div>

      <div className={styles.horizonScene}>
        <div className={styles.gridFloor} />
        <div className={styles.gridFloorFade} />
      </div>

      <div className={styles.horizonGlow} />
      <div className={styles.horizonLine} />
      <div className={styles.vignette} />
    </div>
  );
};

export default HeroBackground;
