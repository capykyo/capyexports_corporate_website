import { site } from "@/content/site";

const AboutUs: React.FC = () => {
  return (
    <section className="flex flex-col bg-white py-20 md:py-24">
      <div className="container mx-auto px-11">
        <div className="max-w-5xl mx-auto tracking-tight">
          <p className="text-3xl md:text-4xl font-semibold leading-snug mb-8">
            {site.about.lead}
          </p>
          <ul
            className="flex flex-wrap gap-2 mb-8"
            aria-label="行业积累"
          >
            {site.about.industries.map((industry) => (
              <li
                key={industry}
                className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-sm font-medium text-zinc-600"
              >
                {industry}
              </li>
            ))}
          </ul>
          <div className="space-y-4 text-xl md:text-2xl text-zinc-600 leading-relaxed font-normal">
            {site.about.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
