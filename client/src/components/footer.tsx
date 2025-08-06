import { Mountain, Instagram, Facebook, Twitter } from "lucide-react";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="bg-[hsl(var(--text-dark))] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Mountain className="text-[hsl(var(--primary))] h-8 w-8 mr-3" />
              <span className="font-bold text-xl">Malang Explorer</span>
            </div>
            <p className="text-gray-300 mb-4 max-w-md">
              Your trusted partner for discovering the beauty and culture of Malang,
              East Java. We create unforgettable travel experiences that connect you
              with Indonesia's natural wonders.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-8 h-8 bg-[hsl(var(--primary))] rounded-full flex items-center justify-center text-white hover:bg-[hsl(var(--primary))]/80 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[hsl(var(--primary))] rounded-full flex items-center justify-center text-white hover:bg-[hsl(var(--primary))]/80 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-8 h-8 bg-[hsl(var(--primary))] rounded-full flex items-center justify-center text-white hover:bg-[hsl(var(--primary))]/80 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("destinations")}
                  className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors text-left"
                >
                  Destinations
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("packages")}
                  className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors text-left"
                >
                  Travel Packages
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("booking")}
                  className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors text-left"
                >
                  Book Now
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-4">Support</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors">
                  Travel Insurance
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors">
                  Cancellation Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-[hsl(var(--primary))] transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>
            &copy; 2024 Malang Explorer. All rights reserved. | Licensed Tour
            Operator ID: 123456789
          </p>
        </div>
      </div>
    </footer>
  );
}
