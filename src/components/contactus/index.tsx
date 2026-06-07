import { useState, useCallback } from "react";
import Image from "next/image";
import { site } from "@/content/site";

const ContactUs: React.FC = () => {
  const [status, setStatus] = useState({
    submitted: false,
    submitting: false,
    info: { error: false, msg: null as string | null },
  });
  const [inputs, setInputs] = useState({
    companyName: "",
    email: "",
    industry: "",
    message: "",
  });

  const handleOnChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setInputs((i) => ({
        ...i,
        [e.target.id]: e.target.value,
      }));
      setStatus({
        submitted: false,
        submitting: false,
        info: { error: false, msg: null },
      });
    },
    []
  );

  const handleSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const endpoint = process.env.NEXT_PUBLIC_CONTACT_FORM_ENDPOINT_URL;

      if (!endpoint) {
        setStatus({
          submitted: false,
          submitting: false,
          info: { error: true, msg: site.contact.error },
        });
        return;
      }

      setStatus((s) => ({ ...s, submitting: true }));

      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(inputs),
        });

        if (response.ok) {
          setStatus({
            submitted: true,
            submitting: false,
            info: { error: false, msg: null },
          });
          setInputs({
            companyName: "",
            email: "",
            industry: "",
            message: "",
          });
        } else {
          setStatus({
            submitted: false,
            submitting: false,
            info: { error: true, msg: site.contact.error },
          });
        }
      } catch {
        setStatus({
          submitted: false,
          submitting: false,
          info: { error: true, msg: site.contact.error },
        });
      }
    },
    [inputs]
  );

  return (
    <div className="bg-black text-white flex flex-col justify-center pt-10 min-h-screen">
      <div className="flex-1 flex flex-col justify-center items-center pt-10 lg:pt-6">
        <div className="pb-10">
          <Image
            src="/assets/logo.svg"
            alt={site.company.shortName}
            width={50}
            height={50}
          />
        </div>
        <h2 className="text-4xl font-bold">{site.contact.title}</h2>
        <a
          href={`mailto:${site.company.email}`}
          className="mt-4 text-lg text-zinc-400 hover:text-white transition-colors"
        >
          {site.contact.emailLabel}
        </a>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 mt-12 px-10 lg:mt-16 min-w-full lg:min-w-[500px]"
        >
          {status.info.error && (
            <div
              className="bg-red-900/40 border border-red-400 text-red-200 px-4 py-3 rounded-xl"
              role="alert"
            >
              {status.info.msg}
            </div>
          )}
          {status.submitted ? (
            <div className="text-white text-xl font-bold px-4 py-3" role="alert">
              {site.contact.success}
            </div>
          ) : (
            <>
              <input
                type="text"
                id="companyName"
                name="companyName"
                required
                maxLength={128}
                placeholder={site.contact.placeholders.companyName}
                className="bg-black border-2 outline-hidden border-white rounded-3xl text-white px-8 py-2"
                onChange={handleOnChange}
                value={inputs.companyName}
              />
              <input
                type="email"
                id="email"
                name="email"
                required
                placeholder={site.contact.placeholders.email}
                className="bg-black border-2 outline-hidden border-white rounded-3xl text-white px-8 py-2"
                onChange={handleOnChange}
                value={inputs.email}
              />
              <select
                id="industry"
                name="industry"
                required
                className="bg-black border-2 outline-hidden border-white rounded-3xl text-white px-8 py-2 appearance-none"
                onChange={handleOnChange}
                value={inputs.industry}
              >
                <option value="" disabled>
                  {site.contact.placeholders.industry}
                </option>
                {site.contact.industries.map((industry) => (
                  <option key={industry} value={industry} className="text-black">
                    {industry}
                  </option>
                ))}
              </select>
              <textarea
                name="message"
                id="message"
                maxLength={1048576}
                placeholder={site.contact.placeholders.message}
                className="bg-black border-2 outline-hidden border-white rounded-3xl text-white px-8 py-6 min-h-[12em]"
                required
                onChange={handleOnChange}
                value={inputs.message}
              />
              <div className="text-center mt-10">
                <button
                  type="submit"
                  disabled={status.submitting}
                  className="bg-white text-black rounded-3xl px-8 py-2 font-bold disabled:opacity-60"
                >
                  {status.submitting ? site.contact.submitting : site.contact.submit}
                </button>
              </div>
            </>
          )}
        </form>
      </div>
    </div>
  );
};

export default ContactUs;
