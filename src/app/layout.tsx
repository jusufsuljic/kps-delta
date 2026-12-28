// app/layout.tsx
import './globals.css'
import { Chakra_Petch } from 'next/font/google'
import StyledComponentsRegistry from './lib/registry'
import Navbar from './components/navbar/Navbar'
import Footer from './components/footer/Footer';
import { Metadata } from 'next';
import { LangProvider, SkipLink } from './lib/i18n';

const chakra = Chakra_Petch({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-main',
  display: 'swap'
});

export const metadata: Metadata = {
  title: "KPS Delta",
  description: "Klub praktičnog streljaštva Delta · Delta Practical Shooting Club, Sarajevo.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },        // default favicon
      { url: "/favicon-32x32.ico", sizes: "32x32" },
      { url: "/favicon-16x16.ico", sizes: "16x16" },
    ],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="bs" className={`${chakra.className} ${chakra.variable}`}>
      <body style={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
      }}>
        <LangProvider>
          <SkipLink />
          <StyledComponentsRegistry>
            <Navbar />
            <main id="main-content" tabIndex={-1} style={{ flex: 1 }}>
              {children}
            </main>
            <Footer />
          </StyledComponentsRegistry>
        </LangProvider>
      </body>
    </html>
  )
}
