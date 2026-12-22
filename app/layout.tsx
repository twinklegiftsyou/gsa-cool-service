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
      <Link href="/" className="logo" aria-label="GSA Cool Service home"><span className="logo-mark" aria-hidden="true">❄</span><span className="logo-word">GSA <i>COOL</i><small>SERVICE & REPAIR</small></span></Link>
      <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-controls="main-nav" aria-expanded="false">☰</button>
      <nav id="main-nav"><Link href="/">Home</Link><Link href="/ac-service-villupuram">Villupuram</Link><Link href="/ac-service-pondicherry">Pondicherry</Link><Link href="/contact">Contact</Link><a className="navbtn" href="https://wa.me/916383240528?text=Hello%20GSA%20Cool%20Service%2C%20I%20would%20like%20to%20enquire.">Book a service <span aria-hidden="true">↗</span></a></nav>
    </div></header>
    {children}
    <footer><div className="wrap foot">
      <div><b>GSA <i>COOL</i> SERVICE</b><p>AC repair, installation, cleaning and maintenance with a helpful home-visit approach.</p></div>
      <div><b>Explore</b><p><Link href="/">Home</Link><br/><Link href="/ac-service-villupuram">Villupuram</Link><br/><Link href="/ac-service-pondicherry">Pondicherry</Link><br/><Link href="/contact">Contact</Link></p></div>
      <div><b>Get in touch</b><p><a href="tel:+916383240528">+91 63832 40528</a><br/><a href="mailto:coolservicegsa@gmail.com">coolservicegsa@gmail.com</a><br/><a href="https://wa.me/916383240528">WhatsApp ↗</a></p></div>
    </div><div className="wrap copyright">© {new Date().getFullYear()} GSA Cool Service. All rights reserved.</div></footer>
    <a className="float" href="https://wa.me/916383240528?text=Hello%20GSA%20Cool%20Service" aria-label="Chat with GSA Cool Service on WhatsApp">✆</a>
  </body></html>;
}
