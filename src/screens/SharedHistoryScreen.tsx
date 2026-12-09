import { useState } from 'react';
import { ActionButton } from '../components/Buttons';
import { GiftCardHeroBanner } from '../components/GiftCardHeroBanner';
import { GiftCardTabs } from '../components/GiftCardTabs';
import { DENOMINATIONS, formatNaira } from '../data/giftCards';
import type { ScreenId, SharedGiftHistoryItem } from '../types/giftCard';

interface SharedHistoryScreenProps {
  history: SharedGiftHistoryItem[];
  activeCount: number;
  usedCount: number;
  onNavigate: (screen: ScreenId) => void;
  onCopyCode: (text: string) => void;
  copiedCode: string | null;
}

const TYPE_META: Record<
  SharedGiftHistoryItem['type'],
  { label: string; badgeClass: string }
> = {
  'full-transfer': {
    label: 'Full transfer',
    badgeClass: 'bg-[#eef2ff] text-[#3730a3]',
  },
  'partial-split': {
    label: 'Partial split',
    badgeClass: 'bg-[#fef3c7] text-[#92400e]',
  },
  'purchased-gift': {
    label: 'Sent as gift',
    badgeClass: 'bg-[#eef8ec] text-[#1b7a10]',
  },
};

export function SharedHistoryScreen({
  history,
  activeCount,
  usedCount,
  onNavigate,
  onCopyCode,
  copiedCode,
}: SharedHistoryScreenProps) {
  const [filter, setFilter] = useState<'all' | SharedGiftHistoryItem['type']>('all');

  const filtered =
    filter === 'all' ? history : history.filter((item) => item.type === filter);

  const totalAmountShared = history.reduce((sum, item) => sum + item.amount, 0);
  const redeemedCount = history.filter((item) => item.status === 'Redeemed').length;

  return (
    <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-[24px] px-[24px] md:px-[128px] pt-[32px] pb-[56px]">
      <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f] whitespace-pre-wrap">
        <button
          type="button"
          onClick={() => onNavigate('01-available')}
          className="hover:underline cursor-pointer"
        >
          Account  /  Gift cards
        </button>
        {'  /  Shared history'}
      </p>

      <div className="flex flex-col gap-[10px]">
        <h1 className="font-archivo font-semibold text-[29.03px] leading-normal text-[#010817]">
          Shared gift cards history
        </h1>
        <p className="font-archivo font-normal text-[14px] leading-[115.625%] text-[#6c727f]">
          Track every gift card you’ve sent, transferred in full, or partially shared with others.
        </p>
      </div>

      <GiftCardHeroBanner />

      <GiftCardTabs
        activeTab="shared"
        availableCount={DENOMINATIONS.length}
        activeCount={activeCount}
        usedCount={usedCount}
        sharedCount={history.length}
        onSelectTab={onNavigate}
      />

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-[16px] w-full">
        <div className="bg-white rounded-[12px] border border-[#e4e7e2] p-[20px] flex flex-col gap-[4px]">
          <span className="font-archivo text-[13px] text-[#6c727f]">Total value shared</span>
          <span className="font-archivo font-bold text-[24px] text-[#010817]">
            {formatNaira(totalAmountShared)}
          </span>
        </div>
        <div className="bg-white rounded-[12px] border border-[#e4e7e2] p-[20px] flex flex-col gap-[4px]">
          <span className="font-archivo text-[13px] text-[#6c727f]">Cards shared</span>
          <span className="font-archivo font-bold text-[24px] text-[#010817]">
            {history.length}
          </span>
        </div>
        <div className="bg-white rounded-[12px] border border-[#e4e7e2] p-[20px] flex flex-col gap-[4px]">
          <span className="font-archivo text-[13px] text-[#6c727f]">Redeemed by recipients</span>
          <span className="font-archivo font-bold text-[24px] text-[#1b7a10]">
            {redeemedCount} / {history.length}
          </span>
        </div>
      </div>

      {/* Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-[12px]">
        <div className="flex flex-wrap gap-[8px]">
          {(
            [
              { id: 'all', label: 'All' },
              { id: 'purchased-gift', label: 'Sent as gift' },
              { id: 'full-transfer', label: 'Full transfer' },
              { id: 'partial-split', label: 'Partial split' },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-[14px] py-[8px] rounded-full font-archivo text-[13.5px] font-semibold transition-colors cursor-pointer ${
                filter === f.id
                  ? 'bg-[#010817] text-white'
                  : 'bg-white border border-[#d0d5dd] text-[#4f5a52] hover:bg-[#f4f4f4]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <ActionButton variant="primary" onClick={() => onNavigate('19-gift-select')}>
          Share another card
        </ActionButton>
      </div>

      {/* Shared History List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-[16px] border border-[#e4e7e2] p-[40px] text-center flex flex-col items-center gap-[12px]">
          <p className="font-archivo font-semibold text-[18px] text-[#010817]">
            No shared gift cards in this category yet
          </p>
          <p className="font-archivo text-[14px] text-[#6c727f] max-w-[420px]">
            When you buy a gift card for someone else or transfer balance from an active card, it
            will appear here with its code and status.
          </p>
          <div className="flex flex-wrap gap-[12px] pt-[6px]">
            <ActionButton variant="primary" onClick={() => onNavigate('19-gift-select')}>
              Gift a card
            </ActionButton>
            <ActionButton variant="secondary" onClick={() => onNavigate('01-available')}>
              Buy a new gift card
            </ActionButton>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-[14px] w-full">
          {filtered.map((item) => {
            const meta = TYPE_META[item.type];
            return (
              <div
                key={item.id}
                className="bg-white rounded-[14px] border border-[#e4e7e2] p-[22px] flex flex-col lg:flex-row lg:items-center justify-between gap-[18px] shadow-[0_1px_2px_rgba(1,8,23,0.03)]"
              >
                <div className="flex flex-col gap-[8px] flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-[8px]">
                    <span
                      className={`rounded-full px-[10px] py-[3px] font-archivo text-[12px] font-semibold ${meta.badgeClass}`}
                    >
                      {meta.label}
                    </span>
                    <span
                      className={`rounded-full px-[10px] py-[3px] font-archivo text-[12px] font-semibold ${
                        item.status === 'Redeemed'
                          ? 'bg-[#d7f1d3] text-[#1b7a10]'
                          : 'bg-[#f4f5f2] text-[#4f5a52]'
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="font-archivo text-[12.5px] text-[#6c727f]">
                      {item.date} · Ref {item.reference}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-baseline gap-x-[12px] gap-y-[4px]">
                    <p className="font-archivo font-bold text-[20px] text-[#010817]">
                      {formatNaira(item.amount)}
                    </p>
                    <p className="font-archivo text-[14.5px] text-[#010817]">
                      to{' '}
                      <span className="font-semibold">
                        {item.recipientName || item.recipientEmail || 'Recipient (link & code)'}
                      </span>
                      {item.recipientName && item.recipientEmail && (
                        <span className="text-[#6c727f]"> ({item.recipientEmail})</span>
                      )}
                    </p>
                  </div>

                  {item.message && (
                    <p className="font-archivo text-[13.5px] italic text-[#475467]">
                      “{item.message}”
                    </p>
                  )}

                  {item.sourceCardCode && (
                    <p className="font-archivo text-[12.5px] text-[#6c727f]">
                      Split from source card{' '}
                      <span className="font-medium text-[#010817]">{item.sourceCardCode}</span>
                    </p>
                  )}
                </div>

                {/* Right: Code & Quick Copy Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-[10px] shrink-0">
                  <div className="rounded-[10px] bg-[#f6f7f4] px-[14px] py-[8px] flex items-center gap-[10px]">
                    <span className="font-archivo font-bold text-[15px] text-[#010817] tracking-wide">
                      {item.cardCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => onCopyCode(item.cardCode)}
                      className="rounded-full bg-white border border-[#d0d5dd] hover:bg-[#eef8ec] px-[10px] py-[4px] font-archivo text-[12px] font-semibold text-[#1b7a10] cursor-pointer transition-colors"
                    >
                      {copiedCode === item.cardCode ? '✓ Copied' : 'Copy code'}
                    </button>
                  </div>

                  {item.shareableLink && (
                    <button
                      type="button"
                      onClick={() => onCopyCode(item.shareableLink!)}
                      className="font-archivo text-[13px] font-semibold text-[#2F7D1A] hover:underline cursor-pointer"
                    >
                      {copiedCode === item.shareableLink ? '✓ Shareable link copied' : 'Copy shareable link'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
