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
 * Fuller, more visible forest-edge foliage (38vw) reaching inward toward the horizon & shoulders
 * while keeping the navbar & center title crisp. Driven 1:1 via direct DOM GPU translate3d
 * (no sticky trap, no React re-render per scroll frame).
 */
export function MobileCanopyCurtain({ leftRef, rightRef }: MobileCanopyCurtainProps) {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[25] pointer-events-none overflow-hidden select-none"
    >
      {/* Left Fuller Organic Botanical Framing */}
      <div
        ref={leftRef}
        style={GPU_STYLE}
        className="absolute left-0 top-[7svh] bottom-0 w-[38vw] max-w-[172px] origin-left transform-gpu will-change-transform"
      >
        <svg
          viewBox="0 0 210 760"
          preserveAspectRatio="xMinYMid slice"
          className="w-full h-full block"
          fill="none"
        >
          <defs>
            <path id="ml-sm" d="M0 0 C13 -6.5 30 -5.5 46 0 C30 5.5 13 6.5 0 0 Z" />
            <path id="ml-md" d="M0 0 C19 -10 44 -8 70 0 C44 8 19 10 0 0 Z" />
            <path id="ml-lg" d="M0 0 C26 -13.5 62 -11 96 0 C62 11 26 13.5 0 0 Z" />
          </defs>

          {/* Mid-depth dark forest emerald layer (clear contrast against sky & dark jacket) */}
          <g fill="#153526" fillOpacity="0.93">
            {/* Upper outer branch curving cleanly below navbar & around tagline */}
            <path d="M-12 24 Q34 40 76 76" stroke="#153526" strokeWidth="3.8" strokeLinecap="round" />
            <use href="#ml-md" transform="translate(-2 30) rotate(-14)" />
            <use href="#ml-sm" transform="translate(36 48) rotate(12)" />
            <use href="#ml-md" transform="translate(10 44) rotate(42)" />

            {/* Prominent mid-horizon branch beside reservoir & bucket hat */}
            <path d="M-12 288 Q68 308 158 368" stroke="#153526" strokeWidth="4.6" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(8 296) rotate(-24)" />
            <use href="#ml-lg" transform="translate(56 312) rotate(-8)" />
            <use href="#ml-md" transform="translate(108 336) rotate(10)" />
            <use href="#ml-sm" transform="translate(142 356) rotate(22)" />
            <use href="#ml-md" transform="translate(26 308) rotate(30)" />
            <use href="#ml-md" transform="translate(76 328) rotate(42)" />

            {/* Lower lush fern frond rising from bottom-left */}
            <path d="M-14 708 Q64 592 168 518" stroke="#1C4532" strokeWidth="5.2" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(12 662) rotate(-52)" />
            <use href="#ml-lg" transform="translate(48 616) rotate(-42)" />
            <use href="#ml-md" transform="translate(88 576) rotate(-32)" />
            <use href="#ml-sm" transform="translate(128 542) rotate(-22)" />
            <use href="#ml-md" transform="translate(30 652) rotate(8)" />
            <use href="#ml-md" transform="translate(74 610) rotate(16)" />
          </g>

          {/* Deep foreground silhouette */}
          <g fill="#050E0A">
            <path d="M-12 378 Q58 394 134 438" stroke="#050E0A" strokeWidth="5.2" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(6 386) rotate(-16)" />
            <use href="#ml-md" transform="translate(58 402) rotate(4)" />
            <use href="#ml-sm" transform="translate(104 424) rotate(18)" />
            <use href="#ml-md" transform="translate(22 398) rotate(34)" />

            <path d="M-12 748 Q64 672 166 644" stroke="#050E0A" strokeWidth="5.6" strokeLinecap="round" />
            <use href="#ml-lg" transform="translate(16 716) rotate(-34)" />
            <use href="#ml-md" transform="translate(68 684) rotate(-22)" />
            <use href="#ml-md" transform="translate(116 660) rotate(-10)" />
            <use href="#ml-md" transform="translate(8 682) rotate(-58)" />
          </g>
        </svg>
      </div>

      {/* Right Fuller Organic Botanical Framing */}
      <div
        ref={rightRef}
        style={GPU_STYLE}
        className="absolute right-0 top-[7svh] bottom-0 w-[38vw] max-w-[172px] origin-right transform-gpu will-change-transform"
      >
        <svg
          viewBox="0 0 210 760"
          preserveAspectRatio="xMaxYMid slice"
          className="w-full h-full block -scale-x-100"
          fill="none"
        >
          <defs>
            <path id="mr-sm" d="M0 0 C13 -6.5 30 -5.5 46 0 C30 5.5 13 6.5 0 0 Z" />
            <path id="mr-md" d="M0 0 C19 -10 44 -8 70 0 C44 8 19 10 0 0 Z" />
            <path id="mr-lg" d="M0 0 C26 -13.5 62 -11 96 0 C62 11 26 13.5 0 0 Z" />
          </defs>

          <g fill="#153526" fillOpacity="0.93">
            <path d="M-12 36 Q34 52 76 88" stroke="#153526" strokeWidth="3.8" strokeLinecap="round" />
            <use href="#mr-md" transform="translate(-2 42) rotate(-14)" />
            <use href="#mr-sm" transform="translate(36 60) rotate(12)" />
            <use href="#mr-md" transform="translate(10 56) rotate(42)" />

            <path d="M-12 312 Q68 332 158 392" stroke="#153526" strokeWidth="4.6" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(8 320) rotate(-24)" />
            <use href="#mr-lg" transform="translate(56 336) rotate(-8)" />
            <use href="#mr-md" transform="translate(108 360) rotate(10)" />
            <use href="#mr-sm" transform="translate(142 380) rotate(22)" />
            <use href="#mr-md" transform="translate(26 332) rotate(30)" />
            <use href="#mr-md" transform="translate(76 352) rotate(42)" />

            <path d="M-14 700 Q64 584 168 510" stroke="#1C4532" strokeWidth="5.2" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(12 654) rotate(-52)" />
            <use href="#mr-lg" transform="translate(48 608) rotate(-42)" />
            <use href="#mr-md" transform="translate(88 568) rotate(-32)" />
            <use href="#mr-sm" transform="translate(128 534) rotate(-22)" />
            <use href="#mr-md" transform="translate(30 644) rotate(8)" />
            <use href="#mr-md" transform="translate(74 602) rotate(16)" />
          </g>

          <g fill="#050E0A">
            <path d="M-12 398 Q58 414 134 458" stroke="#050E0A" strokeWidth="5.2" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(6 406) rotate(-16)" />
            <use href="#mr-md" transform="translate(58 422) rotate(4)" />
            <use href="#mr-sm" transform="translate(104 444) rotate(18)" />
            <use href="#mr-md" transform="translate(22 418) rotate(34)" />

            <path d="M-12 748 Q64 672 166 644" stroke="#050E0A" strokeWidth="5.6" strokeLinecap="round" />
            <use href="#mr-lg" transform="translate(16 716) rotate(-34)" />
            <use href="#mr-md" transform="translate(68 684) rotate(-22)" />
            <use href="#mr-md" transform="translate(116 660) rotate(-10)" />
            <use href="#mr-md" transform="translate(8 682) rotate(-58)" />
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
