import type { Metadata } from 'next';
import { Alex_Brush, Cormorant_Garamond, Marcellus, Plus_Jakarta_Sans } from 'next/font/google';
import Script from 'next/script';
import { StorefrontCmsProvider } from '@/context/StorefrontCmsContext';
import { StoreProvider } from '@/context/StoreContext';
import { Layout } from '@/components/layout/Layout';
import { SITE_DESCRIPTION, SITE_URL } from '@/lib/seo';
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

const marcellus = Marcellus({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-marcellus',
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: 'starry Jewellery — Women & Men',
  description: SITE_DESCRIPTION,
  openGraph: {
    title: 'starry Jewellery — Women & Men',
    description: SITE_DESCRIPTION,
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'starry Jewellery — Women & Men',
    description: SITE_DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const extensionGuardScript = `(function(){try{var injected=/^(bis_|__processed_)/i;var strip=function(root){if(!root||!root.querySelectorAll)return;var elements=[root];for(var i=0;i<elements.length;i+=1){var el=elements[i];if(el&&el.attributes){for(var j=el.attributes.length-1;j>=0;j-=1){var name=el.attributes[j].name;if(injected.test(name))el.removeAttribute(name);}}}var matches=root.querySelectorAll('*');for(var k=0;k<matches.length;k+=1){var node=matches[k];if(node.attributes){for(var m=node.attributes.length-1;m>=0;m-=1){var attr=node.attributes[m].name;if(injected.test(attr))node.removeAttribute(attr);}}}};if(document.documentElement)strip(document.documentElement);var proto=Element.prototype;var setAttribute=proto.setAttribute;proto.setAttribute=function(name,value){if(typeof name==='string'&&!injected.test(name)){return setAttribute.call(this,name,value);}return undefined;};var setAttributeNode=proto.setAttributeNode;proto.setAttributeNode=function(attr){if(attr&&typeof attr.name==='string'&&!injected.test(attr.name)){return setAttributeNode.call(this,attr);}return null;};var observer=new MutationObserver(function(){strip(document.documentElement);});observer.observe(document.documentElement||document,{subtree:true,attributes:true,attributeFilter:['bis_skin_checked','bis_register']});var own=Object.getOwnPropertyDescriptor(window,'fetch');var windowProto=typeof Window!=='undefined'&&Window.prototype?Object.getOwnPropertyDescriptor(Window.prototype,'fetch'):null;var desc=own||windowProto;if(desc&&desc.get&&!desc.set&&(!own||own.configurable)){var customFetch=null;Object.defineProperty(window,'fetch',{configurable:true,enumerable:true,get:function(){return customFetch||desc.get.call(window);},set:function(fn){if(typeof fn==='function')customFetch=fn;}});}window.addEventListener('error',function(ev){if(ev&&typeof ev.filename==='string'&&ev.filename.indexOf('chrome-extension://')===0){ev.preventDefault();if(typeof ev.stopImmediatePropagation==='function')ev.stopImmediatePropagation();}},true);}catch(_){}})();`;

  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${cormorant.variable} ${jakarta.variable} ${alexBrush.variable} ${marcellus.variable}`}
    >
      <head>
        <Script id="extension-guard" strategy="beforeInteractive">
          {extensionGuardScript}
        </Script>
      </head>
      <body
        suppressHydrationWarning
        className="bg-[#FFF8F1] text-[#3B2117] antialiased selection:bg-[#D8B878]/35 selection:text-[#3B2117]"
      >
        <StorefrontCmsProvider>
          <StoreProvider>
            <Layout>{children}</Layout>
          </StoreProvider>
        </StorefrontCmsProvider>
      </body>
    </html>
  );
}
