import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { AtelierSection } from './components/AtelierSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CustomCakeBuilder } from './components/CustomCakeBuilder';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProductModal } from './components/ProductModal';
import { CakeProduct, CartItem, SavedOrder } from './data/cakes';

const CART_STORAGE_KEY = 'saltanat_cart_v1';
const ORDERS_STORAGE_KEY = 'saltanat_orders_v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<SavedOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as SavedOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [selectedProduct, setSelectedProduct] = useState<CakeProduct | null>(
    null
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2600);
  };

  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.cartKey === newItem.cartKey);
      if (existing) {
        return prev.map((i) =>
          i.cartKey === newItem.cartKey
            ? { ...i, quantity: i.quantity + newItem.quantity }
            : i
        );
      }
      return [...prev, newItem];
    });
    showToast(`«${newItem.name}» себетке кошулду`);
  };

  const handleQuickAdd = (product: CakeProduct) => {
    const defaultWeight = product.weights[0];
    handleAddToCart({
      cartKey: `${product.id}-${defaultWeight.id}-`,
      productId: product.id,
      name: product.name,
      category: product.category,
      weightLabel: `${defaultWeight.label} (${defaultWeight.servings})`,
      unitPrice: defaultWeight.price,
      quantity: 1,
      image: product.image,
    });
  };

  const handleUpdateQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const handlePlaceOrder = (order: SavedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F7] text-[#181615]">
      <Header cartCount={totalCount} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <CatalogSection
          onSelectProduct={setSelectedProduct}
          onQuickAdd={handleQuickAdd}
        />
        <CustomCakeBuilder onAddCustomToCart={handleAddToCart} />
        <AtelierSection />
      </main>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        orders={orders}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
      />

      {/* Non-intrusive Cart Feedback Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 bg-[#181615] text-white text-xs sm:text-sm px-4 py-3 rounded-md shadow-lg border border-white/10"
        >
          <Check className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
          <span>{toastMessage}</span>
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="ml-2 text-xs font-semibold text-[#C5A059] hover:underline whitespace-nowrap cursor-pointer"
          >
            Себетти ачуу
          </button>
        </div>
      )}
    </div>
  );
}
