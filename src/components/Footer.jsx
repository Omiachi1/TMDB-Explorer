import React from "react";
import { Github, Instagram, Twitter, Youtube, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-300 py-10 mt-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-indigo-600">🎥 TMDB<span className="text-white">Explorer</span> </h2>
            <p className="text-gray-400 mt-2 max-w-sm">
              Discover popular, top-rated, and upcoming movies — all in one place.  
              Your portal to the cinematic universe.
            </p>
          </div>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 text-center md:text-left">
            <div>
              <h3 className="font-semibold text-white mb-2">Explore</h3>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-yellow-400">Now Playing</a></li>
                <li><a href="#" className="hover:text-yellow-400">Top Rated</a></li>
                <li><a href="#" className="hover:text-yellow-400">Upcoming</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-2">About</h3>
              <ul className="space-y-1">
                <li><a href="#" className="hover:text-yellow-400">About Us</a></li>
                <li><a href="#" className="hover:text-yellow-400">Contact</a></li>
                <li><a href="#" className="hover:text-yellow-400">Support</a></li>
              </ul>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex space-x-4 justify-center md:justify-end">
            <a href="#" className="hover:text-yellow-400"><Twitter /></a>
            <a href="#" className="hover:text-yellow-400"><Instagram /></a>
            <a href="#" className="hover:text-yellow-400"><Youtube /></a>
            <a href="#" className="hover:text-yellow-400"><Github /></a>
            <a href="#" className="hover:text-yellow-400"><Mail /></a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} OmiachiTech. All rights reserved.</p>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;
