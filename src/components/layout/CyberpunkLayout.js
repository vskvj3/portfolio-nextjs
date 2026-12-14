import Head from "next/head";
import CyberpunkNavbar from "./CyberpunkNavbar";
import CyberpunkFooter from "./CyberpunkFooter";

export default function CyberpunkLayout({ children }) {
  return (
    <div className="min-h-screen relative scanlines cyberpunk-shell">
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta charSet="utf-8" />
      </Head>

      <div className="cyber-ambient" aria-hidden="true" />

      <div className="relative z-10">
        <CyberpunkNavbar />
        <main>{children}</main>
        <CyberpunkFooter />
      </div>
    </div>
  );
}
