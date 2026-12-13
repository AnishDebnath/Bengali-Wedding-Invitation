import React, { useState } from 'react';
import { Camera, ChevronUp, Heart } from 'lucide-react';
import { FOOTER_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import { GoldenBrushFlourish, LotusDivider, ToporCrest } from './CardOrnaments';

export const FooterSection: React.FC = () => {
  const [bgError, setBgError] = useState(false);
  const copy = WEDDING_COPY.footer;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative aspect-[9/16] w-full overflow-hidden bg-[#F8EAD2] border-t border-[#8B1313]/20 text-center">
      {/* Full-bleed 9:16 Traditional Bengali Wedding Couple Closing Illustration */}
      {!bgError ? (
        <img
          src={FOOTER_BG_IMAGE_PATH}
          alt="Illustrated Bengali wedding couple Kunal Ash and Trishitha Chowdhury with Topor, Mangal Ghat, brass Pradip, and Mishti"
          referrerPolicy="no-referrer"
          onError={() => setBgError(true)}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 parchment-sheet ceremonial-dotted-frame z-0"
        />
      )}

      {/* Footer Details Centered Cleanly Inside the Open Upper-Middle Parchment Space Above the Couple */}
      <div className="relative z-10 h-full w-full [container-type:size]">
        <div className="h-full w-full flex flex-col items-center justify-center px-[9.5cqw] pt-[13.5cqh] pb-[41.5cqh]">
          <div className="w-full max-w-[74cqw] flex flex-col items-center text-center">
            <Heart
              className="w-[clamp(12px,3.2cqw,14px)] h-[clamp(12px,3.2cqw,14px)] fill-[#C48A26] text-[#C48A26]"
              aria-hidden="true"
            />
            <ToporCrest className="w-[clamp(72px,21cqw,96px)] h-auto mt-[0.45cqh]" />

            <p className="mt-[1.1cqh] font-serif text-[clamp(1.06rem,4.75cqw,1.36rem)] font-bold text-[#8B1313] leading-tight">
              Kunal Ash &amp; Trishitha Chowdhury
            </p>
            <GoldenBrushFlourish className="w-[clamp(84px,26cqw,118px)] h-auto mt-[0.65cqh]" />

            <p className="mt-[1.6cqh] text-[clamp(11px,3.15cqw,14px)] font-semibold text-[#3A1711] leading-snug">
              {copy.blessing}
            </p>
            <p className="mt-[0.65cqh] text-[clamp(9.5px,2.65cqw,12px)] font-medium text-[#6C3F32] leading-snug">
              {copy.families}
            </p>

            <LotusDivider className="mt-[2cqh] w-full max-w-[58cqw]" />

            <button
              type="button"
              onClick={handleBackToTop}
              className="mt-[2.1cqh] min-h-[clamp(34px,5cqh,40px)] inline-flex items-center justify-center gap-1.5 px-[clamp(18px,5.5cqw,24px)] py-1.5 text-[clamp(9.5px,2.6cqw,11px)] font-bold tracking-[0.14em] uppercase text-[#8B1313] bg-[#FFFBF2]/95 border border-[#C48A26] hover:bg-[#8B1313] hover:text-[#FFF9EF] hover:border-[#8B1313] rounded-full transition-colors cursor-pointer shadow-xs"
            >
              <ChevronUp className="w-[clamp(12px,3.2cqw,14px)] h-[clamp(12px,3.2cqw,14px)]" />
              <span>{copy.backToTop}</span>
            </button>

            <div className="mt-[2.3cqh] pt-[1.3cqh] border-t border-[#8B1313]/18 w-full flex items-center justify-center gap-2 text-[clamp(8px,2.2cqw,10px)] font-semibold tracking-[0.18em] text-[#6C3F32]">
              <Camera
                className="w-[clamp(11px,3cqw,13.5px)] h-[clamp(11px,3cqw,13.5px)] text-[#8B1313] shrink-0"
                aria-hidden="true"
              />
              <span>{copy.studioCredit}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
