import React, { useState } from 'react';
import { Sparkles, Menu, X } from 'lucide-react';
import { ViewId, Product } from '../types';
import { MMCLogo } from './MMCLogo';
import { PRODUCTS_DATA } from '../data/products';

interface NavbarProps {
  currentView?: ViewId;
  onSwitchView?: (view: ViewId) => void;
  onOpenJoinModal: () => void;
  onOpenCheckout?: (product: Product) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenJoinModal, onOpenCheckout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const mmcProduct = PRODUCTS_DATA['mystery-mastery'];

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEnrollClick = () => {
    setIsMobileMenuOpen(false);
    const paymentEl = document.getElementById('payment');
    if (paymentEl) {
      paymentEl.scrollIntoView({ behavior: 'smooth' });
    } else if (onOpenCheckout && mmcProduct) {
      onOpenCheckout(mmcProduct);
    } else {
      onOpenJoinModal();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-obsidian/95 backdrop-blur-lg border-b border-slate-800/80 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('overview')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <MMCLogo variant="horizontal" />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-xs lg:text-sm font-medium">
            <button
              onClick={() => scrollToSection('problem')}
              className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              The Crisis
            </button>

            <button
              onClick={() => scrollToSection('difference')}
              className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              Why MMC
            </button>

            <button
              onClick={() => scrollToSection('curriculum')}
              className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              Curriculum
            </button>

            <button
              onClick={() => scrollToSection('vault')}
              className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              System Vault
            </button>

            <button
              onClick={() => scrollToSection('founder')}
              className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              Mentorship
            </button>

            <button
              onClick={() => scrollToSection('pricing-section')}
              className="px-3 py-2 rounded-xl text-embergold font-bold hover:bg-amber-500/10 transition-colors cursor-pointer"
            >
              Pricing
            </button>

            <button
              onClick={() => scrollToSection('faq')}
              className="px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer"
            >
              FAQ
            </button>
          </nav>

          {/* Prominent CTA */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={handleEnrollClick}
              className="relative group px-5 py-2.5 rounded-xl font-bold text-xs lg:text-sm bg-embergold hover:bg-embergold/90 text-obsidian shadow-lg shadow-embergold/10 hover:shadow-embergold/20 active:scale-[0.99] transition-all duration-150 flex items-center gap-2 cursor-pointer font-display"
            >
              <Sparkles className="w-4 h-4 fill-obsidian animate-pulse" />
              Enroll Now • ₦70,000 NGN
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 text-slate-300 hover:text-white hover:bg-slate-900 rounded-xl transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top duration-200">
          <button
            onClick={() => scrollToSection('overview')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            Top
          </button>
          <button
            onClick={() => scrollToSection('problem')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            The Market Crisis
          </button>
          <button
            onClick={() => scrollToSection('difference')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            The MMC Difference
          </button>
          <button
            onClick={() => scrollToSection('curriculum')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            Curriculum &amp; Mysteries
          </button>
          <button
            onClick={() => scrollToSection('vault')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            ₦500k System Vault
          </button>
          <button
            onClick={() => scrollToSection('founder')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            Meet the Brains Behind It
          </button>
          <button
            onClick={() => scrollToSection('pricing-section')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-embergold font-bold hover:bg-slate-800 text-sm"
          >
            Enrollment Pricing
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="w-full text-left px-4 py-2.5 rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm"
          >
            Frequently Asked Questions
          </button>

          <div className="pt-4">
            <button
              onClick={handleEnrollClick}
              className="w-full py-3.5 px-4 font-extrabold text-center bg-embergold text-obsidian rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm font-display"
            >
              <Sparkles className="w-4 h-4 fill-obsidian" />
              Enroll Now • ₦70,000 NGN
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
