import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronUp, Heart } from 'lucide-react';
import { FOOTER_BG_IMAGE_PATH, WEDDING_COPY } from '../data/weddingData';
import { GoldenBrushFlourish, LotusDivider, ScallopedActionButton, ToporCrest } from './CardOrnaments';
import { Watermark } from './watermark';

const revealUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1.6, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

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
            <motion.div {...revealUp(0.1)} className="flex flex-col items-center">
              <ToporCrest className="w-[clamp(72px,21cqw,96px)] h-auto mt-[0.45cqh]" />

              <div className="mt-[1.1cqh] flex flex-col items-center font-serif text-[clamp(1.06rem,4.75cqw,1.36rem)] font-bold text-[#8B1313] leading-tight">
                <span>Kunal Ash</span>
                <span className="text-[0.85em] text-[#C48A26] my-[0.2cqh]">&amp;</span>
                <span>Trishitha Chowdhury</span>
              </div>
              <GoldenBrushFlourish className="w-[clamp(84px,26cqw,118px)] h-auto mt-[0.65cqh]" />
            </motion.div>

            <motion.div {...revealUp(0.25)} className="flex flex-col items-center">
              <p className="mt-[1.6cqh] text-[clamp(11px,3.15cqw,14px)] font-semibold text-[#3A1711] leading-snug">
                {copy.blessing}
              </p>
              <p className="mt-[0.65cqh] text-[clamp(9.5px,2.65cqw,12px)] font-medium text-[#6C3F32] leading-snug">
                {copy.families}
              </p>
            </motion.div>

            <motion.div {...revealUp(0.35)} className="w-full flex flex-col items-center">
              <LotusDivider className="mt-[2cqh] w-full max-w-[58cqw]" />

              <div className="mt-[2.1cqh]">
                <ScallopedActionButton
                  onClick={handleBackToTop}
                  label={copy.backToTop}
                  icon={<ChevronUp className="w-[clamp(12px,3.2cqw,14px)] h-[clamp(12px,3.2cqw,14px)]" aria-hidden="true" />}
                />
              </div>
            </motion.div>

            <motion.div {...revealUp(0.45)} className="w-full">
              <Watermark />
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};
