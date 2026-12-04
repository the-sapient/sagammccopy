import React, { useState } from 'react';
import { X, ShieldCheck, Copy, Check, MessageSquare, Landmark } from 'lucide-react';
import { Product } from '../types';

const WHATSAPP_PAYMENT_URL = 'https://wa.link/ezxff5';
const OPAY_ACCOUNT_NUMBER = '9042447293';

interface CheckoutModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ product, isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !product) return null;

  const handleCopyAccountNumber = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(OPAY_ACCOUNT_NUMBER);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = OPAY_ACCOUNT_NUMBER;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian/85 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition-colors z-20 cursor-pointer"
          aria-label="Close checkout"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Order Summary */}
        <div className="col-span-12 md:col-span-5 bg-slate-950 p-6 md:p-8 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-between">
          <div>
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-embergold/10 text-embergold border border-embergold/20 rounded-md">
              {product.badge}
            </span>
            <h4 className="text-xl font-bold text-white mt-3 mb-2">
              {product.name}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              {product.shortDescription}
            </p>

            <div className="space-y-3 py-4 border-y border-slate-800/80 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Lifetime System Access</span>
                <span className="font-semibold text-white">₦70,000 NGN</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Daily Personal Mentorship</span>
                <span className="text-emerald-400 font-medium">Included</span>
              </div>
            </div>
          </div>

          <div className="pt-6">
            <div className="flex justify-between items-baseline mb-4">
              <span className="text-sm text-slate-300 font-semibold">Course Price</span>
              <div className="text-right">
                <span className="text-2xl font-bold text-amber-400">₦70,000 NGN</span>
                <span className="text-xs text-slate-500 block">One-time payment</span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-slate-400 bg-slate-900/80 p-3 rounded-xl border border-slate-800/80">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              Instant confirmation via WhatsApp after transfer.
            </div>
          </div>
        </div>

        {/* Right Column: OPay Bank Transfer Details */}
        <div className="col-span-12 md:col-span-7 p-6 md:p-8 space-y-5">
          <div>
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full">
              Payment Method
            </span>
            <h4 className="text-lg font-bold text-white flex items-center gap-2 mt-2">
              <Landmark className="w-5 h-5 text-emerald-400" />
              Send Payment To
            </h4>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 space-y-3 text-xs font-mono">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Bank</span>
              <span className="text-white font-bold">OPay</span>
            </div>
            <div className="flex flex-wrap justify-between items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 p-2.5 rounded-lg">
              <span className="text-slate-300">Account Number</span>
              <div className="flex items-center gap-2">
                <span className="text-emerald-400 font-bold text-sm select-all">{OPAY_ACCOUNT_NUMBER}</span>
                <button
                  type="button"
                  onClick={handleCopyAccountNumber}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-[11px] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Account Name</span>
              <span className="text-white font-bold text-right">Chidiebube Nicholas Divine</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Amount</span>
              <span className="text-amber-400 font-bold text-sm">₦70,000 NGN</span>
            </div>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Transfer <strong className="text-amber-400">₦70,000</strong> to the OPay account above, then click below to send your payment confirmation on WhatsApp.
          </p>

          <a
            href={WHATSAPP_PAYMENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3.5 px-5 font-bold bg-[#25D366] hover:bg-[#22c35e] text-slate-950 rounded-xl shadow-lg flex items-center justify-center gap-2 text-sm transition-all"
          >
            <MessageSquare className="w-4 h-4 fill-slate-950" />
            <span>Send Payment Confirmation on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
