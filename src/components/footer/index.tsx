import Image from "next/image";
import { site } from "@/content/site";

const Footer: React.FC = () => {
  return (
    <footer className="flex flex-col md:flex-row gap-6 md:gap-8 items-center justify-center bg-black text-white p-12 md:p-20 text-center md:text-left">
      <Image src="/assets/logo.svg" alt={site.company.shortName} width={30} height={30} />
      <span className="text-sm md:text-base text-zinc-400">
        © {site.company.copyrightYear} {site.company.legalName}
      </span>
      <a
        href={`mailto:${site.company.email}`}
        className="text-sm md:text-base hover:underline"
      >
        {site.company.email}
      </a>
    </footer>
  );
};

export default Footer;
