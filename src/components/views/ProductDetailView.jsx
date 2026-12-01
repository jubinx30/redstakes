import React from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Zap
} from 'lucide-react';
import Badge from '../shared/Badge';

export default function ProductDetailView({
  product,
  isInCart,
  onBack,
  onAddToCart,
  onRemoveFromCart,
  onBuyNow
}) {
  if (!product) return null;

  const portalRoot = typeof document !== 'undefined' ? document.getElementById('main-viewport-root') : null;

  return (
    <div className="flex flex-col gap-3.5 px-4 pt-3 pb-24 text-left animate-fade-in relative">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#202736] hover:bg-[#273041] border border-white/10 text-xs font-mono font-bold text-gray-200 transition-all cursor-pointer active:scale-95"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>BACK TO SHOP</span>
        </button>

        <Badge variant="emerald" size="xs" dot>
          {product.category}
        </Badge>
      </div>

      {/* Product Hero Image */}
      <div className="rounded-2xl border border-white/10 bg-[#1f2634] overflow-hidden shadow-xl">
        <div className="relative w-full aspect-[16/10] bg-[#181e29] light:border-b light:border-slate-900/10 overflow-hidden">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1f2634] via-transparent to-black/25 light:from-black/25 light:via-transparent light:to-black/15" />

          <div className="absolute top-3 left-3 flex flex-col gap-1">
            <Badge variant="redSolid" size="xs">
              {product.badge}
            </Badge>
            <Badge variant="glass" size="xs" dot dotPulse className="text-emerald-400 border-white/10 theme-preserve-dark">
              {product.deliveryStatus}
            </Badge>
          </div>

          <div className="absolute bottom-3 right-3 bg-[#171c26]/90 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/10 text-right font-mono theme-preserve-dark">
            <span className="block text-[8px] text-gray-400 uppercase">{product.sensorSub}</span>
            <span className="text-xs font-bold text-white">{product.sensorBadge}</span>
          </div>
        </div>

        {/* Title, Rating & Pricing */}
        <div className="p-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-mono text-gray-400 uppercase tracking-wider">
              {product.tagline}
            </span>
            <div className="flex items-center gap-1 text-xs font-mono">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-bold text-white">{product.rating}</span>
              <span className="text-gray-400">({product.reviewCount})</span>
            </div>
          </div>

          <h1 className="text-xl font-black font-display tracking-tight text-white leading-tight">
            {product.title}
          </h1>

          <div className="flex items-baseline gap-2 py-2 border-y border-white/5 font-mono">
            <span className="text-2xl font-bold text-white tracking-tight">
              ${product.price.toLocaleString()}
            </span>
            {product.savings > 0 && (
              <>
                <span className="text-xs text-gray-500 line-through">
                  ${product.regularPrice.toLocaleString()}
                </span>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  SAVE ${product.savings.toLocaleString()}
                </span>
              </>
            )}
          </div>

          <p className="text-xs text-gray-300 font-sans leading-relaxed">
            {product.description}
          </p>
        </div>
      </div>

      {/* What's Included */}
      {product.whatsIncluded?.length > 0 && (
        <div className="p-4 rounded-2xl bg-[#1f2634] border border-white/10 shadow-md flex flex-col gap-2.5">
          <div className="flex items-center gap-2">
            <Package className="w-4 h-4 text-[#ff3b30]" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              What&apos;s Included
            </h2>
          </div>

          <div className="space-y-1.5">
            {product.whatsIncluded.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-sans">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {product.requirements && (
            <div className="mt-1 p-2.5 rounded-xl bg-[#252d3d] border border-white/5 text-[11px] font-mono text-gray-300">
              <span className="text-gray-400 uppercase font-bold">System Requirements: </span>
              {product.requirements}
            </div>
          )}
        </div>
      )}

      {/* Technical Specifications */}
      <div className="p-4 rounded-2xl bg-[#1f2634] border border-white/10 shadow-md flex flex-col gap-2.5">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <h2 className="text-xs font-bold uppercase tracking-wider text-white font-display">
            Key Specifications
          </h2>
        </div>

        <div className="space-y-1.5">
          {product.features.map((feat, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-gray-300 font-sans">
              <Check className="w-3.5 h-3.5 text-[#10b981] shrink-0 mt-0.5" />
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 365-Day Guarantee Banner */}
      <div className="p-3.5 rounded-2xl bg-[#1f2634] border border-white/10 shadow-md flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
          <Truck className="w-5 h-5 text-emerald-400" />
        </div>
        <div className="flex flex-col">
          <span className="text-xs font-bold text-white font-display">
            365-Day Money-Back Guarantee • Made in USA
          </span>
          <span className="text-[11px] text-gray-400 font-sans">
            Full refund within 365 days, free return shipping, zero restocking fees, and no mandatory subscriptions.
          </span>
        </div>
      </div>

      {/* Verified Customer Reviews */}
      {product.reviews?.length > 0 && (
        <div className="p-4 rounded-2xl bg-[#1f2634] border border-white/10 shadow-md flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <h2 className="text-xs font-bold uppercase tracking-wider text-white font-display">
              Verified Reviews
            </h2>
          </div>
          <span className="text-[11px] font-mono font-bold text-amber-300">
            {product.rating} / 5.0 ({product.reviewCount} Reviews)
          </span>
        </div>

        <div className="space-y-2.5">
          {(product.reviews || []).map((rev) => (
            <div
              key={rev.id}
              className="p-3 rounded-xl bg-[#252d3d] border border-white/5 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${
                        i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-gray-600'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[10px] font-mono text-gray-400">{rev.date}</span>
              </div>

              <div className="text-xs font-bold text-white font-display">
                {rev.title}
              </div>

              <p className="text-[11px] text-gray-300 font-sans leading-relaxed">
                &ldquo;{rev.comment}&rdquo;
              </p>

              <div className="flex items-center justify-between pt-1 text-[10px] font-mono text-gray-400">
                <span>
                  {rev.author} • {rev.location}
                </span>
                {rev.verified && (
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Verified Buyer
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
        </div>
      )}

      {/* Floating Bottom Buy Now & Add to Bag Bar */}
      {portalRoot && createPortal(
        <div className="absolute bottom-[5px] left-4 right-4 z-30 p-2.5 rounded-2xl bg-[#202736]/95 light:bg-white/95 backdrop-blur-xl border border-white/15 light:border-slate-900/12 flex items-center gap-2 shadow-[0_8px_28px_rgba(0,0,0,0.5)] light:shadow-[0_8px_24px_rgba(15,23,42,0.12)]">
          <button
            onClick={() => (isInCart ? onRemoveFromCart(product.id) : onAddToCart(product))}
            className={`py-2.5 px-3 rounded-xl font-mono text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer border shrink-0 ${
              isInCart
                ? 'bg-[#10b981]/20 border-[#10b981]/50 text-emerald-400'
                : 'bg-[#252d3d] hover:bg-[#303747] border-white/10 text-gray-300'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>{isInCart ? 'IN BAG' : 'ADD TO BAG'}</span>
          </button>

          <button
            onClick={() => onBuyNow(product)}
            className="flex-1 py-2.5 px-4 rounded-xl font-display font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg active:scale-[0.98] bg-gradient-to-r from-[#f61919] via-[#e61414] to-[#cc0000] hover:from-[#ff3b30] hover:to-[#f61919] text-white shadow-[0_0_16px_rgba(246,25,25,0.4)]"
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span>BUY NOW • ${product.price.toLocaleString()}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>,
        portalRoot
      )}
    </div>
  );
}
