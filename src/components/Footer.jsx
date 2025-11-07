import React from "react";
import {
  FaLinkedinIn,
  FaGithub,
  FaInstagram,
  FaXTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#0e1625] text-gray-300 pt-16 pb-8 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-blue-500 to-orange-400 p-2 rounded-lg">
              <span className="text-white font-bold text-xl">G</span>
            </div>
            <h2 className="text-white font-extrabold text-2xl">
              Genius <span className="text-gray-100">Tech</span>
            </h2>
          </div>
          <p className="text-gray-400 leading-relaxed mb-6">
            Turning ideas into digital reality. We specialize in creating
            innovative solutions that drive growth and success for businesses
            worldwide.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a
              href="#"
              className="bg-[#1a2436] p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-orange-400 transition-all duration-300"
            >
              <FaLinkedinIn className="text-white text-lg" />
            </a>
            <a
              href="#"
              className="bg-[#1a2436] p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-orange-400 transition-all duration-300"
            >
              <FaGithub className="text-white text-lg" />
            </a>
            <a
              href="#"
              className="bg-[#1a2436] p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-orange-400 transition-all duration-300"
            >
              <FaInstagram className="text-white text-lg" />
            </a>
            <a
              href="#"
              className="bg-[#1a2436] p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-500 hover:to-orange-400 transition-all duration-300"
            >
              <FaXTwitter className="text-white text-lg" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Services
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Portfolio
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
          <ul className="space-y-3">
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Web Development
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Mobile Apps
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                UI/UX Design
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Brand Design
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition-colors">
                Custom Software
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400 gap-4">
        <p>© 2025 Genius Tech. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">
            Privacy Policy
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Terms of Service
          </a>
          <a href="#" className="hover:text-white transition-colors">
            Website Builder
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
