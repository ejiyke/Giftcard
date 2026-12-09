import { useState } from 'react';
import { ActionButton } from '../components/Buttons';
import { DENOMINATIONS, formatNaira } from '../data/giftCards';
import { CN_PRODUCTS, type CNProduct } from '../data/products';
import type {
  CheckoutOrder,
  Denomination,
  PurchaseRecipientType,
  ScreenId,
} from '../types/giftCard';

interface ProductDetailScreenProps {
  product: CNProduct;
  onSelectProduct: (product: CNProduct) => void;
  onStartProductCheckout: (order: CheckoutOrder) => void;
  onBuyGiftCardForProduct: (denom: Denomination) => void;
  onNavigate: (screen: ScreenId) => void;
}

export function ProductDetailScreen({
  product,
  onSelectProduct,
  onStartProductCheckout,
  onBuyGiftCardForProduct,
  onNavigate,
}: ProductDetailScreenProps) {
  const [purchasedFor, setPurchasedFor] = useState<PurchaseRecipientType>('self');
  const [recipientEmail, setRecipientEmail] = useState('');
  const [giftNote, setGiftNote] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [sharedCopied, setSharedCopied] = useState(false);

  const relatedProducts = CN_PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 3);

  const handleProceedToCheckout = () => {
    const trimmedEmail = recipientEmail.trim();
    if (
      purchasedFor === 'other' &&
      trimmedEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
    ) {
      setEmailError('Enter a valid recipient email, or leave it blank to generate a link & code.');
      return;
    }
    setEmailError(null);

    const order: CheckoutOrder = {
      title: product.title,
      category: product.category,
      orderId: `${product.orderPrefix}-${Math.floor(100 + Math.random() * 900)}`,
      vendor: product.vendor,
      total: product.price,
      purchasedFor,
      recipientEmail: purchasedFor === 'other' && trimmedEmail ? trimmedEmail : undefined,
      giftNote: purchasedFor === 'other' && giftNote.trim() ? giftNote.trim() : undefined,
      productSlug: product.slug,
    };

    onStartProductCheckout(order);
  };

  const handleCopyProductLink = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      const url = `${window.location.origin}/product?slug=${product.slug}`;
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2000);
  };

  const closestDenom =
    DENOMINATIONS.find((d) => d.amount >= product.price) ||
    DENOMINATIONS[DENOMINATIONS.length - 1];

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[28px] px-[24px] md:px-[64px] lg:px-[96px] pt-[28px] pb-[56px] font-archivo">
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <p className="text-[14px] text-[#6c727f] flex flex-wrap items-center gap-[8px]">
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="hover:underline text-[#010817] font-medium cursor-pointer"
          >
            Home
          </button>
          <span>/</span>
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="hover:underline cursor-pointer"
          >
            {product.category}
          </button>
          <span>/</span>
          <span className="text-[#6c727f]">{product.title}</span>
        </p>

        <button
          type="button"
          onClick={handleCopyProductLink}
          className="inline-flex items-center gap-[6px] rounded-[10px] border border-[#d0d5dd] bg-white px-[14px] py-[8px] text-[13px] font-semibold text-[#010817] hover:bg-[#f8fafc] cursor-pointer transition-colors"
        >
          <span>{sharedCopied ? '✓ Link copied' : 'Share product'}</span>
        </button>
      </div>

      {/* Main 2-column layout */}
      <div className="flex flex-col lg:flex-row gap-[32px] items-start w-full">
        {/* Left column: Scraped Product Details */}
        <div className="flex-1 flex flex-col gap-[24px] w-full">
          {/* Product Visual Banner */}
          <div className="relative rounded-[18px] overflow-hidden bg-[#0f172a] text-white min-h-[280px] flex flex-col justify-between shadow-sm">
            <img
              src={product.image}
              alt={product.title}
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#010817]/90 via-[#010817]/40 to-transparent" />
            <div className="relative p-[28px] sm:p-[32px] flex flex-col justify-between flex-1">
              <div className="flex flex-wrap items-center gap-[10px]">
                <span className="rounded-full bg-[#d7f1d3] px-[12px] py-[4px] text-[12px] font-bold text-[#1b7a10]">
                  {product.badge}
                </span>
                <span className="rounded-full bg-white/20 backdrop-blur px-[12px] py-[4px] text-[12px] font-medium text-white">
                  {product.category} · {product.accentTag}
                </span>
              </div>

              <div className="mt-[48px] flex flex-col gap-[8px]">
                <h1 className="text-[28px] sm:text-[34px] font-bold leading-tight">
                  {product.title}
                </h1>
                <div className="flex flex-wrap items-center gap-[16px] text-[14px] text-white/90">
                  <span>★ {product.rating} ({product.reviewCount} reviews)</span>
                  <span>·</span>
                  <span>{product.views} views</span>
                  <span>·</span>
                  <span>{product.vendorLocation}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Product Description */}
          <div className="bg-white rounded-[16px] border border-[#e5e7eb] p-[28px] flex flex-col gap-[16px]">
            <h2 className="text-[20px] font-semibold text-[#010817]">Product Description</h2>
            <p className="text-[15px] leading-[1.65] text-[#475467]">{product.description}</p>

            <div className="flex flex-col gap-[8px] pt-[8px]">
              {product.highlights.map((item) => (
                <div key={item} className="flex items-start gap-[10px] text-[14px] text-[#010817]">
                  <span className="text-[#1b7a10] font-bold">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Specifications */}
          <div className="bg-white rounded-[16px] border border-[#e5e7eb] p-[28px] flex flex-col gap-[16px]">
            <h2 className="text-[20px] font-semibold text-[#010817]">Key Specifications</h2>
            <div className="divide-y divide-[#ebebeb]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-[4px] text-[14px]"
                >
                  <span className="text-[#6c727f]">{spec.label}</span>
                  <span className="font-medium text-[#010817]">{spec.value}</span>
                </div>
              ))}
              <div className="py-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-[4px] text-[14px]">
                <span className="text-[#6c727f]">Location</span>
                <span className="font-medium text-[#010817] sm:text-right">{product.location}</span>
              </div>
            </div>
          </div>

          {/* Verified Vendor Card (from scraped deal detail) */}
          <div className="bg-white rounded-[16px] border border-[#e5e7eb] p-[28px] flex flex-col gap-[18px]">
            <div className="flex flex-wrap items-center justify-between gap-[16px]">
              <div className="flex items-center gap-[14px]">
                <div className="size-[48px] rounded-full bg-[#eef8ec] text-[#1b7a10] font-bold text-[18px] flex items-center justify-center shrink-0">
                  {product.vendor.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center gap-[8px]">
                    <h3 className="text-[17px] font-semibold text-[#010817]">{product.vendor}</h3>
                    {product.vendorVerified && (
                      <span className="rounded-full bg-[#d7f1d3] px-[9px] py-[2px] text-[11px] font-bold text-[#1b7a10]">
                        Verified
                      </span>
                    )}
                  </div>
                  <p className="text-[13px] text-[#6c727f] mt-[2px]">
                    {product.vendorLocation} · Seller Rating {product.rating}/5
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-[10px]">
                <a
                  href={`tel:${product.vendorPhone}`}
                  className="inline-flex items-center justify-center rounded-[10px] border border-[#d0d5dd] bg-white px-[14px] py-[9px] text-[13px] font-semibold text-[#010817] hover:bg-[#f8fafc] transition-colors"
                >
                  Call Seller ({product.vendorPhone})
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Purchase & Gift Features Panel */}
        <aside className="w-full lg:w-[432px] shrink-0 bg-white rounded-[16px] border border-[#e5e7eb] p-[28px] flex flex-col gap-[20px] lg:sticky lg:top-[24px] shadow-[0px_4px_16px_rgba(16,24,40,0.06)]">
          <div className="flex flex-col gap-[6px]">
            <span className="inline-flex w-fit items-center gap-[6px] rounded-full bg-[#eef8ec] px-[10px] py-[4px] text-[12px] font-semibold text-[#1b7a10]">
              ✓ Eligible for Connect Nigeria Gift Cards
            </span>
            <p className="text-[32px] font-bold text-[#010817] leading-tight mt-[4px]">
              {formatNaira(product.price)}
              {product.priceSuffix && (
                <span className="text-[15px] font-normal text-[#6c727f]">
                  {product.priceSuffix}
                </span>
              )}
            </p>
            <p className="text-[13px] text-[#6c727f]">
              Pay in full or partially with a Gift Card, or pay directly by debit/credit card.
            </p>
          </div>

          <div className="bg-[#ebebeb] h-px w-full" />

          {/* Purchase Feature: For myself vs. For another user */}
          <div className="flex flex-col gap-[10px]">
            <p className="text-[15px] font-semibold text-[#010817]">Who is this purchase for?</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
              <button
                type="button"
                onClick={() => {
                  setPurchasedFor('self');
                  setEmailError(null);
                }}
                className={`flex flex-col gap-[4px] items-start p-[14px] rounded-[12px] border text-left cursor-pointer transition-colors ${
                  purchasedFor === 'self'
                    ? 'bg-[#d7f1d3] border-[#1b7a10] text-[#010817]'
                    : 'bg-[#f4f4f4] border-transparent text-[#010817] hover:bg-[#ebebeb]'
                }`}
              >
                <span className="text-[14px] font-semibold">
                  {purchasedFor === 'self' ? '● For myself' : '○ For myself'}
                </span>
                <span className="text-[12px] text-[#475467]">
                  Appears in my dashboard after payment
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setPurchasedFor('other');
                  setEmailError(null);
                }}
                className={`flex flex-col gap-[4px] items-start p-[14px] rounded-[12px] border text-left cursor-pointer transition-colors ${
                  purchasedFor === 'other'
                    ? 'bg-[#d7f1d3] border-[#1b7a10] text-[#010817]'
                    : 'bg-[#f4f4f4] border-transparent text-[#010817] hover:bg-[#ebebeb]'
                }`}
              >
                <span className="text-[14px] font-semibold">
                  {purchasedFor === 'other' ? '● For another user' : '○ For another user'}
                </span>
                <span className="text-[12px] text-[#475467]">
                  Email (optional), shareable link, or code
                </span>
              </button>
            </div>
          </div>

          {purchasedFor === 'other' && (
            <div className="flex flex-col gap-[12px] rounded-[12px] bg-[#f8fafc] border border-[#e5e7eb] p-[16px]">
              <label className="flex flex-col gap-[5px]">
                <span className="text-[13px] font-medium text-[#344054]">
                  Recipient email{' '}
                  <span className="font-normal text-[#6c727f]">(optional)</span>
                </span>
                <input
                  type="email"
                  value={recipientEmail}
                  onChange={(e) => {
                    setRecipientEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="recipient@example.com"
                  className="bg-white border border-[#d0d5dd] rounded-[8px] px-[12px] py-[9px] text-[14px] text-[#010817] placeholder:text-[#667085] outline-none focus:border-[#1b7a10]"
                />
                {emailError && <span className="text-[12px] text-[#bf5933]">{emailError}</span>}
              </label>

              <label className="flex flex-col gap-[5px]">
                <span className="text-[13px] font-medium text-[#344054]">
                  Personal note{' '}
                  <span className="font-normal text-[#6c727f]">(optional)</span>
                </span>
                <input
                  type="text"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="Enjoy this Connect Nigeria deal!"
                  className="bg-white border border-[#d0d5dd] rounded-[8px] px-[12px] py-[9px] text-[14px] text-[#010817] placeholder:text-[#667085] outline-none focus:border-[#1b7a10]"
                />
              </label>

              <p className="text-[12px] text-[#6c727f] leading-relaxed">
                Leave email blank if you prefer to share the generated{' '}
                <span className="font-semibold text-[#010817]">redemption code</span> or{' '}
                <span className="font-semibold text-[#010817]">shareable link</span> yourself after
                payment.
              </p>
            </div>
          )}

          {/* Primary Purchase CTA */}
          <ActionButton
            variant="primary"
            onClick={handleProceedToCheckout}
            className="w-full py-[12px]"
          >
            {purchasedFor === 'self'
              ? `Proceed to payment · ${formatNaira(product.price)}`
              : `Buy as gift · ${formatNaira(product.price)}`}
          </ActionButton>

          {/* Secondary Gift Card Shortcut */}
          <ActionButton
            variant="secondary"
            onClick={() => onBuyGiftCardForProduct(closestDenom)}
            className="w-full"
          >
            Buy a {closestDenom.label} Gift Card instead
          </ActionButton>

          <p className="text-[12px] text-[#6c727f] text-center">
            Secure checkout · Supports Connect Nigeria Gift Cards & Debit/Credit Cards
          </p>
        </aside>
      </div>

      {/* People Also Viewed (Scraped from cn-deal-detail.md) */}
      <section className="flex flex-col gap-[16px] pt-[12px]">
        <div className="flex items-center justify-between">
          <h2 className="text-[22px] font-bold text-[#010817]">People Also Viewed</h2>
          <button
            type="button"
            onClick={() => onNavigate('23-cn-landing')}
            className="text-[14px] font-semibold text-[#1b7a10] hover:underline cursor-pointer"
          >
            View all deals →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          {relatedProducts.map((rel) => (
            <button
              key={rel.slug}
              type="button"
              onClick={() => onSelectProduct(rel)}
              className="bg-white rounded-[14px] border border-[#e5e7eb] overflow-hidden text-left flex flex-col hover:border-[#1b7a10] transition-colors cursor-pointer"
            >
              <div className="h-[156px] w-full overflow-hidden bg-[#f1f5f9]">
                <img
                  src={rel.image}
                  alt={rel.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-[20px] flex flex-col gap-[10px] flex-1">
                <div className="flex items-center justify-between gap-[8px]">
                  <span className="rounded-full bg-[#eef8ec] px-[9px] py-[3px] text-[11px] font-semibold text-[#1b7a10]">
                    {rel.category}
                  </span>
                  <span className="text-[12px] text-[#6c727f]">{rel.views} views</span>
                </div>
                <h3 className="text-[16px] font-bold text-[#010817] leading-snug">{rel.title}</h3>
                <p className="text-[13px] text-[#6c727f] line-clamp-2">{rel.summary}</p>
                <div className="mt-auto pt-[8px] flex items-center justify-between">
                  <span className="text-[18px] font-bold text-[#010817]">
                    {formatNaira(rel.price)}
                  </span>
                  <span className="text-[13px] font-semibold text-[#1b7a10]">View Details →</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
