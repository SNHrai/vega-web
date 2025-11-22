import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '@/styles/globals.css';
import { Providers } from '@/components/providers/Providers';
import { Toaster } from 'react-hot-toast';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'Vega - Stream Movies & Series',
  description: 'Stream and discover movies and TV series with Vega. Ad-free streaming with multiple sources, multi-audio and subtitles support.',
  keywords: ['movies', 'series', 'streaming', 'vega', 'watch online', 'tv shows'],
  authors: [{ name: 'Vega' }],
  creator: 'Vega',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://vega-app.com',
    title: 'Vega - Stream Movies & Series',
    description: 'Stream and discover movies and TV series with Vega',
    siteName: 'Vega',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vega - Stream Movies & Series',
    description: 'Stream and discover movies and TV series with Vega',
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
  },
  themeColor: '#000000',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Providers>
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3000,
              style: {
                background: '#1a1a1a',
                color: '#fff',
                border: '1px solid rgba(255, 255, 255, 0.1)',
              },
              success: {
                iconTheme: {
                  primary: '#FF6347',
                  secondary: '#fff',
                },
              },
            }}
          />
        </Providers>
      </body>
    </html>
  );
}
