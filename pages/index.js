import { useState, useEffect } from "react";
import Head from "next/head";
import Desktop from "../components/Desktop";
import BootSequence from "../components/BootSequence";
import { remove, removeByPrefix, STORAGE_KEYS } from "../lib/storage";
import MobileLayout from "../components/MobileLayout";
import SeoContent from "../components/SeoContent";
import { SITE_URL, SITE_NAME, SITE_TITLE, SOCIAL_TITLE, SITE_DESCRIPTION, PROFILE, buildJsonLd } from "../lib/site";

const HOME_URL = `${SITE_URL}/`;

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const hasBooted = sessionStorage.getItem("pdos_booted");
    if (hasBooted) {
      setBooting(false);
    }
  }, []);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleBootComplete = () => {
    setBooting(false);
    sessionStorage.setItem("pdos_booted", "true");
  };

  const handleRestart = () => {
    // Clear layout state so the session starts fresh
    const layoutKeys = [STORAGE_KEYS.OPEN_WINDOWS, STORAGE_KEYS.PILL_ORDER, STORAGE_KEYS.TRASH];
    layoutKeys.forEach(k => remove(k));
    // Clear all window position/size entries
    removeByPrefix('window_state_');
    sessionStorage.removeItem("pdos_booted");
    setBooting(true);
  };

  return (
    <>
      {/* One head for both layouts. A second <Head> in the mobile branch would
          replace this one on phones and drop the description, canonical and
          structured data from the page Google renders. */}
      <Head>
        <title>{SITE_TITLE}</title>
        <meta name="description" content={SITE_DESCRIPTION} />
        <meta name="keywords" content="Pragyan Das, software engineer, portfolio, developer, projects, resume" />
        <meta name="author" content={PROFILE.name} />
        <meta name="robots" content="index, follow, max-image-preview:large" />
        <meta name="theme-color" content="#0078d4" />
        <link rel="canonical" href={HOME_URL} />
        <link rel="icon" href="/favicon.png" />

        {/* Preload default wallpaper so it's ready after boot */}
        <link rel="preload" as="image" href="/wallpaper_bliss.avif" type="image/avif" />
        <link rel="preload" as="image" href="/wallpaper_bliss.jpg" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content={HOME_URL} />
        <meta property="og:title" content={SOCIAL_TITLE} />
        <meta property="og:description" content={SITE_DESCRIPTION} />
        <meta property="og:image" content={`${SITE_URL}/og_image.jpg`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="PDOS — an interactive desktop OS portfolio with windowed apps" />
        <meta property="og:site_name" content={SITE_NAME} />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={SOCIAL_TITLE} />
        <meta name="twitter:description" content={SITE_DESCRIPTION} />
        <meta name="twitter:image" content={`${SITE_URL}/og_image.jpg`} />

        {/* Google Search Console verification */}
        <meta name="google-site-verification" content="JvnKHVqiGJCAFCVpiUHze6qvOx8xvj-1fGDqOfXcB7g" />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />
      </Head>

      {isMobile ? (
        <MobileLayout />
      ) : (
        <>
          {/* Crawlable profile in the server HTML. On phones the mobile layout
              already shows the same profile, so this copy unmounts there. */}
          <SeoContent />
          {booting ? <BootSequence onComplete={handleBootComplete} /> : <Desktop onRestart={handleRestart} />}
        </>
      )}
    </>
  );
}
