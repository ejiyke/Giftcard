export function GiftCardHeroBanner() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#e3f6e0] via-[#d7f1d3] to-[#c9ecc4] ring-1 ring-inset ring-[#35bb25]/20 flex flex-col lg:flex-row gap-[24px] lg:gap-[36px] items-start lg:items-center justify-between p-[28px] md:p-[32px] rounded-[16px] text-[#010817] w-full">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-[220px] rounded-full bg-[#35bb25]/10 blur-2xl"
      />

      <div className="relative z-10 flex flex-1 flex-col gap-[10px] max-w-[460px]">
        <h2 className="font-archivo font-semibold text-[26px] leading-[1.15] tracking-[-0.02em]">
          A gift of possibilities
        </h2>
        <p className="font-archivo font-normal text-[14.5px] leading-[1.45] text-[#010817]/80">
          Buy a gift card for yourself or share it with someone special. Use it to pay for services
          on Connect Nigeria and Quote Request.
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-[12px] w-full lg:w-[600px] shrink-0">
        {[
          {
            num: '01',
            title: 'Choose a value',
            desc: 'Pick an amount and card style',
          },
          {
            num: '02',
            title: 'Pay securely',
            desc: 'Fast, encrypted card checkout',
          },
          {
            num: '03',
            title: 'Share or gift',
            desc: 'Send code or transfer ownership',
          },
        ].map((step) => (
          <div
            key={step.num}
            className="bg-white/75 backdrop-blur-xs rounded-[12px] p-[14px] ring-1 ring-[#35bb25]/15 flex flex-col gap-[6px]"
          >
            <span className="inline-flex items-center justify-center w-fit px-[8px] py-[2px] rounded-full bg-[#35bb25]/15 text-[#1b6b12] font-archivo font-semibold text-[11px] tracking-[0.04em]">
              {step.num}
            </span>
            <p className="font-archivo font-semibold text-[14.5px] leading-[1.2] text-[#010817]">
              {step.title}
            </p>
            <p className="font-archivo font-normal text-[12.5px] leading-[1.35] text-[#4f5a52]">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
