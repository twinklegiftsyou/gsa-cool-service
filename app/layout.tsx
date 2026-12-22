import type { Metadata } from "next";
import Link from "next/link";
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
    <Enhancements />
    <div className="top"><div className="wrap">Specialists in air conditioning care <span><a href="tel:+916383240528">+91 63832 40528</a> · <a href="mailto:coolservicegsa@gmail.com">coolservicegsa@gmail.com</a></span></div></div>
    <header><div className="wrap nav">
      <Link href="/" className="logo" aria-label="GSA Cool Service home"><img className="brand-logo" src="/images/gsa-logo.png" alt="GSA Cool Service" width="180" height="54"/></Link>
      <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="main-nav" aria-expanded="false">☰</button>
      <nav id="main-nav"><Link href="/">Home</Link><Link href="/ac-service-villupuram">Villupuram</Link><Link href="/ac-service-pondicherry">Pondicherry</Link><Link href="/contact">Contact</Link><a className="navbtn" href="https://wa.me/916383240528?text=Hello%20GSA%20Cool%20Service%2C%20I%20would%20like%20to%20enquire.">Book a service <span aria-hidden="true">↗</span></a></nav>
    </div></header>
    {children}
    <footer><div className="wrap foot">
      <div><b>GSA <i>COOL</i> SERVICE</b><p>AC repair, installation, cleaning and maintenance with a helpful home-visit approach.</p></div>
      <div><b>Explore</b><p><Link href="/">Home</Link><br/><Link href="/ac-service-villupuram">Villupuram</Link><br/><Link href="/ac-service-pondicherry">Pondicherry</Link><br/><Link href="/contact">Contact</Link></p></div>
      <div><b>Get in touch</b><p><a href="tel:+916383240528">+91 63832 40528</a><br/><a href="mailto:coolservicegsa@gmail.com">coolservicegsa@gmail.com</a><br/><a href="https://wa.me/916383240528">WhatsApp ↗</a></p></div>
    </div><div className="wrap copyright">© {new Date().getFullYear()} GSA Cool Service. All rights reserved.</div></footer>
    <a className="float" href="https://wa.me/916383240528?text=Hello%20GSA%20Cool%20Service" aria-label="Chat with GSA Cool Service on WhatsApp"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.4-1.7A12.6 12.6 0 1 0 16 3.2Zm0 22.8a10.2 10.2 0 0 1-5.2-1.4l-.4-.2-3.8 1 1-3.7-.3-.4A10.2 10.2 0 1 1 16 26Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.3 8.3 0 0 1-2.4-1.5 9 9 0 0 1-1.7-2.1c-.2-.3 0-.5.1-.6l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a12 12 0 0 0 4.7 4.1c.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.8-.8 2-1.5.3-.7.3-1.3.2-1.5s-.3-.3-.6-.4Z"/></svg></a>
  </body></html>;
}
