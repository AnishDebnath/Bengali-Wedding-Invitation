import React, { useState } from 'react';
import { Calendar, Camera, ChevronDown, Clock, MapPin } from 'lucide-react';
import { HERO_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import {
  GoldenAmpersandWreath,
  GoldenBrushFlourish,
  LeafFlourish,
  LotusDivider,
  ScallopedPlaque,
  ToporCrest,
} from './CardOrnaments';

// Seamless parchment + crimson dotted-border strips used to bridge extra vertical height on tall phones (e.g. 19.5:9 / 20:9)
const HEIGHT_BRIDGE_STRIPS = [0, 1, 2, 3, 4, 5, 6];

export const HeroSection: React.FC = () => {
  const [heroImgError, setHeroImgError] = useState(false);
  const copy = WEDDING_COPY.hero;

  return (
    <section
      id="invitation"
      className="sticky top-0 z-10 h-[100dvh] w-full overflow-hidden bg-[#F7E6CD]"
    >
      <div className="relative h-full w-full [container-type:size]">
        {/* Full-bleed edge-to-edge height-adaptive Bengali wedding card background (0% clipping on any screen height) */}
        {!heroImgError ? (
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
          >
            {/* Middle Seamless Parchment & Dotted-Border Bridge (fills extra height on tall devices beyond 9:16) */}
            <div className="absolute inset-x-0 top-[90.5cqw] bottom-[86cqw] overflow-hidden flex flex-col">
              {HEIGHT_BRIDGE_STRIPS.map((stripIdx) => (
                <div key={stripIdx} className="relative w-full h-[9cqw] shrink-0 overflow-hidden">
                  <img
                    src={HERO_BG_IMAGE_PATH}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="absolute left-0 top-[-90.6cqw] w-full h-[177.6833cqw] max-w-none object-fill"
                  />
                </div>
              ))}
            </div>

            {/* Top Artwork Slice: Crimson double border, corner alpona, banana leaves, jasmine garland & Banarasi drape */}
            <div className="absolute top-0 inset-x-0 h-[91cqw] overflow-hidden">
              <img
                src={HERO_BG_IMAGE_PATH}
                alt="Bengali wedding invitation background featuring banana leaves, jasmine garland, hibiscus, Banarasi drape, illustrated couple Kunal Ash and Trishitha Chowdhury, Topor, Mangal Ghat, brass Pradip, and Mishti"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="absolute top-0 left-0 w-full h-[177.6833cqw] max-w-none object-fill"
              />
            </div>

            {/* Bottom Artwork Slice: Illustrated couple, Topor, Mangal Ghat, brass Pradip, Mishti & crimson cloth base */}
            <div className="absolute bottom-0 inset-x-0 h-[86.6833cqw] overflow-hidden">
              <img
                src={HERO_BG_IMAGE_PATH}
                alt=""
                referrerPolicy="no-referrer"
                className="absolute bottom-0 left-0 w-full h-[177.6833cqw] max-w-none object-fill"
              />
            </div>
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
          />
        )}

        {/* Invitation Typography & Ornaments centered cleanly inside the open parchment above the illustrated couple */}
        <div className="relative z-10 h-full w-full flex flex-col items-center justify-between text-center px-[9.5cqw] pt-[5.2cqw] pb-[clamp(6px,1.2cqh,12px)]">
          {/* Open Parchment Card Area strictly above the illustrated couple */}
          <div className="w-full flex-1 flex flex-col items-center justify-evenly pb-[59cqw]">
            {/* Top Company / Studio Branding Lockup */}
            <div className="inline-flex items-center justify-center gap-1.5 px-2">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-[clamp(15px,4cqw,19px)] h-[clamp(12px,3.2cqw,15px)] rounded-xs bg-[#8B1313] border border-[#E0AE49]/85 text-[#FBF1DF] shadow-2xs shrink-0"
              >
                <Camera className="w-[clamp(9px,2.4cqw,11px)] h-[clamp(9px,2.4cqw,11px)]" />
              </span>
              <span aria-hidden="true" className="h-3 w-[1px] bg-[#8B1313]/35" />
              <span className="font-serif text-[clamp(8px,min(2.25cqw,1.2cqh),10.5px)] font-semibold tracking-[0.16em] text-[#3A1711] whitespace-nowrap">
                THE PHOTOGRAPHER HOUSE
              </span>
            </div>

            {/* Topor Crest, Main Bengali Invitation Title & Golden Brush */}
            <div className="flex flex-col items-center max-w-[68cqw]">
              <ToporCrest className="w-[clamp(82px,min(26cqw,14.5cqh),124px)] h-auto" />
              <h1 className="mt-0.5 leading-[1.08] font-bold text-[#8B1313] tracking-tight whitespace-nowrap text-[clamp(1.32rem,min(7.2cqw,3.85cqh),2rem)]">
                {copy.title}
              </h1>
              <GoldenBrushFlourish className="w-[clamp(88px,min(28cqw,15.5cqh),130px)] h-auto mt-0.5" />
            </div>

            {/* Concise Ceremonial Greeting */}
            <div className="w-full max-w-[66cqw] text-[clamp(9px,min(2.55cqw,1.35cqh),11.5px)] leading-[1.38] font-medium text-[#3A1711]">
              <p className="font-semibold text-[#6D0D0D]">{copy.greetingLine1}</p>
              <p className="mt-0.5">{copy.greetingLine2}</p>
            </div>

            <LotusDivider className="w-full max-w-[64cqw]" />

            {/* Couple Names: Kunal Ash & Trishitha Chowdhury */}
            <div className="w-full flex items-center justify-center gap-[1.2cqw]">
              <LeafFlourish className="w-[clamp(13px,4cqw,20px)] h-auto shrink-0" />
              <div className="text-right min-w-0">
                <p className="font-serif text-[clamp(0.88rem,min(4.35cqw,2.3cqh),1.2rem)] font-bold text-[#8B1313] leading-tight whitespace-nowrap">
                  Kunal Ash
                </p>
                <div className="mt-0.5 h-[1.5px] w-full bg-gradient-to-r from-[#C48A26]/20 via-[#C48A26] to-[#C48A26]/85" />
              </div>

              <GoldenAmpersandWreath className="w-[clamp(30px,min(9.4cqw,5cqh),42px)] h-[clamp(30px,min(9.4cqw,5cqh),42px)] mx-0.5" />

              <div className="text-left min-w-0">
                <p className="font-serif text-[clamp(0.84rem,min(4.05cqw,2.15cqh),1.14rem)] font-bold text-[#8B1313] leading-tight">
                  Trishitha
                  <span className="block">Chowdhury</span>
                </p>
                <div className="mt-0.5 h-[1.5px] w-full bg-gradient-to-l from-[#C48A26]/20 via-[#C48A26] to-[#C48A26]/85" />
              </div>
              <LeafFlourish flip className="w-[clamp(13px,4cqw,20px)] h-auto shrink-0" />
            </div>

            {/* Shubho Bibaho Plaque Position with Golden Leaves */}
            <ScallopedPlaque label={copy.ceremonyBadge} />

            {/* Signature Bengali Card Date | Time + Venue Block */}
            <div className="w-full flex flex-col items-center gap-[clamp(4px,0.8cqh,7px)]">
              <div className="inline-flex items-center justify-center gap-[clamp(8px,2.6cqw,15px)]">
                {/* Date Column */}
                <div className="inline-flex items-center gap-1.5 text-left">
                  <Calendar
                    className="w-[clamp(11px,3.1cqw,14px)] h-[clamp(11px,3.1cqw,14px)] text-[#8B1313] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="leading-tight">
                    <p className="text-[clamp(10px,min(2.85cqw,1.5cqh),12.5px)] font-bold text-[#3A1711] tabular-nums whitespace-nowrap">
                      {copy.bengaliDate}
                    </p>
                    <p className="text-[clamp(8.5px,min(2.4cqw,1.28cqh),10.5px)] font-medium text-[#5C291E] tabular-nums whitespace-nowrap">
                      {copy.englishDate}
                    </p>
                  </div>
                </div>

                {/* Crisp Crimson Vertical Divider */}
                <span
                  aria-hidden="true"
                  className="h-[clamp(20px,3.2cqh,28px)] w-[1px] bg-[#8B1313]/45 shrink-0"
                />

                {/* Time Column */}
                <div className="inline-flex items-center gap-1.5 text-left">
                  <Clock
                    className="w-[clamp(11px,3.1cqw,14px)] h-[clamp(11px,3.1cqw,14px)] text-[#8B1313] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="leading-tight">
                    <p className="text-[clamp(10px,min(2.85cqw,1.5cqh),12.5px)] font-bold text-[#3A1711] whitespace-nowrap">
                      {copy.timeLine1}
                    </p>
                    <p className="text-[clamp(8.5px,min(2.4cqw,1.28cqh),10.5px)] font-medium text-[#5C291E] whitespace-nowrap">
                      {copy.timeLine2}
                    </p>
                  </div>
                </div>
              </div>

              {/* Venue Line centered directly below Date | Time */}
              <div className="flex flex-col items-center text-center leading-tight">
                <p className="inline-flex items-center justify-center gap-1 text-[clamp(10px,min(2.85cqw,1.5cqh),12.5px)] font-bold text-[#3A1711]">
                  <MapPin
                    className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#8B1313] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{copy.venueLine1}</span>
                </p>
                <p className="mt-0.5 text-[clamp(9px,min(2.45cqw,1.3cqh),10.5px)] font-medium text-[#5C291E]">
                  {copy.venueLine2}
                </p>
              </div>
            </div>

            {/* Lower Lotus Divider & Closing Card Blessing */}
            <div className="w-full max-w-[68cqw] flex flex-col items-center gap-0.5">
              <LotusDivider className="w-full max-w-[58cqw]" />
              <p className="text-[clamp(9px,min(2.5cqw,1.34cqh),11px)] font-medium text-[#3A1711] leading-snug">
                {copy.closingBlessing}
              </p>
            </div>
          </div>

          {/* Subtle Bottom Scroll Cue over the crimson cloth base */}
          <a
            href="#save-the-date"
            aria-label="Scroll to calendar and countdown"
            className="inline-flex flex-col items-center gap-0.5 px-4 py-0.5 text-[clamp(8.5px,2.2cqw,10px)] font-semibold tracking-[0.22em] text-[#FFF9EF] drop-shadow-[0_1px_3px_rgba(30,5,5,0.85)] hover:opacity-90 transition-opacity"
          >
            <span>SCROLL</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
