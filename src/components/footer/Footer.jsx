import { Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    'Learn': ['All Courses', 'Stock Trading', 'Crypto Trading', 'Forex Trading', 'Options Trading', 'Free Resources'],
    'Company': ['About Us', 'Our Instructors', 'Success Stories', 'Blog', 'Careers', 'Press Kit'],
    'Support': ['Help Center', 'Contact Us', 'FAQ', 'Community Forum', 'Student Portal', 'Live Chat'],
    'Legal': ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'Refund Policy', 'Disclaimer'],
  };

  const socialLinks = [
    { icon: Facebook, href: '#' },
    { icon: Twitter, href: '#' },
    { icon: Instagram, href: '#' },
    { icon: Linkedin, href: '#' },
    { icon: Youtube, href: '#' },
  ];

  return (
    <footer className="bg-black border-t border-gray-800 text-gray-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 py-12 sm:py-16 md:py-20 lg:py-24 max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-8 sm:gap-10 md:gap-12 mb-10 sm:mb-12 md:mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 sm:col-span-2">
            <div className="mb-6">
              <img src="/logo.png" alt="Zone FX" className="h-12 sm:h-14 md:h-16 w-auto" />
            </div>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 mb-6 sm:mb-8 max-w-md leading-relaxed">
              Empowering traders worldwide with professional education and proven strategies for financial success.
            </p>
            <div className="flex gap-4 sm:gap-5">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gray-900 border border-gray-800 rounded-lg flex items-center justify-center hover:bg-green-950 hover:border-green-800 transition-colors"
                  >
                    <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white mb-4 sm:mb-6 text-base sm:text-lg md:text-xl">{category}</h3>
              <ul className="space-y-3 sm:space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm sm:text-base md:text-lg text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 sm:pt-10 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-5">
            <p className="text-gray-400 text-sm sm:text-base md:text-lg">
              © 2025 Zone FX. All rights reserved.
            </p>
            <div className="flex gap-5 sm:gap-6 md:gap-8 text-sm sm:text-base md:text-lg">
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                Terms
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                Privacy
              </a>
              <a href="#" className="text-gray-400 hover:text-green-500 transition-colors">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-gray-950 border-t border-gray-900 py-4 sm:py-5 md:py-6">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 max-w-7xl">
          <p className="text-xs sm:text-sm md:text-base text-gray-500 text-center leading-relaxed">
            <span className="text-red-500">⚠</span> Disclaimer: Trading involves risk and is not suitable for all investors. Past performance is not indicative of future results. 
            Please consult with a financial advisor before making investment decisions.
          </p>
        </div>
      </div>
    </footer>
  );
}

