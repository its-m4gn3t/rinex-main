import React from 'react';
import { Link } from 'react-router-dom';
import footerBg from "../assets/image/img8.jpg" // Update the path to your image

function Footer() {
  return (
    <footer
      className=" py-16 bg-cover bg-center relative text-[#023048]"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="absolute inset-0 bg-[#B8B7B4]/80 z-0" /> {/* Overlay */}
      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {/* Column 1: Brand */}
          <div>
            <h3 className="font-semibold  text-4xl mb-2">Rinex</h3>
            <p className="text-sm mb-4 italic ">Revolutionizing wellness, one ring at a time.</p>
            <div className="space-y-2 text-sm">
              <Link to="/about" className="hover:text-white transition">About Us</Link>
              <Link to="/contact" className="hover:text-white transition">Contact</Link>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-bold mb-4 text-2xl">Quick Links</h4>
            <div className="space-y-2 text-sm flex flex-col">
              <Link to="/" className="hover:text-white transition">Home</Link>
              <Link to="/why" className="hover:text-white transition">Why Smart Ring</Link>
              <Link to="/gallery" className="hover:text-white transition">Gallery</Link>
              <Link to="/shop" className="hover:text-white transition">Shop</Link>
            </div>
          </div>

          {/* Column 3: Product Highlights */}
          <div>
            <h4 className="font-bold mb-4 text-2xl">Features</h4>
            <div className="space-y-2 text-sm ">
              <p>24/7 Health Tracking</p>
              <p>Sleep Monitoring</p>
              <p>AI-Powered Insights</p>
              <p>App Connectivity</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-600 pt-8 flex flex-col md:flex-row justify-between items-center text-sm ">
          <p>© 2024 Rinex Smart Ring. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Use</span>
            <span className="hover:text-white cursor-pointer">Cookie Settings</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
