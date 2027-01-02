import type { RefObject } from 'react';
import { motion, useTransform, type MotionValue } from 'framer-motion';

interface CanopyCurtainProps {
  scrollYProgress: MotionValue<number>;
}

const GPU_STYLE = {
  backfaceVisibility: 'hidden' as const,
  WebkitBackfaceVisibility: 'hidden' as const,
};

interface MobileCanopyCurtainProps {
  leftRef: RefObject<HTMLDivElement | null>;
  rightRef: RefObject<HTMLDivElement | null>;
}

/**
 * Mobile Portrait Botanical Curtain (<640px — identical on iOS & Android):
 * Uses `meet` aspect-ratio + `overflow-visible` + native left/right coordinates (no `-scale-x-100` slice clipping)
 * so every leaf tip tapers cleanly with zero vertical/horizontal hard cuts across 360px–430px phones.
 * Driven 1:1 via direct DOM GPU translate3d (zero sticky trap, zero React re-render per scroll frame).
 */
export function MobileCanopyCurtain({ leftRef, rightRef }: MobileCanopyCurtainProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[25] pointer-events-none overflow-hidden select-none"
    >
      {/* Left Organic Botanical Framing */}
      <div
        ref={leftRef}
        style={GPU_STYLE}
        className="absolute left-0 top-0 bottom-0 w-[52vw] max-w-[230px] origin-left transform-gpu will-change-transform"
      >
        <svg
          viewBox="0 0 220 900"
          preserveAspectRatio="xMinYMid meet"
          className="w-full h-full block overflow-visible"
          fill="none"
        >
          <defs>
            <path id="ml-sm" d="M0 0 C11 -5.5 26 -4.5 40 0 C26 4.5 11 5.5 0 0 Z" />
            <path id="ml-md" d="M0 0 C16 -8 38 -6.5 60 0 C38 6.5 16 8 0 0 Z" />
            <path id="ml-lg" d="M0 0 C22 -11 52 -9 82 0 C52 9 22 11 0 0 Z" />
          </defs>

          {/* Mid-depth dark forest emerald layer */}
          <g fill="#123022" fillOpacity="0.94">
            {/* Upper-left corner bough tucked cleanly between navbar & tagline */}
            <path d="M-24 62 Q22 72 64 102" stroke="#123022" strokeWidth="3.8" strokeLinecap="round" />
            <use href="#ml-md" transform="translate(-4 66) rotate(-18)" />
            <use href="#ml-sm" transform="translate(26 78) rotate(8)" />
            <use href="#ml-sm" transform="translate(48 92) rotate(24)" />
            <use href="#ml-md" transform="translate(4 74) rotate(36)" />

            {/* Mid-horizon bough framing hills & reservoir left of bucket hat */}
            <path d="M-24 338 Q34 352 96 394" stroke="#123022" strokeWidth="4.4" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(-4 344) rotate(-26)" />
            <use href="#ml-md" transform="translate(30 356) rotate(-10)" />
            <use href="#ml-sm" transform="translate(66 374) rotate(12)" />
            <use href="#ml-md" transform="translate(12 354) rotate(28)" />
            <use href="#ml-sm" transform="translate(46 372) rotate(40)" />

            {/* Lower-left fern frond hugging corner cleanly below KEHUTANAN */}
            <path d="M-24 812 Q28 762 92 738" stroke="#193E2D" strokeWidth="4.8" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(-4 790) rotate(-46)" />
            <use href="#ml-md" transform="translate(24 768) rotate(-32)" />
            <use href="#ml-sm" transform="translate(56 750) rotate(-18)" />
            <use href="#ml-md" transform="translate(14 786) rotate(8)" />
            <use href="#ml-sm" transform="translate(46 768) rotate(16)" />
          </g>

          {/* Deep foreground silhouette with slim edge anchor */}
          <g fill="#040A07">
            <path d="M-28 -40 H14 C8 220 6 460 12 680 C16 780 22 860 32 940 H-28 Z" />

            {/* Subtle upper silhouette sprig */}
            <path d="M-16 86 Q16 98 46 124" stroke="#040A07" strokeWidth="4" strokeLinecap="round" />
            <use href="#ml-sm" transform="translate(2 92) rotate(16)" />
            <use href="#ml-sm" transform="translate(16 104) rotate(42)" />

            {/* Mid-lower dark foreground branch beside jacket shoulder */}
            <path d="M-20 434 Q28 446 82 482" stroke="#040A07" strokeWidth="4.8" strokeLinecap="round" />
            <use href="#ml-md" transform="translate(-2 440) rotate(-16)" />
            <use href="#ml-sm" transform="translate(36 454) rotate(6)" />
            <use href="#ml-sm" transform="translate(62 470) rotate(22)" />
            <use href="#ml-md" transform="translate(10 452) rotate(32)" />

            {/* Bottom corner ground fern */}
            <path d="M-20 886 Q34 838 104 824" stroke="#040A07" strokeWidth="5.2" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(2 866) rotate(-30)" />
            <use href="#ml-md" transform="translate(40 844) rotate(-18)" />
            <use href="#ml-sm" transform="translate(76 830) rotate(-6)" />
            <use href="#ml-md" transform="translate(0 846) rotate(-52)" />
          </g>
        </svg>
      </div>

      {/* Right Organic Botanical Framing (native right-edge coordinates, zero transform-flip clipping) */}
      <div
        ref={rightRef}
        style={GPU_STYLE}
        className="absolute right-0 top-0 bottom-0 w-[52vw] max-w-[230px] origin-right transform-gpu will-change-transform"
      >
        <svg
          viewBox="0 0 220 900"
          preserveAspectRatio="xMaxYMid meet"
          className="w-full h-full block overflow-visible"
          fill="none"
        >
          <defs>
            <path id="mr-sm" d="M0 0 C-11 -5.5 -26 -4.5 -40 0 C-26 4.5 -11 5.5 0 0 Z" />
            <path id="mr-md" d="M0 0 C-16 -8 -38 -6.5 -60 0 C-38 6.5 -16 8 0 0 Z" />
            <path id="mr-lg" d="M0 0 C-22 -11 -52 -9 -82 0 C-52 9 -22 11 0 0 Z" />
          </defs>

          {/* Mid-depth dark forest emerald layer */}
          <g fill="#123022" fillOpacity="0.94">
            {/* Upper-right corner bough tucked cleanly below EN/ID pill */}
            <path d="M244 74 Q198 84 156 114" stroke="#123022" strokeWidth="3.8" strokeLinecap="round" />
            <use href="#mr-md" transform="translate(224 78) rotate(18)" />
            <use href="#mr-sm" transform="translate(194 90) rotate(-8)" />
            <use href="#mr-sm" transform="translate(172 104) rotate(-24)" />
            <use href="#mr-md" transform="translate(216 86) rotate(-36)" />

            {/* Mid-horizon bough framing reservoir right of bucket hat */}
            <path d="M244 362 Q186 376 124 418" stroke="#123022" strokeWidth="4.4" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(224 368) rotate(26)" />
            <use href="#mr-md" transform="translate(190 380) rotate(10)" />
            <use href="#mr-sm" transform="translate(154 398) rotate(-12)" />
            <use href="#mr-md" transform="translate(208 378) rotate(-28)" />
            <use href="#mr-sm" transform="translate(174 396) rotate(-40)" />

            {/* Lower-right fern frond hugging corner cleanly below KEHUTANAN */}
            <path d="M244 804 Q192 754 128 730" stroke="#193E2D" strokeWidth="4.8" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(224 782) rotate(46)" />
            <use href="#mr-md" transform="translate(196 760) rotate(32)" />
            <use href="#mr-sm" transform="translate(164 742) rotate(18)" />
            <use href="#mr-md" transform="translate(206 778) rotate(-8)" />
            <use href="#mr-sm" transform="translate(174 760) rotate(-16)" />
          </g>

          {/* Deep foreground silhouette with slim edge anchor */}
          <g fill="#040A07">
            <path d="M248 -40 H206 C212 220 214 460 208 680 C204 780 198 860 188 940 H248 Z" />

            {/* Subtle upper silhouette sprig */}
            <path d="M236 98 Q204 110 174 136" stroke="#040A07" strokeWidth="4" strokeLinecap="round" />
            <use href="#mr-sm" transform="translate(218 104) rotate(-16)" />
            <use href="#mr-sm" transform="translate(204 116) rotate(-42)" />

            {/* Mid-lower dark foreground branch beside right shoulder */}
            <path d="M240 456 Q192 468 138 504" stroke="#040A07" strokeWidth="4.8" strokeLinecap="round" />
            <use href="#mr-md" transform="translate(222 462) rotate(16)" />
            <use href="#mr-sm" transform="translate(184 476) rotate(-6)" />
            <use href="#mr-sm" transform="translate(158 492) rotate(-22)" />
            <use href="#mr-md" transform="translate(210 474) rotate(-32)" />

            {/* Bottom corner ground fern */}
            <path d="M240 886 Q186 838 116 824" stroke="#040A07" strokeWidth="5.2" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(218 866) rotate(30)" />
            <use href="#mr-md" transform="translate(180 844) rotate(18)" />
            <use href="#mr-sm" transform="translate(144 830) rotate(6)" />
            <use href="#mr-md" transform="translate(220 846) rotate(52)" />
          </g>
        </svg>
      </div>
    </div>
  );
}

