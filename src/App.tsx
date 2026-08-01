import React, { useState, useMemo } from 'react';
import { CATEGORIES, PRODUCTS, CAFE_INFO } from './data/cafeData';
import { Product, CartItem } from './types';
import { Header } from './components/Header';
import { CategoryList } from './components/CategoryList';
import { ProductSlider } from './components/ProductSlider';
import { SpecialOffersSlider } from './components/SpecialOffersSlider';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { WaiterCallModal } from './components/WaiterCallModal';
import { MoreSection } from './components/MoreSection';
import { BottomNavBar, TabType } from './components/BottomNavBar';
import { CheckCircle2, ShoppingBag, Sparkles, Flame, Coffee } from 'lucide-react';
import { toPersianDigits, formatPrice } from './utils/persianUtils';

export default function App() {
  // Navigation & View States
  const [activeTab, setActiveTab] = useState<TabType>('menu');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>('slider');
  const [searchQuery, setSearchQuery] = useState('');
  const [showOnlyOffers, setShowOnlyOffers] = useState(false);

  // Table & Cart States
  const [tableNumber, setTableNumber] = useState(4);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWaiterModalOpen, setIsWaiterModalOpen] = useState(false);

  // Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Toast Feedback State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // Filtered Products for the category slider
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      // Category Match
      const matchesCategory =
        selectedCategoryId === 'all' || product.categoryId === selectedCategoryId;

      // Search Match
      const matchesSearch =
        !searchQuery.trim() ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());

      // Offers Filter
      const matchesOffers = !showOnlyOffers || product.isOffer || (product.discountPrice && product.discountPrice < product.price);

      return matchesCategory && matchesSearch && matchesOffers;
    });
  }, [selectedCategoryId, searchQuery, showOnlyOffers]);

  // Selected Category Object
  const currentCategory = useMemo(() => {
    return CATEGORIES.find((c) => c.id === selectedCategoryId);
  }, [selectedCategoryId]);

  // Count items per category
  const getCategoryCount = (catId: string) => {
    if (catId === 'all') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.categoryId === catId).length;
  };

  // Add Item to Cart
  const handleAddToCart = (cartItem: CartItem) => {
    setCartItems((prev) => [...prev, cartItem]);
    showToast(`«${cartItem.product.name}» به سفارش اضافه شد ✨`);
  };

  // Quick Add handler from card button
  const handleQuickAdd = (product: Product, e: React.MouseEvent) => {
    e.stopPropagation();
    const hasDiscount = product.discountPrice && product.discountPrice < product.price;
    const finalPrice = hasDiscount ? product.discountPrice! : product.price;

    const newItem: CartItem = {
      product,
      quantity: 1,
      totalPrice: finalPrice
    };

    setCartItems((prev) => [...prev, newItem]);
    showToast(`«${product.name}» به سبد اضافه شد`);
  };

  // Cart operations
  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveItem(index);
      return;
    }
    setCartItems((prev) =>
      prev.map((item, i) => {
        if (i === index) {
          const unitPrice = item.totalPrice / item.quantity;
          return {
            ...item,
            quantity: newQty,
            totalPrice: unitPrice * newQty
          };
        }
        return item;
      })
    );
  };

  const handleRemoveItem = (index: number) => {
    setCartItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cartItems.reduce((acc, item) => acc + item.totalPrice, 0);
  const totalOffersCount = PRODUCTS.filter((p) => p.isOffer || (p.discountPrice && p.discountPrice < p.price)).length;

  return (
    <div className="min-h-screen bg-[#0c0a09] text-[#e5d5c0] flex flex-col font-['Vazirmatn'] relative pb-20 selection:bg-[#d4a373] selection:text-[#1a1715]">
      {/* Toast Notification Floating Banner */}
      {toastMessage && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#1a1715] text-[#d4a373] text-xs font-bold px-4 py-2.5 rounded-2xl shadow-2xl border border-[#d4a373]/40 flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-300 pointer-events-none">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Container - Mobile Centered Frame on Desktop */}
      <div className="w-full max-w-md mx-auto bg-[#1a1715] min-h-screen shadow-2xl border-x border-[#2a2622] flex flex-col justify-between">
        {/* Top Sticky Header */}
        <Header
          cafeInfo={CAFE_INFO}
          tableNumber={tableNumber}
          setTableNumber={setTableNumber}
          onOpenWaiterModal={() => setIsWaiterModalOpen(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          showOnlyOffers={showOnlyOffers}
          setShowOnlyOffers={setShowOnlyOffers}
          favoriteCount={0}
        />

        {/* Tab Content Router */}
        {activeTab === 'menu' && (
          <main className="flex-1 space-y-2 pb-6">
            {/* 1. Category Chips Bar */}
            <CategoryList
              categories={CATEGORIES}
              selectedCategoryId={selectedCategoryId}
              onSelectCategory={(id) => setSelectedCategoryId(id)}
              getCategoryCount={getCategoryCount}
            />

            {/* 2. Main Product Slider (Updates when selecting category) */}
            <ProductSlider
              category={currentCategory}
              products={filteredProducts}
              onSelectProduct={(product) => setSelectedProduct(product)}
              onQuickAdd={handleQuickAdd}
              viewMode={viewMode}
              setViewMode={setViewMode}
            />

            {/* 3. Lower Special Offers Slider */}
            <SpecialOffersSlider
              products={PRODUCTS}
              onSelectProduct={(product) => setSelectedProduct(product)}
              onQuickAdd={handleQuickAdd}
            />
          </main>
        )}

        {/* Offers Tab View */}
        {activeTab === 'offers' && (
          <main className="flex-1 py-4">
            <SpecialOffersSlider
              products={PRODUCTS}
              onSelectProduct={(product) => setSelectedProduct(product)}
              onQuickAdd={handleQuickAdd}
            />
          </main>
        )}

        {/* More Tab View */}
        {activeTab === 'more' && (
          <main className="flex-1">
            <MoreSection
              cafeInfo={CAFE_INFO}
              onOpenWaiterModal={() => setIsWaiterModalOpen(true)}
            />
          </main>
        )}

        {/* Floating Quick Cart Bar if items exist */}
        {totalCartCount > 0 && !isCartOpen && (
          <div className="fixed bottom-16 left-0 right-0 z-30 max-w-md mx-auto px-4 pointer-events-none">
            <button
              onClick={() => setIsCartOpen(true)}
              className="pointer-events-auto w-full bg-[#d4a373] text-[#1a1715] p-3 rounded-2xl shadow-2xl border border-[#d4a373]/80 flex items-center justify-between active:scale-95 transition-all animate-in slide-in-from-bottom duration-300 font-bold"
            >
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-[#1a1715] text-[#d4a373] font-black text-xs flex items-center justify-center shadow-inner">
                  {toPersianDigits(totalCartCount)}
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-xs text-[#1a1715] block">
                    مشاهده سبد سفارش
                  </span>
                  <span className="text-[10px] text-[#1a1715]/80 font-medium">
                    میز شماره {toPersianDigits(tableNumber)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-black text-xs text-[#1a1715]">
                  {formatPrice(totalCartPrice)}
                </span>
                <ShoppingBag className="w-4 h-4 text-[#1a1715]" />
              </div>
            </button>
          </div>
        )}

        {/* Bottom Fixed Navigation Bar */}
        <BottomNavBar
          activeTab={activeTab}
          setActiveTab={(tab) => {
            if (tab === 'cart') {
              setIsCartOpen(true);
            } else {
              setActiveTab(tab);
            }
          }}
          cartCount={totalCartCount}
          offersCount={totalOffersCount}
          onOpenCart={() => setIsCartOpen(true)}
        />
      </div>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        tableNumber={tableNumber}
        setTableNumber={setTableNumber}
        cafeInfo={CAFE_INFO}
      />

      <WaiterCallModal
        isOpen={isWaiterModalOpen}
        onClose={() => setIsWaiterModalOpen(false)}
        tableNumber={tableNumber}
        setTableNumber={setTableNumber}
        cafeInfo={CAFE_INFO}
      />
    </div>
  );
}
