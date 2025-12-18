"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Menu, Phone, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="relative h-20 w-64">
              <Image
                src="/assets/MacMac Excavators.png"
                alt="MacMac Excavators"
                fill
                className="object-contain"
                priority
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-slate-700 hover:text-orange-600 font-medium">
              Home
            </Link>
            <Link href="/excavators" className="text-slate-700 hover:text-orange-600 font-medium">
              Excavators
            </Link>
            <Link href="/about" className="text-slate-700 hover:text-orange-600 font-medium">
              About
            </Link>
            <Link href="/contact" className="text-slate-700 hover:text-orange-600 font-medium">
              Contact
            </Link>
            <a 
              href="tel:1300000000" // Placeholder
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-md font-semibold flex items-center gap-2 transition-colors"
            >
              <Phone size={18} />
              <span>1300 MAC MAC</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-slate-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-100">
            <div className="flex flex-col space-y-4">
              <Link 
                href="/" 
                className="text-slate-700 hover:text-orange-600 font-medium block"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/excavators" 
                className="text-slate-700 hover:text-orange-600 font-medium block"
                onClick={() => setIsMenuOpen(false)}
              >
                Excavators
              </Link>
              <Link 
                href="/about" 
                className="text-slate-700 hover:text-orange-600 font-medium block"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="text-slate-700 hover:text-orange-600 font-medium block"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

