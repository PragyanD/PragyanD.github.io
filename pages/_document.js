import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Without JavaScript the boot screen never finishes, so hide it and show
            the server-rendered profile (components/SeoContent.js) as the page. */}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                ".boot-screen{display:none!important}" +
                "html,body,#__next{width:auto!important;height:auto!important;overflow:auto!important;user-select:text!important;-webkit-user-select:text!important}" +
                "body{background:#0a0a1e;color:#e0e0e0}" +
                ".seo-content{position:static!important;width:auto!important;height:auto!important;max-width:720px;margin:0 auto!important;padding:40px 20px!important;overflow:visible!important;clip:auto!important;white-space:normal!important;line-height:1.7}" +
                ".seo-content h1{font-size:28px;font-weight:700}" +
                ".seo-content h2{font-size:20px;font-weight:600;margin-top:32px}" +
                ".seo-content h3{font-weight:600;margin-top:16px}" +
                ".seo-content ul{list-style:disc;padding-left:20px}" +
                ".seo-content a{color:#6cb4ff}",
            }}
          />
        </noscript>
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
