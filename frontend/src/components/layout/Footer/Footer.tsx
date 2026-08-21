import React from "react";
import { Link } from "react-router-dom";
import { commonData } from "@/constants/commonData";

const Footer: React.FC = () => {
  const { footer } = commonData;

  return (
    <footer className="bg-gray-50 border-t border-gray-100 py-12 md:py-20 font-sans">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Logo and Tagline */}
          <div className="space-y-4">
            <h1 className="text-2xl font-bold text-gray-800">{footer.logo}</h1>
            <p className="text-gray-500 max-w-xs">{footer.tagline}</p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-x-8 gap-y-4 items-center">
            {footer.links.map((link, idx) => (
              <Link
                key={idx}
                to={link.url}
                className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
              >
                {link.text}
              </Link>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex items-center space-x-4 md:justify-end">
            {[
              { icon: "fa-facebook-f", url: "#" },
              { icon: "fa-instagram", url: "#" },
              { icon: "fa-linkedin-in", url: "#" },
            ].map((social, idx) => (
              <a
                key={idx}
                href={social.url}
                className="w-10 h-10 rounded-full bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-blue-600 hover:border-blue-600 hover:shadow-md transition-all"
              >
                <i className={`fab ${social.icon}`}></i>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">{footer.copyright}</p>
          <div className="flex items-center space-x-6 text-sm text-gray-400">
            <Link to="/" className="hover:text-blue-600">
              Privacy Policy
            </Link>
            <Link to="/" className="hover:text-blue-600">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
