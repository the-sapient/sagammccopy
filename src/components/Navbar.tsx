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
        <div className="flex items-center justify-between h-20 gap-3">
          
          {/* Logo */}
          <button 
            onClick={() => scrollToSection('overview')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none min-w-0 shrink-0"
          >
            <MMCLogo variant="horizontal" iconSize="w-9 h-9 sm:w-10 sm:h-10" />
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2 text-xs xl:text-sm font-medium">
            <button
              onClick={() => scrollToSection('problem')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              The Crisis
            </button>

            <button
              onClick={() => scrollToSection('difference')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              Why MMC
            </button>

            <button
              onClick={() => scrollToSection('curriculum')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              Curriculum
            </button>

            <button
              onClick={() => scrollToSection('vault')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              System Vault
            </button>

            <button
              onClick={() => scrollToSection('founder')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              Mentorship
            </button>

            <button
              onClick={() => scrollToSection('pricing-section')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-embergold font-bold hover:bg-amber-500/10 transition-colors cursor-pointer whitespace-nowrap"
            >
              Pricing
            </button>

            <button
              onClick={() => scrollToSection('faq')}
              className="px-2.5 xl:px-3 py-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-900/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              FAQ
            </button>
          </nav>

          {/* Prominent CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <button
              onClick={handleEnrollClick}
              className="relative group px-4 xl:px-5 py-2.5 rounded-xl font-bold text-xs xl:text-sm bg-embergold hover:bg-embergold/90 text-obsidian shadow-lg shadow-embergold/10 hover:shadow-embergold/20 active:scale-[0.99] transition-all duration-150 flex items-center gap-2 cursor-pointer font-display whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 fill-obsidian animate-pulse shrink-0" />
              Enroll Now • ₦70,000 NGN
            </button>
          </div>

          {/* Tablet / Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              onClick={handleEnrollClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl font-bold text-xs bg-embergold hover:bg-embergold/90 text-obsidian shadow-md transition-all cursor-pointer font-display whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5 fill-obsidian shrink-0" />
              Enroll Now
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-300 hover:text-white hover:bg-slate-900 rounded-xl transition-colors cursor-pointer"
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-900/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-1.5 max-h-[calc(100vh-5rem)] overflow-y-auto animate-in slide-in-from-top duration-200">
          <button
            onClick={() => scrollToSection('overview')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            Top
          </button>
          <button
            onClick={() => scrollToSection('problem')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            The Market Crisis
          </button>
          <button
            onClick={() => scrollToSection('difference')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            The MMC Difference
          </button>
          <button
            onClick={() => scrollToSection('curriculum')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            Curriculum &amp; Mysteries
          </button>
          <button
            onClick={() => scrollToSection('vault')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            ₦500k System Vault
          </button>
          <button
            onClick={() => scrollToSection('founder')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            Meet the Brains Behind It
          </button>
          <button
            onClick={() => scrollToSection('pricing-section')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-embergold font-bold hover:bg-slate-800 text-sm cursor-pointer"
          >
            Enrollment Pricing
          </button>
          <button
            onClick={() => scrollToSection('payment')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-emerald-400 font-bold hover:bg-slate-800 text-sm cursor-pointer"
          >
            Payment Details
          </button>
          <button
            onClick={() => scrollToSection('faq')}
            className="w-full text-left px-4 py-3 min-h-[44px] rounded-xl text-slate-200 font-medium hover:bg-slate-800 text-sm cursor-pointer"
          >
            Frequently Asked Questions
          </button>

          <div className="pt-3">
            <button
              onClick={handleEnrollClick}
              className="w-full py-3.5 px-4 min-h-[48px] font-extrabold text-center bg-embergold hover:bg-embergold/90 text-obsidian rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm font-display cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-obsidian shrink-0" />
              Enroll Now • ₦70,000 NGN
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
