import { Link } from "react-router-dom";
import { 
  Heart, 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Hospital Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                <Heart className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold">Lifecare Multi-Speciality</h3>
                <p className="text-sm opacity-90">Hospital & Medical Center</p>
              </div>
            </div>
            <p className="text-sm opacity-90 mb-4">
              Providing comprehensive healthcare services with compassion, excellence, and innovation since 1995.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center hover:bg-primary-foreground/30 transition-colors">
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm opacity-90 hover:opacity-100 hover:text-primary-light transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/departments" className="text-sm opacity-90 hover:opacity-100 hover:text-primary-light transition-colors">
                  Departments
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="text-sm opacity-90 hover:opacity-100 hover:text-primary-light transition-colors">
                  Our Doctors
                </Link>
              </li>
              <li>
                <Link to="/book-appointment" className="text-sm opacity-90 hover:opacity-100 hover:text-primary-light transition-colors">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm opacity-90 hover:opacity-100 hover:text-primary-light transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li className="text-sm opacity-90">Emergency Care</li>
              <li className="text-sm opacity-90">Cardiology</li>
              <li className="text-sm opacity-90">Orthopedics</li>
              <li className="text-sm opacity-90">Neurology</li>
              <li className="text-sm opacity-90">Pediatrics</li>
              <li className="text-sm opacity-90">Surgery</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 opacity-90" />
                <div>
                  <p className="text-sm opacity-90">
                    123 Medical Center Blvd<br />
                    Healthcare City, HC 12345
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 opacity-90" />
                <div>
                  <p className="text-sm opacity-90">+1-234-567-8900</p>
                  <p className="text-sm opacity-90 text-emergency-foreground font-medium">
                    Emergency: +1-234-567-8911
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 opacity-90" />
                <p className="text-sm opacity-90">info@lifecarehospital.com</p>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 mt-0.5 opacity-90" />
                <div>
                  <p className="text-sm opacity-90">
                    Mon-Fri: 6:00 AM - 10:00 PM<br />
                    Sat-Sun: 8:00 AM - 8:00 PM<br />
                    <span className="text-emergency-foreground font-medium">Emergency: 24/7</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
          <p className="text-sm opacity-90">
            © 2024 Lifecare Multi-Speciality Hospital. All rights reserved. | 
            <span className="ml-1">Licensed Healthcare Provider</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;