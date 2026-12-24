import '@fontsource-variable/archivo/wdth.css';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Motion } from '@/components/MotionPrimitives';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';
import { site } from '@/lib/site';

export const metadata = {
  ...(site.url && { metadataBase: new URL(site.url), openGraph: { images: ['/images/brand/og.jpg'] } }),
  title: { default: `${site.name} | Cars for sale in Dhaka`, template: `%s | ${site.name}` },
  description: 'Reconditioned and used cars in Demra, Dhaka. Pre-order, exchange your car or buy with bank loan support.',
};
export const viewport = { themeColor: '#000000' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <noscript><style>{'[style*="opacity:0"]{opacity:1!important;transform:none!important}'}</style></noscript>
        <a href="#main" className="sr-only z-[100] bg-white p-4 text-black focus:not-sr-only focus:fixed">Skip to content</a>
        <Motion>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </Motion>
      </body>
    </html>
  );
}