/**
 * Desktop / Widescreen Botanical Curtain (>=640px):
 * Exact original deploy (c2b8361) curves & framing — untouched by mobile edits.
 */
export function DesktopCanopyCurtain({ scrollYProgress }: CanopyCurtainProps) {
  const leftX = useTransform(scrollYProgress, [0, 0.36], ['0%', '-82%']);
  const rightX = useTransform(scrollYProgress, [0, 0.36], ['0%', '82%']);
  const topY = useTransform(scrollYProgress, [0, 0.34], ['0%', '-58%']);
  const canopyScale = useTransform(scrollYProgress, [0, 0.38], [1, 1.24]);
  const canopyOpacity = useTransform(scrollYProgress, [0.08, 0.36], [1, 0]);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[25] pointer-events-none overflow-hidden select-none"
    >
      {/* Left Lush Botanical Canopy Framing */}
      <motion.div
        style={{ x: leftX, y: topY, scale: canopyScale, opacity: canopyOpacity, ...GPU_STYLE }}
        className="absolute left-0 top-0 bottom-0 w-[37vw] max-w-[600px] origin-left transform-gpu will-change-transform"
      >
        <svg
          viewBox="0 0 560 900"
          preserveAspectRatio="xMinYMid slice"
          className="w-full h-full block"
          fill="none"
        >
          <defs>
            <path id="lb-sm" d="M0 0 C18 -11 44 -9 68 0 C44 9 18 11 0 0 Z" />
            <path id="lb-md" d="M0 0 C28 -16 68 -13 106 0 C68 13 28 16 0 0 Z" />
            <path id="lb-lg" d="M0 0 C40 -22 96 -17 150 0 C96 17 40 22 0 0 Z" />
            <path id="lb-fern" d="M0 0 C38 -11 88 -8 138 0 C88 8 38 11 0 0 Z" />
          </defs>

          <g fill="#0A1A13" fillOpacity="0.95">
            <path d="M-20 34 Q185 80 390 190" stroke="#0A1A13" strokeWidth="7" strokeLinecap="round" />
            <use href="#lb-lg" transform="translate(55 52) rotate(-26)" />
            <use href="#lb-lg" transform="translate(132 76) rotate(-14)" />
            <use href="#lb-md" transform="translate(210 106) rotate(-2)" />
            <use href="#lb-md" transform="translate(285 140) rotate(12)" />
            <use href="#lb-sm" transform="translate(348 172) rotate(22)" />
            <use href="#lb-lg" transform="translate(76 62) rotate(32)" />
            <use href="#lb-lg" transform="translate(158 92) rotate(44)" />
            <use href="#lb-md" transform="translate(238 128) rotate(52)" />
            <use href="#lb-md" transform="translate(310 162) rotate(48)" />

            <path d="M-20 315 Q150 326 320 402" stroke="#0A1A13" strokeWidth="6" strokeLinecap="round" />
            <use href="#lb-lg" transform="translate(34 318) rotate(-32)" />
            <use href="#lb-lg" transform="translate(110 330) rotate(-18)" />
            <use href="#lb-md" transform="translate(186 352) rotate(-6)" />
            <use href="#lb-md" transform="translate(256 378) rotate(8)" />
            <use href="#lb-lg" transform="translate(64 328) rotate(26)" />
            <use href="#lb-md" transform="translate(148 346) rotate(36)" />
            <use href="#lb-md" transform="translate(222 372) rotate(30)" />

            <path d="M-20 828 Q154 686 384 592" stroke="#0A1A13" strokeWidth="7.5" strokeLinecap="round" />
            <use href="#lb-fern" transform="translate(46 772) rotate(-54)" />
            <use href="#lb-fern" transform="translate(108 724) rotate(-44)" />
            <use href="#lb-fern" transform="translate(172 680) rotate(-36)" />
            <use href="#lb-fern" transform="translate(238 644) rotate(-28)" />
            <use href="#lb-md" transform="translate(302 618) rotate(-20)" />
            <use href="#lb-fern" transform="translate(72 762) rotate(6)" />
            <use href="#lb-fern" transform="translate(138 716) rotate(12)" />
            <use href="#lb-md" transform="translate(206 676) rotate(18)" />
            <use href="#lb-md" transform="translate(274 642) rotate(16)" />
          </g>

          <g fill="#040A07">
            <path d="M-25 -10 H102 C88 168 82 345 96 525 C106 665 122 790 154 910 H-25 Z" />
            <path d="M-15 -10 Q210 26 445 104" stroke="#040A07" strokeWidth="9" strokeLinecap="round" />
            <use href="#lb-lg" transform="translate(54 8) rotate(-14)" />
            <use href="#lb-lg" transform="translate(154 26) rotate(-4)" />
            <use href="#lb-lg" transform="translate(248 50) rotate(8)" />
            <use href="#lb-md" transform="translate(340 76) rotate(16)" />
            <use href="#lb-lg" transform="translate(38 18) rotate(28)" />
            <use href="#lb-lg" transform="translate(132 36) rotate(40)" />
            <use href="#lb-lg" transform="translate(226 60) rotate(48)" />
            <use href="#lb-md" transform="translate(314 86) rotate(46)" />
            <use href="#lb-sm" transform="translate(392 104) rotate(32)" />

            <path d="M-10 490 Q125 496 268 548" stroke="#040A07" strokeWidth="6.5" strokeLinecap="round" />
            <use href="#lb-lg" transform="translate(56 494) rotate(-24)" />
            <use href="#lb-md" transform="translate(142 508) rotate(-10)" />
            <use href="#lb-md" transform="translate(212 530) rotate(4)" />
            <use href="#lb-lg" transform="translate(76 504) rotate(28)" />
            <use href="#lb-md" transform="translate(162 522) rotate(34)" />

            <path d="M-20 905 Q128 768 336 692" stroke="#040A07" strokeWidth="8" strokeLinecap="round" />
            <use href="#lb-lg" transform="translate(28 854) rotate(-56)" />
            <use href="#lb-lg" transform="translate(86 802) rotate(-46)" />
            <use href="#lb-lg" transform="translate(152 758) rotate(-36)" />
            <use href="#lb-md" transform="translate(220 726) rotate(-26)" />
            <use href="#lb-md" transform="translate(282 704) rotate(-18)" />
            <use href="#lb-lg" transform="translate(56 846) rotate(6)" />
            <use href="#lb-lg" transform="translate(124 794) rotate(14)" />
            <use href="#lb-md" transform="translate(194 752) rotate(20)" />
            <use href="#lb-md" transform="translate(260 722) rotate(20)" />

            <path d="M-15 908 Q165 848 398 856" stroke="#040A07" strokeWidth="6.5" strokeLinecap="round" />
            <use href="#lb-lg" transform="translate(96 870) rotate(-24)" />
            <use href="#lb-md" transform="translate(198 856) rotate(-14)" />
            <use href="#lb-md" transform="translate(294 854) rotate(-6)" />
          </g>
        </svg>
      </motion.div>

      {/* Right Lush Botanical Canopy Framing */}
      <motion.div
        style={{ x: rightX, y: topY, scale: canopyScale, opacity: canopyOpacity, ...GPU_STYLE }}
        className="absolute right-0 top-0 bottom-0 w-[37vw] max-w-[600px] origin-right transform-gpu will-change-transform"
      >
        <svg
          viewBox="0 0 560 900"
          preserveAspectRatio="xMaxYMid slice"
          className="w-full h-full block"
          fill="none"
        >
          <defs>
            <path id="rb-sm" d="M0 0 C-18 -11 -44 -9 -68 0 C-44 9 -18 11 0 0 Z" />
            <path id="rb-md" d="M0 0 C-28 -16 -68 -13 -106 0 C-68 13 -28 16 0 0 Z" />
            <path id="rb-lg" d="M0 0 C-40 -22 -96 -17 -150 0 C-96 17 -40 22 0 0 Z" />
            <path id="rb-fern" d="M0 0 C-38 -11 -88 -8 -138 0 C-88 8 -38 11 0 0 Z" />
          </defs>

          <g fill="#0A1A13" fillOpacity="0.95">
            <path d="M580 44 Q375 90 172 200" stroke="#0A1A13" strokeWidth="7" strokeLinecap="round" />
            <use href="#rb-lg" transform="translate(505 62) rotate(26)" />
            <use href="#rb-lg" transform="translate(428 86) rotate(14)" />
            <use href="#rb-md" transform="translate(350 116) rotate(2)" />
            <use href="#rb-md" transform="translate(275 150) rotate(-12)" />
            <use href="#rb-sm" transform="translate(212 182) rotate(-22)" />
            <use href="#rb-lg" transform="translate(484 72) rotate(-32)" />
            <use href="#rb-lg" transform="translate(402 102) rotate(-44)" />
            <use href="#rb-md" transform="translate(322 138) rotate(-52)" />
            <use href="#rb-md" transform="translate(250 172) rotate(-48)" />

            <path d="M580 342 Q410 352 242 426" stroke="#0A1A13" strokeWidth="6" strokeLinecap="round" />
            <use href="#rb-lg" transform="translate(526 346) rotate(32)" />
            <use href="#rb-lg" transform="translate(450 358) rotate(18)" />
            <use href="#rb-md" transform="translate(374 380) rotate(6)" />
            <use href="#rb-md" transform="translate(304 406) rotate(-8)" />
            <use href="#rb-lg" transform="translate(496 356) rotate(-26)" />
            <use href="#rb-md" transform="translate(412 374) rotate(-36)" />
            <use href="#rb-md" transform="translate(338 398) rotate(-30)" />

            <path d="M580 818 Q406 678 178 586" stroke="#0A1A13" strokeWidth="7.5" strokeLinecap="round" />
            <use href="#rb-fern" transform="translate(514 762) rotate(54)" />
            <use href="#rb-fern" transform="translate(452 714) rotate(44)" />
            <use href="#rb-fern" transform="translate(388 672) rotate(36)" />
            <use href="#rb-fern" transform="translate(322 636) rotate(28)" />
            <use href="#rb-md" transform="translate(258 610) rotate(20)" />
            <use href="#rb-fern" transform="translate(488 754) rotate(-6)" />
            <use href="#rb-fern" transform="translate(422 708) rotate(-12)" />
            <use href="#rb-md" transform="translate(354 668) rotate(-18)" />
            <use href="#rb-md" transform="translate(286 634) rotate(-16)" />
          </g>

          <g fill="#040A07">
            <path d="M585 -10 H458 C472 168 478 345 464 525 C454 665 438 790 406 910 H585 Z" />
            <path d="M575 -8 Q350 30 118 110" stroke="#040A07" strokeWidth="9" strokeLinecap="round" />
            <use href="#rb-lg" transform="translate(506 12) rotate(14)" />
            <use href="#rb-lg" transform="translate(406 30) rotate(4)" />
            <use href="#rb-lg" transform="translate(312 54) rotate(-8)" />
            <use href="#rb-md" transform="translate(220 80) rotate(-16)" />
            <use href="#rb-lg" transform="translate(522 22) rotate(-28)" />
            <use href="#rb-lg" transform="translate(428 40) rotate(-40)" />
            <use href="#rb-lg" transform="translate(334 64) rotate(-48)" />
            <use href="#rb-md" transform="translate(246 90) rotate(-46)" />
            <use href="#rb-sm" transform="translate(168 108) rotate(-32)" />

            <path d="M570 505 Q435 512 292 564" stroke="#040A07" strokeWidth="6.5" strokeLinecap="round" />
            <use href="#rb-lg" transform="translate(504 510) rotate(24)" />
            <use href="#rb-md" transform="translate(418 524) rotate(10)" />
            <use href="#rb-md" transform="translate(348 546) rotate(-4)" />
            <use href="#rb-lg" transform="translate(484 520) rotate(-28)" />
            <use href="#rb-md" transform="translate(398 538) rotate(-34)" />

            <path d="M580 902 Q432 764 224 688" stroke="#040A07" strokeWidth="8" strokeLinecap="round" />
            <use href="#rb-lg" transform="translate(532 850) rotate(56)" />
            <use href="#rb-lg" transform="translate(474 798) rotate(46)" />
            <use href="#rb-lg" transform="translate(408 754) rotate(36)" />
            <use href="#rb-md" transform="translate(340 722) rotate(26)" />
            <use href="#rb-md" transform="translate(278 700) rotate(18)" />
            <use href="#rb-lg" transform="translate(504 842) rotate(-6)" />
            <use href="#rb-lg" transform="translate(436 790) rotate(-14)" />
            <use href="#rb-md" transform="translate(366 748) rotate(-20)" />
            <use href="#rb-md" transform="translate(300 718) rotate(-20)" />

            <path d="M575 908 Q395 848 162 856" stroke="#040A07" strokeWidth="6.5" strokeLinecap="round" />
            <use href="#rb-lg" transform="translate(464 870) rotate(24)" />
            <use href="#rb-md" transform="translate(362 856) rotate(14)" />
            <use href="#rb-md" transform="translate(266 854) rotate(6)" />
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
