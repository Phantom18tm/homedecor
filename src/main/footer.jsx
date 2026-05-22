"use client";
import React from "react";
import { IconBrandFacebook, IconBrandInstagram, IconBrandTwitter, IconMail, IconPhone, IconMapPin } from "@tabler/icons-react";

export function FooterDemo() {
  return (
    <footer className="mt-16 sm:mt-20 md:mt-20 bg-black text-white py-8 sm:py-12 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10">
          
          {/* Company Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold font-Michroma mb-3 sm:mb-4">Pixel Decor</h3>
            <p className="text-neutral-400 text-xs sm:text-sm font-Michroma">
              Transform your space with premium home decor solutions. From luxury to modern designs, we have it all.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold font-Michroma mb-3 sm:mb-4">Quick Links</h4>
            <ul className="space-y-1 sm:space-y-2">
              <li><a href="/" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Home</a></li>
              <li><a href="/about" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">About Us</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Services</a></li>
              <li><a href="/contact" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Contact</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold font-Michroma mb-3 sm:mb-4">Our Services</h4>
            <ul className="space-y-1 sm:space-y-2">
              <li><a href="#" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Wooden Flooring</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Wallpapers</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Artificial Grass</a></li>
              <li><a href="#" className="text-neutral-400 hover:text-white transition font-Michroma text-xs sm:text-sm">Glass Films</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base sm:text-lg font-semibold font-Michroma mb-3 sm:mb-4">Get In Touch</h4>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2">
                <IconPhone className="h-3 w-3 sm:h-4 sm:w-4 text-teal-500" />
                <span className="text-neutral-400 text-xs sm:text-sm font-Michroma">+1 234 567 8900</span>
              </div>
              <div className="flex items-center gap-2">
                <IconMail className="h-3 w-3 sm:h-4 sm:w-4 text-teal-500" />
                <span className="text-neutral-400 text-xs sm:text-sm font-Michroma">info@pixeldecor.com</span>
              </div>
              <div className="flex items-center gap-2">
                <IconMapPin className="h-3 w-3 sm:h-4 sm:w-4 text-teal-500" />
                <span className="text-neutral-400 text-xs sm:text-sm font-Michroma">123 Design St, City</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-neutral-800 my-6 sm:my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          
          {/* Copyright */}
          <p className="text-neutral-500 text-xs sm:text-sm font-Michroma text-center sm:text-left">
            &copy; 2024 Pixel Decor. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4">
            <a href="#" className="text-neutral-400 hover:text-teal-500 transition">
              <IconBrandFacebook className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <a href="#" className="text-neutral-400 hover:text-teal-500 transition">
              <IconBrandInstagram className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
            <a href="#" className="text-neutral-400 hover:text-teal-500 transition">
              <IconBrandTwitter className="h-4 w-4 sm:h-5 sm:w-5" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
