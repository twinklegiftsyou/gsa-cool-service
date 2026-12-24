import type { Metadata } from "next";
import Link from "next/link";
import Script from "next/script";
import Enhancements from "./components/Enhancements";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://gsacoolservice.com"),
  title: { default: "GSA Cool Service | AC Repair in Villupuram", template: "%s | GSA Cool Service" },
  description: "AC repair, installation and servicing in Villupuram. Enquire about refrigerator and washing machine repair. Pondicherry availability checks.",
  openGraph: { title: "GSA Cool Service", description: "AC repair and home appliance service in Villupuram.", type: "website", url: "https://gsacoolservice.com" }
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body>
    <Script id="google-tag-manager" strategy="afterInteractive">{ `
      (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
      new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
      j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
      j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;
      f.parentNode.insertBefore(j,f);
      })(window,document,'script','dataLayer','GTM-M3M25FN3');
    `}</Script>
    <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M3M25FN3" height="0" width="0" style={{display:"none",visibility:"hidden"}} title="Google Tag Manager" /></noscript>
    <Script src="https://www.googletagmanager.com/gtag/js?id=AW-18143745241" strategy="afterInteractive" />
    <Script id="google-ads-tag" strategy="afterInteractive">{`
      window.dataLayer = window.dataLayer || [];
      function gtag(){window.dataLayer.push(arguments);}
      gtag('js', new Date());
      gtag('config', 'AW-18143745241');
    `}</Script>
    <Enhancements />
    <div className="top"><div className="wrap">AC service enquiries: 9 AM – 8 PM <span><a href="tel:+916383240528">+91 63832 40528</a> · <a href="mailto:coolservicegsa@gmail.com">coolservicegsa@gmail.com</a></span></div></div>
    <header><div className="wrap nav">
      <Link href="/" className="logo" aria-label="GSA Cool Service home"><img className="brand-logo" src="/images/gsa-logo.png" alt="GSA Cool Service" /></Link>
      <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="main-nav" aria-expanded="false">☰</button>
      <nav id="main-nav"><Link href="/">Home</Link><Link href="/ac-service-villupuram">Villupuram</Link><Link href="/ac-service-pondicherry">Pondicherry</Link><Link href="/contact">Contact</Link><a className="navbtn" href="https://wa.me/916383240528?text=Hello%20GSA%20Cool%20Service%2C%20I%20would%20like%20to%20enquire.">Book a service <span aria-hidden="true">↗</span></a></nav>
    </div></header>
    {children}
    <footer><div className="wrap foot">
      <div><b>GSA <i>COOL</i> SERVICE</b><p>AC repair, installation, cleaning and maintenance with a helpful home-visit approach.</p><div className="footer-socials" aria-label="Follow GSA Cool Service"><a href="https://www.facebook.com/GSACoolService/" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.3v3.2h2.8V21h3.4Z"/></svg></a><a href="https://www.instagram.com/gsa_cool_service/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.6" cy="6.7" r="1.2" fill="currentColor"/></svg></a></div></div>
      <div><b>Explore</b><p><Link href="/">Home</Link><br/><Link href="/ac-service-villupuram">Villupuram</Link><br/><Link href="/ac-service-pondicherry">Pondicherry</Link><br/><Link href="/contact">Contact</Link></p></div>
      <div><b>Get in touch</b><p><a href="tel:+916383240528">+91 63832 40528</a><br/><a href="mailto:coolservicegsa@gmail.com">coolservicegsa@gmail.com</a><br/><a href="https://wa.me/916383240528">WhatsApp ↗</a></p></div>
    </div><div className="wrap copyright"><div className="copyright-inner"><span>© {new Date().getFullYear()} GSA Cool Service. All rights reserved.</span><span className="footer-credit"><span>Developed by</span> <a href="https://r1digitalsolutions.in/" target="_blank" rel="noopener noreferrer">R1 Digital Solutions</a></span></div></div></footer>
    <a className="float" href="https://wa.me/916383240528?text=Hello%20GSA%20Cool%20Service" aria-label="Chat with GSA Cool Service on WhatsApp"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.52 0 .18 5.34.18 11.9c0 2.1.55 4.15 1.6 5.96L.08 24l6.3-1.65a11.9 11.9 0 0 0 5.7 1.45h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.47-8.42ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.45-9.9 9.91-9.9a9.84 9.84 0 0 1 7.01 2.91 9.84 9.84 0 0 1 2.9 7.02c0 5.46-4.45 9.9-9.91 9.9Zm5.43-7.42c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.5 1.7.64.72.23 1.37.2 1.89.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"/></svg></a>
  </body></html>;
}
