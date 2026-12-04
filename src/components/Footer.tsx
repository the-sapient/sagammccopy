import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';
import { ViewId, Product } from '../types';
import { MMCLogo } from './MMCLogo';
import { PRODUCTS_DATA } from '../data/products';

interface FooterProps {
  onSwitchView?: (view: ViewId) => void;
  onOpenJoinModal: () => void;
  onOpenCheckout?: (product: Product) => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenJoinModal, onOpenCheckout }) => {
  const mmcProduct = PRODUCTS_DATA['mystery-mastery'];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleEnrollClick = () => {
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
    <footer className="bg-obsidian border-t border-slate-900 text-slate-400 pt-14 sm:pt-16 pb-10 sm:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 pb-12 border-b border-slate-900">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <MMCLogo variant="horizontal" iconSize="w-9 h-9" />
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Africa's ONLY Copywriting &amp; Marketing Psychology Community with Daily, Personalised Mentorship under expert co-owners.
            </p>
            <div className="flex items-center gap-2 text-xs text-embergold font-medium pt-2">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Direct Daily Mentorship &amp; Verified Community Tag</span>
            </div>
          </div>

          {/* Core Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => scrollToSection('problem')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  The Market Crisis
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('difference')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  The MMC Difference
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('curriculum')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  Curriculum &amp; Mysteries
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('vault')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  ₦500k System Vault
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('founder')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  Meet the Brains Behind It
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('pricing-section')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  Enrollment Pricing
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('payment')} className="hover:text-embergold transition-colors cursor-pointer text-left py-0.5">
                  Payment Method
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Enrollment Banner */}
          <div className="md:col-span-4 bg-slate-900/80 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-embergold text-xs font-semibold uppercase mb-2">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                Lifetime Mentorship Access
              </div>
              <h5 className="text-white font-bold text-base mb-1">
                Mystery Mastery Community (MMC)
              </h5>
              <p className="text-xs text-slate-400">
                Unlock subconscious buying triggers, daily copy feedback, and client positioning for a one-time fee of ₦70,000 NGN.
              </p>
            </div>
            <button
              onClick={handleEnrollClick}
              className="w-full py-3.5 px-4 min-h-[44px] bg-embergold hover:bg-embergold/90 text-obsidian font-bold text-xs sm:text-sm rounded-xl transition-all cursor-pointer shadow-md shadow-embergold/10 text-center font-display"
            >
              Enroll Now • ₦70,000 NGN
            </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} Mystery Mastery Community (MMC) - Copywriting &amp; Marketing Psychology.
          </div>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-400 cursor-pointer">Earnings Disclaimer</span>
            <a href="mailto:mmcsupport123@gmail.com" className="hover:text-slate-400 cursor-pointer">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
