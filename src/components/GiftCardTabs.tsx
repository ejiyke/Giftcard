import type { ScreenId } from '../types/giftCard';

interface GiftCardTabsProps {
  activeTab: 'available' | 'active' | 'used' | 'shared' | 'gift';
  availableCount: number;
  activeCount: number;
  usedCount: number;
  sharedCount?: number;
  onSelectTab: (screen: ScreenId) => void;
}

export function GiftCardTabs({
  activeTab,
  availableCount,
  activeCount,
  usedCount,
  sharedCount = 0,
  onSelectTab,
}: GiftCardTabsProps) {
  const primaryTabs: {
    key: 'available' | 'active' | 'used' | 'shared';
    label: string;
    count: number;
    target: ScreenId;
  }[] = [
    { key: 'available', label: 'Available', count: availableCount, target: '32-gift-card-dashboard' },
    {
      key: 'active',
      label: 'Active',
      count: activeCount,
      target: activeCount === 0 ? '18-empty-active' : '06-active',
    },
    { key: 'used', label: 'Inactive/Used', count: usedCount, target: '10-inactive-used' },
    { key: 'shared', label: 'Shared History', count: sharedCount, target: '29-shared-history' },
  ];

  const isGiftActive = activeTab === 'gift';

  return (
    <div
      role="tablist"
      aria-label="Gift card sections"
      className="flex flex-wrap items-center justify-between gap-[12px] w-full"
    >
      {/* Segmented primary navigation */}
      <div className="inline-flex flex-wrap items-center gap-[4px] bg-white p-[5px] rounded-[14px] ring-1 ring-[#e4e7e2] shadow-[0_1px_2px_rgba(1,8,23,0.04)]">
        {primaryTabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.target)}
              className={`inline-flex items-center gap-[8px] min-h-[44px] px-[16px] py-[8px] rounded-[10px] font-archivo font-semibold text-[14.5px] leading-[20px] whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35bb25] ${
                isActive
                  ? 'bg-[#010817] text-white shadow-xs'
                  : 'text-[#4f5a52] hover:text-[#010817] hover:bg-[#f4f4f4]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`shrink-0 tabular-nums px-[8px] py-[2px] rounded-full font-archivo font-semibold text-[12px] leading-[16px] ${
                  isActive
                    ? 'bg-[#35bb25] text-[#010817]'
                    : 'bg-[#f4f4f4] text-[#4f5a52]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dedicated ownership-transfer action tab */}
      <button
        type="button"
        role="tab"
        aria-selected={isGiftActive}
        onClick={() => onSelectTab('19-gift-select')}
        className={`inline-flex items-center gap-[8px] min-h-[44px] px-[18px] py-[10px] rounded-[12px] font-archivo font-semibold text-[14.5px] leading-[20px] whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35bb25] ${
          isGiftActive
            ? 'bg-[#010817] text-white ring-1 ring-[#010817] shadow-xs'
            : 'bg-white text-[#010817] ring-1 ring-[#d0d5dd] shadow-[0_1px_2px_rgba(1,8,23,0.04)] hover:bg-[#d7f1d3]/60 hover:ring-[#35bb25]/40'
        }`}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          fill="none"
          className="size-[17px] shrink-0"
        >
          <path
            d="M3.5 8.5H16.5V16C16.5 16.5523 16.0523 17 15.5 17H4.5C3.94772 17 3.5 16.5523 3.5 16V8.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M2.5 5.5C2.5 4.94772 2.94772 4.5 3.5 4.5H16.5C17.0523 4.5 17.5 4.94772 17.5 5.5V8.5H2.5V5.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M10 4.5V17"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 4.5C10 3.1 8.9 2 7.5 2C6.4 2 5.7 2.8 6.2 3.7C6.6 4.3 8 4.5 10 4.5ZM10 4.5C10 3.1 11.1 2 12.5 2C13.6 2 14.3 2.8 13.8 3.7C13.4 4.3 12 4.5 10 4.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Gift a card</span>
      </button>
    </div>
  );
}
