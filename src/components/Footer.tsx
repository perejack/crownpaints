import { Phone, Mail, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer id="contact" className="border-t bg-card py-8 sm:py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div>
            <img src={logo} alt="Crown Paints" className="mb-4 h-12 w-auto" />
            <p className="mb-4 text-sm text-muted-foreground">
              Premium quality paints for every surface. Transforming spaces across Kenya with color and innovation.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="/#about" className="text-muted-foreground transition-smooth hover:text-primary">
                  About Us
                </a>
              </li>
              <li>
                <a href="/#products" className="text-muted-foreground transition-smooth hover:text-primary">
                  Products
                </a>
              </li>
              <li>
                <a href="/#categories" className="text-muted-foreground transition-smooth hover:text-primary">
                  Categories
                </a>
              </li>
              <li>
                <a href="/#contact" className="text-muted-foreground transition-smooth hover:text-primary">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Categories</h3>
            <ul className="space-y-2 text-sm">
              <li className="text-muted-foreground">Interior Paints</li>
              <li className="text-muted-foreground">Exterior Paints</li>
              <li className="text-muted-foreground">Wood Finishes</li>
              <li className="text-muted-foreground">Specialized Coatings</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 font-semibold text-foreground">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="tel:+254752539250"
                  className="text-muted-foreground transition-smooth hover:text-primary"
                >
                  +254 752 539 250
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <a
                  href="mailto:info@crownpaints.co.ke"
                  className="text-muted-foreground transition-smooth hover:text-primary"
                >
                  info@crownpaints.co.ke
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-muted-foreground">
                  Nairobi, Kenya
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <div className="flex items-center justify-center gap-4">
            <p>&copy; {new Date().getFullYear()} Crown Paints Kenya. All rights reserved.</p>
            <Link 
              to="/admin" 
              className="inline-flex items-center gap-1 text-primary hover:text-primary/80 transition-smooth"
              title="Admin Panel"
            >
              <Star className="h-4 w-4 fill-primary" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
