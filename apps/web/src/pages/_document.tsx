import {Head, Html, Main, NextScript} from 'next/document';

import {DASHBOARD_URI} from '../lib/constants';

function Document({locale}: {locale: string}) {
  return (
    <Html lang={locale}>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0" />

        <meta name="title" content="MagicOffice Email Server" />
        <meta
          name="description"
          content="Manage your email campaigns, contacts, and analytics with MagicOffice Email Server."
        />

        <meta property="og:type" content="website" />
        <meta property="og:title" content="MagicOffice Email Server" />
        <meta
          property="og:description"
          content="Manage your email campaigns, contacts, and analytics with MagicOffice Email Server."
        />
        <meta property="og:image" content={`${DASHBOARD_URI}/api/og?title=MagicOffice%20Email%20Server`} />

        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="MagicOffice Email Server" />
        <meta
          property="twitter:description"
          content="Manage your email campaigns, contacts, and analytics with MagicOffice Email Server."
        />
        <meta property="twitter:image" content={`${DASHBOARD_URI}/api/og?title=MagicOffice%20Email%20Server`} />

        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="icon" type="image/png" href="/favicon/favicon-32x32.png" sizes="32x32" />
        <link rel="icon" type="image/png" href="/favicon/favicon-16x16.png" sizes="16x16" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="mask-icon" href="/favicon/safari-pinned-tab.svg" color="#5bbad5" />
        <meta name="apple-mobile-web-app-title" content="MagicOffice" />
        <meta name="application-name" content="MagicOffice Email Server" />
        <meta name="msapplication-TileColor" content="#da532c" />
        <meta name="theme-color" content="#ffffff" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
      </Head>
      <body className="antialiased cursor-default scroll-smooth text-neutral-800">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

export default Document;
