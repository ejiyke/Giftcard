import { useState } from 'react';
import { ActionButton } from '../components/Buttons';
import { HOW_TO_GUIDES, type HowToGuide } from '../data/doubleDecember';
import type { ScreenId } from '../types/giftCard';

interface HowToListGuideScreenProps {
  initialCategory?: HowToGuide['id'];
  onNavigate: (screen: ScreenId) => void;
}

export function HowToListGuideScreen({
  initialCategory = 'deals',
  onNavigate,
}: HowToListGuideScreenProps) {
  const [activeId, setActiveId] = useState<HowToGuide['id']>(initialCategory);
  const guide = HOW_TO_GUIDES.find((g) => g.id === activeId) || HOW_TO_GUIDES[1];

  return (
    <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-[28px] px-[24px] md:px-[48px] pt-[32px] pb-[56px] font-archivo">
      <div>
        <p className="text-[13px] font-bold uppercase tracking-[2px] text-[#00882a]">
          HOW-TO GUIDES
        </p>
        <h1 className="text-[32px] sm:text-[40px] font-extrabold text-[#010817] mt-[6px]">
          Learn to list, step by step
        </h1>
        <p className="text-[15px] text-[#64748b] mt-[6px]">
          Use simple guides to learn how to publish on Connect Nigeria with confidence.
        </p>
      </div>

      {/* Category Switcher */}
      <div className="flex flex-wrap gap-[10px]">
        {HOW_TO_GUIDES.map((g) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setActiveId(g.id)}
            className={`px-[18px] py-[10px] rounded-[10px] text-[14px] font-semibold cursor-pointer transition-colors ${
              activeId === g.id
                ? 'bg-[#1b7a10] text-white'
                : 'bg-white border border-[#d0d5dd] text-[#344054] hover:bg-[#f8fafc]'
            }`}
          >
            {g.categoryLabel} ({g.stepsCount} steps)
          </button>
        ))}
      </div>

      {/* Active Guide Card */}
      <div className="bg-white rounded-[20px] border border-[#e5e7eb] p-[28px] lg:p-[36px] flex flex-col gap-[24px]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-[16px] border-b border-[#ebebeb] pb-[20px]">
          <div>
            <span className="inline-flex rounded-full bg-[#eef8ec] px-[10px] py-[3px] text-[12px] font-bold text-[#1b7a10]">
              {guide.stepsCount} steps · {guide.stagesCount} form stages
            </span>
            <h2 className="text-[24px] font-bold text-[#010817] mt-[8px]">{guide.title}</h2>
            <p className="text-[14px] text-[#64748b] mt-[4px]">{guide.summary}</p>
          </div>
          <ActionButton variant="primary" onClick={() => onNavigate('00-dashboard')}>
            Start Listing Now
          </ActionButton>
        </div>

        {/* Form Stages Pill Row */}
        <div className="flex flex-wrap items-center gap-[8px]">
          <span className="text-[13px] font-semibold text-[#64748b] mr-[4px]">Form stages:</span>
          {guide.stages.map((st, idx) => (
            <span
              key={st}
              className="rounded-full bg-[#f4f7f1] border border-[#cde8c8] px-[12px] py-[4px] text-[13px] font-semibold text-[#010817]"
            >
              {idx + 1}. {st}
            </span>
          ))}
        </div>

        {/* 7-Step Walkthrough */}
        <div className="flex flex-col gap-[12px]">
          {guide.walkthrough.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-[16px] rounded-[12px] border border-[#e5e7eb] p-[16px]"
            >
              <span className="size-[32px] rounded-full bg-[#d7f1d3] text-[#1b7a10] font-bold text-[14px] flex items-center justify-center shrink-0">
                {item.step}
              </span>
              <div>
                <h3 className="text-[16px] font-bold text-[#010817]">{item.title}</h3>
                <p className="text-[14px] text-[#475467] mt-[2px]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
