import { useState } from 'react';
import { Product } from './types';
import { PRODUCTS_DATA } from './data/products';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MMCProductView } from './components/MMCProductView';
import { JoinModal } from './components/JoinModal';
import { CheckoutModal } from './components/CheckoutModal';

export default function App() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);

  const mmcProduct = PRODUCTS_DATA['mystery-mastery'];

  const handleOpenCheckout = (prod: Product) => {
    const paymentEl = document.getElementById('payment');
    if (paymentEl) {
      paymentEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setCheckoutProduct(prod);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-slate-950 font-sans overflow-x-clip">
      
      {/* Fixed Top Navbar */}
      <Navbar
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={handleOpenCheckout}
      />

      {/* Main Single Page Landing - Copywriting Community ONLY */}
      <main className="transition-opacity duration-300">
        <MMCProductView
          product={mmcProduct}
          onOpenCheckout={handleOpenCheckout}
        />
      </main>

      {/* Footer */}
      <Footer
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
        onOpenCheckout={handleOpenCheckout}
      />

      {/* Join Collective Modal */}
      <JoinModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />

      {/* Realistic Checkout Modal */}
      <CheckoutModal
        product={checkoutProduct}
        isOpen={!!checkoutProduct}
        onClose={() => setCheckoutProduct(null)}
      />

    </div>
  );
}
