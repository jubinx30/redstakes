import React, { useState, useMemo } from 'react';
import { Search, Plus, Check, X, ShoppingCart } from 'lucide-react';
import ProductDetailView from './ProductDetailView';
import { PRODUCTS } from '../../data/mockData';

const CATEGORIES = ['All', 'Studios', 'Monitors', 'Bays', 'Gear'];

function formatPrice(price) {
  return Number.isInteger(price)
    ? `$${price.toLocaleString('en-US')}`
    : `$${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export default function ProShopView({
  cart,
  onAddToCart,
  onRemoveFromCart,
  onNavigateToCheckout
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + (item.quantity || 1), 0),
    [cart]
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        product.title.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.tagline && product.tagline.toLowerCase().includes(q)) ||
        (product.description && product.description.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  if (selectedProduct) {
    return (
      <ProductDetailView
        product={selectedProduct}
        isInCart={cart.some((item) => item.id === selectedProduct.id)}
        onBack={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
        onRemoveFromCart={onRemoveFromCart}
        onBuyNow={(prod) => {
          if (onNavigateToCheckout) onNavigateToCheckout(prod);
          else onAddToCart(prod);
        }}
      />
    );
  }

  return (
    <div className="flex flex-col gap-3 px-4 pt-3 pb-20 text-left animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5 min-w-0">
          <h1 className="text-[22px] font-black font-display tracking-tight text-white light:text-slate-900 leading-tight">
            Pro shop
          </h1>
          <p className="text-xs text-gray-400 light:text-slate-500 font-sans">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} · 365-day money-back guarantee
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateToCheckout && onNavigateToCheckout()}
          aria-label={cartCount > 0 ? `View cart and checkout (${cartCount} ${cartCount === 1 ? 'item' : 'items'})` : 'View cart and checkout'}
          className={`relative shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer active:scale-95 ${
            cartCount > 0
              ? 'bg-[#f61919] hover:bg-[#ff3b30] border-[#ff3b30]/50 text-white shadow-[0_4px_14px_rgba(246,25,25,0.35)]'
              : 'bg-[#202736] light:bg-white hover:bg-[#273041] light:hover:bg-slate-50 border-white/10 light:border-slate-200 text-gray-300 light:text-slate-700'
          }`}
        >
          <ShoppingCart className="w-4 h-4 shrink-0" />
          <span>Checkout</span>
          {cartCount > 0 && (
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-white text-[#f61919] text-[10px] font-mono font-bold flex items-center justify-center tabular-nums">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative flex items-center rounded-xl bg-[#202736] light:bg-white border border-white/10 light:border-slate-200 px-3 py-2 focus-within:border-white/30 light:focus-within:border-slate-400 transition-colors">
        <Search className="w-4 h-4 text-gray-400 light:text-slate-400 shrink-0 mr-2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search simulators, enclosures, mats..."
          aria-label="Search pro shop products"
          className="w-full bg-transparent text-[13px] text-white light:text-slate-900 placeholder:text-gray-400 light:placeholder:text-slate-400 focus:outline-none"
        />
        {searchQuery && (
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            aria-label="Clear search"
            className="ml-1.5 p-0.5 rounded-full text-gray-400 hover:text-white light:hover:text-slate-700 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Segmented Category Tabs */}
      <div className="grid grid-cols-5 p-1 rounded-xl bg-[#202736] light:bg-slate-100 border border-white/5 light:border-slate-200/80">
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`py-1.5 rounded-lg text-[11px] font-semibold transition-all duration-150 cursor-pointer text-center ${
                isActive
                  ? 'bg-[#2b3548] light:bg-white text-white light:text-slate-900 shadow-sm'
                  : 'text-gray-400 light:text-slate-500 hover:text-white light:hover:text-slate-800'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* 2-Column Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 gap-2.5">
          {filteredProducts.map((product) => {
            const isItemInCart = cart.some((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="rounded-xl border border-white/10 light:border-slate-200/90 bg-[#1f2634] light:bg-white overflow-hidden flex flex-col justify-between shadow-sm hover:border-white/25 light:hover:border-slate-300 transition-all cursor-pointer group"
              >
                {/* Product Image */}
                <div className="aspect-square w-full bg-white overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className={`w-full h-full ${
                      product.imageFit === 'contain' ? 'object-contain p-1.5' : 'object-cover'
                    } group-hover:scale-105 transition-transform duration-300`}
                  />
                </div>

                {/* Title & Bottom Action Bar */}
                <div className="p-2.5 flex flex-col flex-1 justify-between gap-2.5">
                  <h2 className="text-[12px] font-semibold text-white light:text-slate-900 leading-snug line-clamp-2">
                    {product.title}
                  </h2>

                  <div className="pt-2 border-t border-white/10 light:border-slate-100 flex items-center justify-between gap-1.5">
                    <span className="text-[13px] font-bold text-white light:text-slate-900 tabular-nums tracking-tight">
                      {formatPrice(product.price)}
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        if (isItemInCart) {
                          onRemoveFromCart(product.id);
                        } else {
                          onAddToCart(product);
                        }
                      }}
                      className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer active:scale-95 shrink-0 ${
                        isItemInCart
                          ? 'bg-[#b91c1c] text-white hover:bg-[#991b1b]'
                          : 'bg-white text-slate-900 hover:bg-gray-100 light:bg-[#1a1f29] light:text-white light:hover:bg-slate-800'
                      }`}
                    >
                      {isItemInCart ? (
                        <>
                          <Check className="w-3 h-3" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3 h-3" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-12 px-4 rounded-xl border border-white/10 light:border-slate-200 bg-[#1f2634] light:bg-white text-center flex flex-col items-center gap-2">
          <p className="text-sm font-semibold text-white light:text-slate-900">
            No products match your search
          </p>
          <p className="text-xs text-gray-400 light:text-slate-500">
            Try clearing your search or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All');
              setSearchQuery('');
            }}
            className="mt-1 px-3 py-1.5 rounded-lg bg-[#f61919] text-white text-xs font-semibold cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
