"use client";

import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  Clock,
  ArrowRight,
} from "lucide-react";

export default function Footer() {
  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative bg-[#E8E0CE] text-white overflow-hidden">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#D4AF37]/20 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-24 -right-24 w-96 h-96 bg-[#8B7355]/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="backdrop-blur-md bg-white/10 p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B7355] flex items-center justify-center shadow-lg hover:shadow-[#D4AF37]/50 transition-shadow duration-300">
                <span className="text-white font-bold text-xl">DC</span>
              </div>
              <span className="text-2xl font-bold text-[#5A4A3A]">
                DentalCare
              </span>
            </div>
            <p className="text-[#5A4A3A] text-sm leading-relaxed font-medium">
              Providing exceptional dental care with a focus on comfort,
              quality, and beautiful smiles that last a lifetime.
            </p>
            <div className="mt-6 pt-6 border-t border-white/20">
              <button className="group flex items-center space-x-2 text-[#8B7355] hover:text-[#D4AF37] transition-colors duration-300">
                <span className="text-sm font-semibold">Learn More</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="backdrop-blur-md bg-white/10 p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 shadow-lg">
            <h3 className="text-xl font-bold mb-6 text-[#5A4A3A]">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {["Home", "About", "Services", "Reviews", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <button
                      onClick={() => handleNavClick(`#${item.toLowerCase()}`)}
                      className="group flex items-center space-x-2 text-[#5A4A3A] hover:text-[#8B7355] transition-all duration-300 text-sm w-full text-left font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] group-hover:bg-[#8B7355] group-hover:scale-150 transition-all duration-300"></span>
                      <span className="group-hover:translate-x-1 transition-transform duration-300">
                        {item}
                      </span>
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="backdrop-blur-md bg-white/10 p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 shadow-lg">
            <h3 className="text-xl font-bold mb-6 text-[#5A4A3A]">
              Contact Info
            </h3>
            <ul className="space-y-4">
              <li className="group flex items-start space-x-3 hover:bg-white/10 p-2 rounded-lg transition-all duration-300">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37]/30 to-[#8B7355]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Phone className="w-4 h-4 text-[#8B7355]" />
                </div>
                <span className="text-[#5A4A3A] text-sm mt-1.5 font-medium">
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="group flex items-start space-x-3 hover:bg-white/10 p-2 rounded-lg transition-all duration-300">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37]/30 to-[#8B7355]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <Mail className="w-4 h-4 text-[#8B7355]" />
                </div>
                <span className="text-[#5A4A3A] text-sm mt-1.5 font-medium">
                  contact@dentalcare.com
                </span>
              </li>
              <li className="group flex items-start space-x-3 hover:bg-white/10 p-2 rounded-lg transition-all duration-300">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#D4AF37]/30 to-[#8B7355]/30 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                  <MapPin className="w-4 h-4 text-[#8B7355]" />
                </div>
                <span className="text-[#5A4A3A] text-sm mt-1.5 font-medium">
                  123 Dental Street, City, State 12345
                </span>
              </li>
            </ul>
          </div>

          {/* Social & Hours */}
          <div className="backdrop-blur-md bg-white/10 p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 shadow-lg">
            <h3 className="text-xl font-bold mb-6 text-[#5A4A3A]">
              Connect With Us
            </h3>
            <div className="flex space-x-3 mb-8">
              <a
                href="#"
                className="group w-11 h-11 rounded-xl bg-gradient-to-br from-white/20 to-white/10 hover:from-[#D4AF37] hover:to-[#8B7355] transition-all duration-300 flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:scale-110 hover:shadow-lg hover:shadow-[#D4AF37]/50"
              >
                <Facebook className="w-5 h-5 text-[#5A4A3A] group-hover:text-white group-hover:scale-110 transition-all duration-300" />
              </a>
              <a
                href="#"
                className="group w-11 h-11 rounded-xl bg-gradient-to-br from-white/20 to-white/10 hover:from-[#D4AF37] hover:to-[#8B7355] transition-all duration-300 flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:scale-110 hover:shadow-lg hover:shadow-[#D4AF37]/50"
              >
                <Instagram className="w-5 h-5 text-[#5A4A3A] group-hover:text-white group-hover:scale-110 transition-all duration-300" />
              </a>
              <a
                href="#"
                className="group w-11 h-11 rounded-xl bg-gradient-to-br from-white/20 to-white/10 hover:from-[#D4AF37] hover:to-[#8B7355] transition-all duration-300 flex items-center justify-center border border-white/20 hover:border-[#D4AF37] hover:scale-110 hover:shadow-lg hover:shadow-[#D4AF37]/50"
              >
                <Linkedin className="w-5 h-5 text-[#5A4A3A] group-hover:text-white group-hover:scale-110 transition-all duration-300" />
              </a>
            </div>

            <div className="backdrop-blur-sm bg-white/10 p-4 rounded-xl border border-white/20">
              <div className="flex items-center space-x-2 mb-3">
                <Clock className="w-5 h-5 text-[#8B7355]" />
                <p className="text-sm font-bold text-[#5A4A3A]">
                  Opening Hours
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A4A3A] font-medium">
                    Mon - Fri
                  </span>
                  <span className="text-sm text-[#5A4A3A] font-semibold">
                    9:00 AM - 6:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A4A3A] font-medium">
                    Saturday
                  </span>
                  <span className="text-sm text-[#5A4A3A] font-semibold">
                    9:00 AM - 2:00 PM
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-[#5A4A3A] font-medium">
                    Sunday
                  </span>
                  <span className="text-sm text-red-600 font-semibold">
                    Closed
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="backdrop-blur-md bg-white/10 rounded-2xl border border-white/20 p-6 shadow-lg">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-[#5A4A3A] text-sm font-medium">
              © {new Date().getFullYear()} DentalCare. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <button className="text-[#5A4A3A] hover:text-[#8B7355] transition-colors duration-300 font-medium">
                Privacy Policy
              </button>
              <button className="text-[#5A4A3A] hover:text-[#8B7355] transition-colors duration-300 font-medium">
                Terms of Service
              </button>
              <button className="text-[#5A4A3A] hover:text-[#8B7355] transition-colors duration-300 font-medium">
                Cookie Policy
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
