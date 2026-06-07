import { site } from "@/content/site";

const Tag: React.FC<{ label: string }> = ({ label }) => (
  <span className="inline-block border border-black/20 rounded-full px-5 py-2 text-lg md:text-xl">
    {label}
  </span>
);

const TrustedBy: React.FC = () => {
  const { trustedBy } = site;

  return (
    <section className="bg-white">
      <div className="container mx-auto px-11 py-20 md:py-28 text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-10">
          {trustedBy.sectionTitle}
        </h3>
        <div className="flex flex-col gap-6 items-center">
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
            {trustedBy.industries.map((label) => (
              <Tag key={label} label={label} />
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-3xl">
            {trustedBy.regions.map((label) => (
              <Tag key={label} label={label} />
            ))}
          </div>
        </div>
      </div>

      <div className="container mx-auto lg:max-w-4xl px-11 pb-20 md:pb-28">
        <p className="text-2xl md:text-3xl lg:text-4xl tracking-tight text-center leading-relaxed">
          {trustedBy.values}
        </p>
      </div>

      <div className="bg-zinc-50 border-t border-zinc-200">
        <div className="container mx-auto px-11 py-16 md:py-20">
          <h3 className="text-xl md:text-2xl font-bold text-center mb-12 md:mb-16">
            {trustedBy.processTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto">
            {trustedBy.process.map((step, index) => (
              <div
                key={step.title}
                className="rounded-2xl border border-zinc-200 bg-white p-6 md:p-8 text-center lg:text-left"
              >
                <div className="text-sm font-bold text-zinc-400 mb-3">
                  0{index + 1}
                </div>
                <h4 className="text-xl md:text-2xl font-bold mb-3">
                  {step.title}
                </h4>
                <p className="text-base md:text-lg text-zinc-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustedBy;
