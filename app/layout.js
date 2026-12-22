import '@/app/globals.css';

export const metadata = {
  metadataBase: new URL('https://pastekit.apsolut.dev'),
  title: 'PasteKit',
  description: 'PasteKit - Clipboard snippet manager by Aleksandar Perisic',
  authors: [{ name: 'Aleksandar Perisic' }],
  openGraph: {
    type: 'website',
    title: 'PasteKit',
    description: 'PasteKit - Clipboard snippet manager by Aleksandar Perisic',
    images: ['/preview.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'PasteKit',
    description: 'PasteKit - Clipboard snippet manager by Aleksandar Perisic',
    images: ['/preview.png'],
  },
  icons: {
    icon: '/favicon.svg',
  },
};

export const viewport = {
  themeColor: '#5a834a',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; object-src 'none'; base-uri 'self'; form-action 'self'"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* The rule targets the Pages Router; this root layout applies to every page */}
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500&family=Nunito:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
