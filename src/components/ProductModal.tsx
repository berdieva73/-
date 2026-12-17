import { useEffect, useState } from 'react';
import { Check, ShoppingBag, X } from 'lucide-react';
import { CakeProduct, CartItem, formatKGS } from '../data/cakes';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: CakeProduct | null;
  onClose: () => void;
  onAddToCart: (item: CartItem) => void;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedWeightId, setSelectedWeightId] = useState<string>('');
  const [cardNote, setCardNote] = useState('');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedWeightId(product.weights[0].id);
      setCardNote('');
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const activeWeight =
    product.weights.find((w) => w.id === selectedWeightId) ||
    product.weights[0];

  const handleAdd = () => {
    const cleanNote = cardNote.trim();
    onAddToCart({
      cartKey: `${product.id}-${activeWeight.id}-${cleanNote}`,
      productId: product.id,
      name: product.name,
      category: product.category,
      weightLabel: `${activeWeight.label} (${activeWeight.servings})`,
      unitPrice: activeWeight.price,
      quantity: 1,
      image: product.image,
      note: cleanNote || undefined,
    });
    setAddedFeedback(true);
    setTimeout(() => {
      setAddedFeedback(false);
      onClose();
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF9F7] border border-[#E5E2DC] rounded-md shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Терезени жабуу"
          className="absolute top-4 right-4 z-10 p-2 bg-white/90 hover:bg-white text-[#181615] rounded-full border border-[#E5E2DC] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Left: Product Photography */}
        <div className="md:col-span-6 bg-[#F2F0EC] min-h-[260px] md:min-h-full">
          <ResilientImage
            src={product.image}
            alt={product.name}
            fallbackTitle={product.name}
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6560] mb-2">
              {product.category} · {product.availability}
            </p>
            <h2
              id="product-modal-title"
              className="font-display text-3xl font-medium text-[#181615] leading-tight mb-2"
            >
              {product.name}
            </h2>
            <p className="text-sm text-[#6B6560] leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Weight Selector */}
            <div className="mb-5">
              <span className="block text-xs font-semibold text-[#181615] mb-2.5">
                Салмагын тандаңыз
              </span>
              <div className="grid grid-cols-3 gap-2.5">
                {product.weights.map((weight) => {
                  const active = weight.id === activeWeight.id;
                  return (
                    <button
                      key={weight.id}
                      type="button"
                      onClick={() => setSelectedWeightId(weight.id)}
                      className={`p-3 text-left rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'border-[#6D1D2E] bg-[#6D1D2E]/[0.05]'
                          : 'border-[#E5E2DC] bg-white hover:border-[#181615]'
                      }`}
                    >
                      <span className="block text-xs font-semibold text-[#181615]">
                        {weight.label}
                      </span>
                      <span className="block text-[11px] text-[#6B6560] mt-0.5">
                        {weight.servings}
                      </span>
                      <span className="block text-xs font-semibold text-[#6D1D2E] tabular-nums mt-1.5">
                        {formatKGS(weight.price)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Greeting Card Note */}
            <div className="mb-5">
              <label
                htmlFor="modal-card-note"
                className="block text-xs font-semibold text-[#181615] mb-1.5"
              >
                Открыткага каалоо-тилек (бекер)
              </label>
              <input
                id="modal-card-note"
                type="text"
                maxLength={80}
                value={cardNote}
                onChange={(e) => setCardNote(e.target.value)}
                placeholder="Мисалы: Сүйүктүү апама, чын жүрөктөн!"
                className="w-full px-3.5 py-2 text-sm bg-white border border-[#E5E2DC] rounded-md text-[#181615] placeholder:text-[#9A938C] focus:outline-none focus:border-[#6D1D2E]"
              />
            </div>

            {/* Ingredients & Storage */}
            <div className="pt-4 border-t border-[#E5E2DC] space-y-2 text-xs text-[#6B6560]">
              <p>
                <strong className="font-semibold text-[#181615]">Курамы:</strong>{' '}
                {product.ingredients.join(', ')}
              </p>
              <p>
                <strong className="font-semibold text-[#181615]">
                  Аллергендер:
                </strong>{' '}
                {product.allergens}
              </p>
              <p>
                <strong className="font-semibold text-[#181615]">
                  Сактоо:
                </strong>{' '}
                {product.storageNote}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E5E2DC] flex items-center justify-between gap-4">
            <div>
              <span className="block text-[11px] text-[#6B6560]">
                Жалпы сумма
              </span>
              <span className="font-display text-2xl font-semibold text-[#181615] tabular-nums">
                {formatKGS(activeWeight.price)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#6D1D2E] text-white text-sm font-medium rounded-md hover:bg-[#551523] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Кошулду</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                  <span>Себетке кошуу</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
