import type { Metadata } from 'next';
import { Alex_Brush, Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import { StorefrontCmsProvider } from '@/context/StorefrontCmsContext';
import { StoreProvider } from '@/context/StoreContext';
import { Layout } from '@/components/layout/Layout';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
});

const alexBrush = Alex_Brush({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-alex-brush',
});

export const metadata: Metadata = {
  title: 'STARRY Jewels & Accessories — Timeless Elegance in Every Detail',
  description:
    'Discover STARRY Jewels & Accessories: curated Pakistani women’s jewelry, bridal sets, pearl jhumkas, luxury handbags, hair accessories, fragrance, and gift collections.',
  openGraph: {
    title: 'STARRY Jewels & Accessories — Timeless Elegance in Every Detail',
    description:
      'Discover STARRY Jewels & Accessories: curated Pakistani women’s jewelry, bridal sets, pearl jhumkas, luxury handbags, hair accessories, fragrance, and gift collections.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const extensionGuardScript = `(function(){try{var own=Object.getOwnPropertyDescriptor(window,'fetch');var proto=typeof Window!=='undefined'&&Window.prototype?Object.getOwnPropertyDescriptor(Window.prototype,'fetch'):null;var desc=own||proto;if(desc&&desc.get&&!desc.set&&(!own||own.configurable)){var customFetch=null;Object.defineProperty(window,'fetch',{configurable:true,enumerable:true,get:function(){return customFetch||desc.get.call(window);},set:function(fn){if(typeof fn==='function')customFetch=fn;}});}window.addEventListener('error',function(ev){if(ev&&typeof ev.filename==='string'&&ev.filename.indexOf('chrome-extension://')===0){ev.preventDefault();if(typeof ev.stopImmediatePropagation==='function')ev.stopImmediatePropagation();}},true);}catch(_){}})();`;

  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable} ${alexBrush.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: extensionGuardScript }} />
      </head>
      <body className="bg-[#FFF8F1] text-[#3B2117] antialiased selection:bg-[#D8B878]/35 selection:text-[#3B2117]">
        <StorefrontCmsProvider>
          <StoreProvider>
            <Layout>{children}</Layout>
          </StoreProvider>
        </StorefrontCmsProvider>
      </body>
    </html>
  );
}
