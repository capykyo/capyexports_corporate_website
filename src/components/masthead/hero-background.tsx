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
  length: number;
  dx: number;
  dy: number;
  travelDeg: number;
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
      x: Math.round(random() * 10000) / 100,
      y: Math.round(random() * 4600) / 100,
      size: Math.round((0.8 + random() * 2.8) * 100) / 100,
      delay: Math.round(random() * 600) / 100,
      duration: Math.round((3 + random() * 5) * 100) / 100,
    });
  }

  return stars;
}

const STARS = generateStars(48);

const METEORS: Meteor[] = [
  {
    x: 78,
    y: 8,
    delay: 0,
    duration: 14,
    length: 100,
    travelDeg: 135,
    dx: -113.14,
    dy: 113.14,
  },
  {
    x: 18,
    y: 12,
    delay: 4,
    duration: 16,
    length: 90,
    travelDeg: 55,
    dx: 86.04,
    dy: 122.87,
  },
  {
    x: 62,
    y: 5,
    delay: 8,
    duration: 13,
    length: 105,
    travelDeg: 118,
    dx: -79.81,
    dy: 150.1,
  },
  {
    x: 42,
    y: 10,
    delay: 2,
    duration: 15,
    length: 95,
    travelDeg: 68,
    dx: 52.52,
    dy: 129.81,
  },
  {
    x: 88,
    y: 7,
    delay: 6,
    duration: 17,
    length: 92,
    travelDeg: 128,
    dx: -95.38,
    dy: 122.08,
  },
  {
    x: 30,
    y: 6,
    delay: 10,
    duration: 14,
    length: 88,
    travelDeg: 62,
    dx: 68.13,
    dy: 128.13,
  },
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
            style={
              {
                left: `${star.x}%`,
                top: `${star.y}%`,
                width: star.size,
                height: star.size,
                "--delay": `${star.delay}s`,
                "--duration": `${star.duration}s`,
              } as React.CSSProperties
            }
          />
        ))}

        {METEORS.map((meteor, index) => (
          <span
            key={`meteor-${index}`}
            className={styles.meteorTrack}
            style={
              {
                left: `${meteor.x}%`,
                top: `${meteor.y}%`,
                "--dx": `${meteor.dx}px`,
                "--dy": `${meteor.dy}px`,
                "--delay": `${meteor.delay}s`,
                "--duration": `${meteor.duration}s`,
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
        ))}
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
