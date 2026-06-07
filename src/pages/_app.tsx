import "@/styles/globals.css";
import type { AppProps } from "next/app";
import ScrollObserver from "@/utils/scroll-observer";
import SizeObserver from "@/utils/size-observer";
import Head from "next/head";
import { site } from "@/content/site";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>{site.seo.title}</title>
        <meta name="description" content={site.seo.description} />
        <meta property="og:title" content={site.seo.title} />
        <meta property="og:description" content={site.seo.description} />
        <meta property="og:locale" content="zh_CN" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <SizeObserver>
        <ScrollObserver>
          <Component {...pageProps} />
        </ScrollObserver>
      </SizeObserver>
    </>
  );
}
