import { Link } from "react-router-dom";
import { siteConfig } from "../data/siteConfig";

export function Footer() {
  return (
    <footer className="bg-navy-800 text-navy-50">
      <div className="container-page grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-semibold text-cream">{siteConfig.businessName}</p>
          <p className="mt-2 text-sm text-navy-100/80">{siteConfig.tagline}</p>
        </div>

        <div>
          <p className="font-medium text-cream">Quick Links</p>
          <ul className="mt-3 space-y-2 text-sm text-navy-100/80">
            <li><Link to="/" className="hover:text-cream">Home</Link></li>
            <li><Link to="/courses" className="hover:text-cream">Courses</Link></li>
            <li><Link to="/about" className="hover:text-cream">About</Link></li>
            <li><Link to="/faq" className="hover:text-cream">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-cream">Contact</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-cream">Courses</p>
          <ul className="mt-3 space-y-2 text-sm text-navy-100/80">
            <li><Link to="/school-maths" className="hover:text-cream">Classes 6–8</Link></li>
            <li><Link to="/school-maths" className="hover:text-cream">Class 9</Link></li>
            <li><Link to="/school-maths" className="hover:text-cream">Class 10</Link></li>
            <li><Link to="/vedic-maths" className="hover:text-cream">Vedic Maths</Link></li>
            <li><Link to="/online-icse-maths-class-10" className="hover:text-cream">Online ICSE Maths, Class 10</Link></li>
            <li><Link to="/online-ib-maths-tuition" className="hover:text-cream">Online IB Maths Tuition</Link></li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-cream">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-navy-100/80">
            <li>{siteConfig.phone}</li>
            <li>WhatsApp: {siteConfig.phone}</li>
            <li>{siteConfig.email}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-6 text-center text-xs text-navy-100/60">
        © {siteConfig.year} {siteConfig.businessName}. All Rights Reserved.
      </div>
    </footer>
  );
}
