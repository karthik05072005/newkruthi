import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { Button } from "./ui/button";
import { Link } from "react-router-dom";

const currentYear = new Date().getFullYear();

const Footer = () => {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="bg-primary w-8 h-8 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">K</span>
              </div>
              <span className="font-display font-bold text-2xl text-foreground">KRUTHI KAPTURES</span>
            </div>
            <p className="text-muted-foreground">
              Capturing life's precious moments with artistic vision and passion. Professional photography services for all your special occasions.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted-foreground hover:text-primary transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted-foreground hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted-foreground hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-lg text-foreground mb-4">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/baby-shoot" className="text-muted-foreground hover:text-primary transition-colors">
                  Baby Shoot
                </Link>
              </li>
              <li>
                <Link to="/maternity" className="text-muted-foreground hover:text-primary transition-colors">
                  Maternity
                </Link>
              </li>
              <li>
                <Link to="/engagement" className="text-muted-foreground hover:text-primary transition-colors">
                  Engagement
                </Link>
              </li>
              <li>
                <Link to="/pre-wedding" className="text-muted-foreground hover:text-primary transition-colors">
                  Pre-Wedding
                </Link>
              </li>
              <li>
                <Link to="/candid-wedding" className="text-muted-foreground hover:text-primary transition-colors">
                  Candid Wedding
                </Link>
              </li>
              <li>
                <Link to="/portraits" className="text-muted-foreground hover:text-primary transition-colors">
                  Portraits
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg text-foreground mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">+91 9876543210</span>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">hello@kruthikaptures.com</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Bangalore, Karnataka</span>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">Mon-Sat: 9AM - 6PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">
            © {currentYear} KRUTHI KAPTURES. All rights reserved.
          </p>
          <p className="text-muted-foreground text-sm mt-4 md:mt-0">
            Made with ❤️ by KRUTHI KAPTURES
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Button variant="outline" size="sm" asChild>
              <a href="mailto:hello@kruthikaptures.com">Email Us</a>
            </Button>
            <Button variant="outline" size="sm" asChild>
              <a href="tel:+919876543210">Call Now</a>
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;