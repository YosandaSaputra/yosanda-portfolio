import { motion, useTransform, type MotionValue } from 'framer-motion';

interface HeroCanopyCurtainProps {
  scrollYProgress: MotionValue<number>;
  mobileOpen?: boolean;
}

/**
 * Botanical forest-edge framing:
 * - Mobile (<640px): plays a smooth GPU entrance parting animation on load (no sticky scroll trap)
 *   using layered deep-emerald & forest greens with subtle highlight rims so leaves remain visible
 *   over both sky and dark jacket, and responds to taps on the Hero.
 * - Desktop (sm+): full lush side-curtain framing linked smoothly to desktop scroll.
 */
export function HeroCanopyCurtain({
  scrollYProgress,
  mobileOpen = true,
}: HeroCanopyCurtainProps) {
  const leftX = useTransform(scrollYProgress, [0, 0.62], ['0%', '-82%']);
  const rightX = useTransform(scrollYProgress, [0, 0.62], ['0%', '82%']);
  const topY = useTransform(scrollYProgress, [0, 0.58], ['0%', '-58%']);
  const canopyScale = useTransform(scrollYProgress, [0, 0.65], [1, 1.24]);
  const canopyOpacity = useTransform(scrollYProgress, [0.12, 0.62], [1, 0]);

  const mobTransition = {
    duration: 1.05,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[25] pointer-events-none overflow-hidden select-none"
    >
      {/* ===================== MOBILE CANOPY (<640px, entrance + tap, zero scroll jank) ===================== */}
      <div className="sm:hidden absolute inset-0 overflow-hidden">
        {/* Top-Left Botanical Branch (sits cleanly below navbar on open, parts outward) */}
        <motion.svg
          initial={{ x: '18%', y: '10%', scale: 1.18, opacity: 1 }}
          animate={
            mobileOpen
              ? { x: '-8%', y: '-4%', scale: 1, opacity: 0.92 }
              : { x: '24%', y: '14%', scale: 1.22, opacity: 1 }
          }
          transition={mobTransition}
          viewBox="0 0 240 240"
          className="absolute top-6 left-0 w-[52vw] max-w-[225px] aspect-square origin-top-left transform-gpu will-change-transform"
          fill="none"
        >
          <defs>
            <path id="mc1-sm" d="M0 0 C12 -6 28 -5 44 0 C28 5 12 6 0 0 Z" />
            <path id="mc1-md" d="M0 0 C18 -10 42 -8 66 0 C42 8 18 10 0 0 Z" />
            <path id="mc1-lg" d="M0 0 C24 -13 56 -11 88 0 C56 11 24 13 0 0 Z" />
          </defs>
          {/* Mid emerald-forest layer with subtle sunlit edge */}
          <g fill="#183A2A" stroke="#2D6A4F" strokeOpacity="0.45" strokeWidth="0.9">
            <path d="M-12 22 Q86 42 182 108" stroke="#183A2A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <use href="#mc1-lg" transform="translate(26 28) rotate(-18)" />
            <use href="#mc1-md" transform="translate(74 44) rotate(-4)" />
            <use href="#mc1-md" transform="translate(120 66) rotate(10)" />
            <use href="#mc1-sm" transform="translate(158 90) rotate(22)" />
            <use href="#mc1-lg" transform="translate(40 38) rotate(32)" />
            <use href="#mc1-md" transform="translate(88 56) rotate(44)" />
            <use href="#mc1-sm" transform="translate(132 80) rotate(50)" />
          </g>
          {/* Deep foreground silhouette */}
          <g fill="#0A1B13">
            <path d="M-10 -2 Q94 14 196 58" stroke="#0A1B13" strokeWidth="5.5" strokeLinecap="round" />
            <use href="#mc1-lg" transform="translate(18 8) rotate(14)" />
            <use href="#mc1-md" transform="translate(74 22) rotate(22)" />
            <use href="#mc1-md" transform="translate(126 38) rotate(26)" />
            <use href="#mc1-sm" transform="translate(168 52) rotate(22)" />
            <use href="#mc1-md" transform="translate(12 72) rotate(-10)" />
            <use href="#mc1-md" transform="translate(30 88) rotate(36)" />
          </g>
        </motion.svg>

        {/* Top-Right Botanical Branch */}
        <motion.svg
          initial={{ x: '-18%', y: '10%', scale: 1.18, opacity: 1 }}
          animate={
            mobileOpen
              ? { x: '8%', y: '-4%', scale: 1, opacity: 0.92 }
              : { x: '-24%', y: '14%', scale: 1.22, opacity: 1 }
          }
          transition={mobTransition}
          viewBox="0 0 240 240"
          className="absolute top-6 right-0 w-[52vw] max-w-[225px] aspect-square origin-top-right transform-gpu will-change-transform"
          fill="none"
        >
          <defs>
            <path id="mc2-sm" d="M0 0 C-12 -6 -28 -5 -44 0 C-28 5 -12 6 0 0 Z" />
            <path id="mc2-md" d="M0 0 C-18 -10 -42 -8 -66 0 C-42 8 -18 10 0 0 Z" />
            <path id="mc2-lg" d="M0 0 C-24 -13 -56 -11 -88 0 C-56 11 -24 13 0 0 Z" />
          </defs>
          <g fill="#183A2A" stroke="#2D6A4F" strokeOpacity="0.45" strokeWidth="0.9">
            <path d="M252 28 Q154 48 58 114" stroke="#183A2A" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <use href="#mc2-lg" transform="translate(214 34) rotate(18)" />
            <use href="#mc2-md" transform="translate(166 50) rotate(4)" />
            <use href="#mc2-md" transform="translate(120 72) rotate(-10)" />
            <use href="#mc2-sm" transform="translate(82 96) rotate(-22)" />
            <use href="#mc2-lg" transform="translate(200 44) rotate(-32)" />
            <use href="#mc2-md" transform="translate(152 62) rotate(-44)" />
          </g>
          <g fill="#0A1B13">
            <path d="M250 2 Q146 18 44 62" stroke="#0A1B13" strokeWidth="5.5" strokeLinecap="round" />
            <use href="#mc2-lg" transform="translate(222 12) rotate(-14)" />
            <use href="#mc2-md" transform="translate(166 26) rotate(-22)" />
            <use href="#mc2-md" transform="translate(114 42) rotate(-26)" />
            <use href="#mc2-sm" transform="translate(72 56) rotate(-22)" />
            <use href="#mc2-md" transform="translate(228 76) rotate(10)" />
          </g>
        </motion.svg>

        {/* Bottom-Left Fern Cluster (emerald rim highlight so visible against dark jacket) */}
        <motion.svg
          initial={{ x: '22%', y: '-8%', scale: 1.2, opacity: 1 }}
          animate={
            mobileOpen
              ? { x: '-10%', y: '6%', scale: 1, opacity: 0.9 }
              : { x: '28%', y: '-12%', scale: 1.25, opacity: 1 }
          }
          transition={mobTransition}
          viewBox="0 0 240 240"
          className="absolute bottom-0 left-0 w-[48vw] max-w-[210px] aspect-square origin-bottom-left transform-gpu will-change-transform"
          fill="none"
        >
          <defs>
            <path id="mc3-sm" d="M0 0 C12 -6 28 -5 44 0 C28 5 12 6 0 0 Z" />
            <path id="mc3-md" d="M0 0 C18 -10 42 -8 66 0 C42 8 18 10 0 0 Z" />
            <path id="mc3-lg" d="M0 0 C24 -13 56 -11 88 0 C56 11 24 13 0 0 Z" />
          </defs>
          <g fill="#163627" stroke="#499F78" strokeOpacity="0.38" strokeWidth="1">
            <path d="M-12 244 Q64 162 174 108" stroke="#1E4D3B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <use href="#mc3-lg" transform="translate(20 206) rotate(-52)" />
            <use href="#mc3-md" transform="translate(60 172) rotate(-42)" />
            <use href="#mc3-md" transform="translate(102 144) rotate(-32)" />
            <use href="#mc3-sm" transform="translate(142 122) rotate(-22)" />
            <use href="#mc3-md" transform="translate(38 200) rotate(6)" />
            <use href="#mc3-md" transform="translate(82 168) rotate(14)" />
            <use href="#mc3-sm" transform="translate(124 142) rotate(18)" />
          </g>
          <g fill="#0A1B13" stroke="#2D6A4F" strokeOpacity="0.35" strokeWidth="0.8">
            <path d="M-10 248 Q74 202 180 200" stroke="#163627" strokeWidth="5" strokeLinecap="round" fill="none" />
            <use href="#mc3-lg" transform="translate(28 220) rotate(-30)" />
            <use href="#mc3-md" transform="translate(84 206) rotate(-18)" />
            <use href="#mc3-sm" transform="translate(136 202) rotate(-8)" />
          </g>
        </motion.svg>

        {/* Bottom-Right Fern Cluster */}
        <motion.svg
          initial={{ x: '-22%', y: '-8%', scale: 1.2, opacity: 1 }}
          animate={
            mobileOpen
              ? { x: '10%', y: '6%', scale: 1, opacity: 0.9 }
              : { x: '-28%', y: '-12%', scale: 1.25, opacity: 1 }
          }
          transition={mobTransition}
          viewBox="0 0 240 240"
          className="absolute bottom-0 right-0 w-[48vw] max-w-[210px] aspect-square origin-bottom-right transform-gpu will-change-transform"
          fill="none"
        >
          <defs>
            <path id="mc4-sm" d="M0 0 C-12 -6 -28 -5 -44 0 C-28 5 -12 6 0 0 Z" />
            <path id="mc4-md" d="M0 0 C-18 -10 -42 -8 -66 0 C-42 8 -18 10 0 0 Z" />
            <path id="mc4-lg" d="M0 0 C-24 -13 -56 -11 -88 0 C-56 11 -24 13 0 0 Z" />
          </defs>
          <g fill="#163627" stroke="#499F78" strokeOpacity="0.38" strokeWidth="1">
            <path d="M252 244 Q176 162 66 108" stroke="#1E4D3B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            <use href="#mc4-lg" transform="translate(220 206) rotate(52)" />
            <use href="#mc4-md" transform="translate(180 172) rotate(42)" />
            <use href="#mc4-md" transform="translate(138 144) rotate(32)" />
            <use href="#mc4-sm" transform="translate(98 122) rotate(22)" />
            <use href="#mc4-md" transform="translate(202 200) rotate(-6)" />
            <use href="#mc4-md" transform="translate(158 168) rotate(-14)" />
            <use href="#mc4-sm" transform="translate(116 142) rotate(-18)" />
          </g>
          <g fill="#0A1B13" stroke="#2D6A4F" strokeOpacity="0.35" strokeWidth="0.8">
            <path d="M250 248 Q166 202 60 200" stroke="#163627" strokeWidth="5" strokeLinecap="round" fill="none" />
            <use href="#mc4-lg" transform="translate(212 220) rotate(30)" />
            <use href="#mc4-md" transform="translate(156 206) rotate(18)" />
            <use href="#mc4-sm" transform="translate(104 202) rotate(8)" />
          </g>
        </motion.svg>
      </div>

      {/* ===================== DESKTOP CANOPY (sm+) ===================== */}
      <div className="hidden sm:block absolute inset-0 overflow-hidden">
        {/* Left Lush Botanical Canopy Framing */}
        <motion.div
          style={{ x: leftX, y: topY, scale: canopyScale, opacity: canopyOpacity }}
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
          style={{ x: rightX, y: topY, scale: canopyScale, opacity: canopyOpacity }}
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
    </div>
  );
}
