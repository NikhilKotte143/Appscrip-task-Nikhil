import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* ── Google Fonts ── */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;600;700&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />

        {/* ── Favicon placeholder ── */}
        <link rel="icon" href="/favicon.ico" />

        {/* ── Open Graph / Social ── */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="mettā muse" />
        <meta
          property="og:image"
          content="https://fakestoreapi.com/img/81fAn1-Q-L._AC_UY879-2.jpg"
        />

        {/* ── JSON-LD Organisation Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'mettā muse',
              url: 'https://appscrip-task-mettamuse.netlify.app',
              logo: 'https://appscrip-task-mettamuse.netlify.app/logo.png',
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+44-221-133-5360',
                contactType: 'customer service',
                email: 'customercare@mettamuse.com',
              },
              sameAs: [
                'https://instagram.com/mettamuse',
                'https://linkedin.com/company/mettamuse',
              ],
            }),
          }}
        />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
