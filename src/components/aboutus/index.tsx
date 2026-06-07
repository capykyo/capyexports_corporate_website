import { site } from "@/content/site";

const AboutUs: React.FC = () => {
  return (
    <section className="flex flex-col bg-white py-20 text-3xl md:text-4xl">
      <div className="container mx-auto px-11">
        <p className="leading-relaxed max-w-5xl mx-auto text-3xl md:text-4xl tracking-tight">
          <strong className="block mb-6">{site.about.lead}</strong>
          {site.about.body}
        </p>
      </div>
    </section>
  );
};

export default AboutUs;
