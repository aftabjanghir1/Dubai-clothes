import type { Metadata } from 'next';
import Script from 'next/script';
import { Cormorant_Garamond, Jost } from 'next/font/google';
import { siteUrl } from '@/lib/utils';
import './globals.css';

const serif = Cormorant_Garamond({ subsets: ['latin'], weight: ['500', '600', '700'], style: ['normal', 'italic'], variable: '--font-serif' });
const sans = Jost({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Punjab Shoes | Footwear Shop in Haram Gate, Multan', template: '%s | Punjab Shoes Multan' },
  description: 'Punjab Shoes is a footwear shop inside Haram Gate, Inner City, Multan. Browse footwear online, order with Cash on Delivery or ask us on WhatsApp.',
  keywords: ['shoes in Multan', 'footwear Multan', 'Haram Gate shoes', 'Punjab Shoes Multan', 'buy shoes online Pakistan'],
  openGraph: { type: 'website', siteName: 'Punjab Shoes', locale: 'en_PK' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const ga = process.env.NEXT_PUBLIC_GA_ID;
  const px = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {children}
        {ga && (<>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}');`}</Script>
        </>)}
        {px && (
          <Script id="fbq" strategy="afterInteractive">{`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${px}');fbq('track','PageView');`}</Script>
        )}
      </body>
    </html>
  );
}
