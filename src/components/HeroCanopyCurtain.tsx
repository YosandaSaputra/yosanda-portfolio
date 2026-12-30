import { motion, useTransform, type MotionValue } from 'framer-motion';

interface HeroCanopyCurtainProps {
  scrollYProgress: MotionValue<number>;
  isParted?: boolean;
}

/**
 * Lush botanical forest-edge framing with crisp tapered leaves & layered fern fronds.
 * Desktop keeps full side-curtain framing; mobile uses dedicated 4-corner botanical clusters
 * sized for narrow screens (320px–430px) so the title and portrait stay completely clear,
 * parting smoothly on scroll or touch tap.
 */
export function HeroCanopyCurtain({
  scrollYProgress,
  isParted = false,
}: HeroCanopyCurtainProps) {
  const leftX = useTransform(scrollYProgress, [0, 0.36], ['0%', '-82%']);
  const rightX = useTransform(scrollYProgress, [0, 0.36], ['0%', '82%']);
  const topY = useTransform(scrollYProgress, [0, 0.34], ['0%', '-58%']);
  const canopyScale = useTransform(scrollYProgress, [0, 0.38], [1, 1.24]);
  const canopyOpacity = useTransform(scrollYProgress, [0.08, 0.36], [1, 0]);

  const mobLeftX = useTransform(scrollYProgress, [0, 0.32], ['0%', '-65%']);
  const mobRightX = useTransform(scrollYProgress, [0, 0.32], ['0%', '65%']);
  const mobTopY = useTransform(scrollYProgress, [0, 0.32], ['0%', '-55%']);
  const mobBotY = useTransform(scrollYProgress, [0, 0.32], ['0%', '55%']);
  const mobOpacity = useTransform(scrollYProgress, [0.06, 0.32], [1, 0]);

  const tapSpring = { type: 'spring' as const, stiffness: 210, damping: 24 };

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-[25] pointer-events-none overflow-hidden select-none"
    >
      {/* ===================== MOBILE CANOPY (320px – 639px) ===================== */}
      <div className="sm:hidden absolute inset-0 overflow-hidden">
        {/* Top-Left Corner Branch */}
        <motion.div
          style={{ x: mobLeftX, y: mobTopY, opacity: mobOpacity }}
          className="absolute top-0 left-0 w-[48vw] max-w-[210px] aspect-square origin-top-left transform-gpu will-change-transform"
        >
          <motion.svg
            animate={
              isParted
                ? { x: '-55%', y: '-45%', rotate: -14, opacity: 0.15 }
                : { x: '0%', y: '0%', rotate: 0, opacity: 1 }
            }
            transition={tapSpring}
            viewBox="0 0 220 220"
            className="w-full h-full block"
            fill="none"
          >
            <defs>
              <path id="m-lf-sm" d="M0 0 C11 -6 26 -5 40 0 C26 5 11 6 0 0 Z" />
              <path id="m-lf-md" d="M0 0 C16 -9 38 -7 60 0 C38 7 16 9 0 0 Z" />
              <path id="m-lf-lg" d="M0 0 C22 -12 52 -10 82 0 C52 10 22 12 0 0 Z" />
            </defs>
            <g fill="#0A1A13" fillOpacity="0.92">
              <path d="M-10 18 Q78 36 168 96" stroke="#0A1A13" strokeWidth="4" strokeLinecap="round" />
              <use href="#m-lf-lg" transform="translate(24 24) rotate(-18)" />
              <use href="#m-lf-md" transform="translate(68 38) rotate(-6)" />
              <use href="#m-lf-md" transform="translate(110 58) rotate(8)" />
              <use href="#m-lf-sm" transform="translate(144 80) rotate(20)" />
              <use href="#m-lf-lg" transform="translate(36 32) rotate(32)" />
              <use href="#m-lf-md" transform="translate(82 48) rotate(44)" />
              <use href="#m-lf-sm" transform="translate(122 70) rotate(50)" />
            </g>
            <g fill="#040A07">
              <path d="M-8 -8 Q88 8 186 48" stroke="#040A07" strokeWidth="5.5" strokeLinecap="round" />
              <use href="#m-lf-lg" transform="translate(16 4) rotate(12)" />
              <use href="#m-lf-md" transform="translate(70 16) rotate(22)" />
              <use href="#m-lf-md" transform="translate(118 30) rotate(26)" />
              <use href="#m-lf-sm" transform="translate(158 42) rotate(22)" />
              <use href="#m-lf-lg" transform="translate(8 20) rotate(52)" />
              <use href="#m-lf-md" transform="translate(52 28) rotate(58)" />
              <path d="M-10 68 Q40 82 96 122" stroke="#040A07" strokeWidth="4" strokeLinecap="round" />
              <use href="#m-lf-md" transform="translate(14 74) rotate(-12)" />
              <use href="#m-lf-sm" transform="translate(56 92) rotate(6)" />
              <use href="#m-lf-md" transform="translate(26 84) rotate(42)" />
            </g>
          </motion.svg>
        </motion.div>

        {/* Top-Right Corner Branch */}
        <motion.div
          style={{ x: mobRightX, y: mobTopY, opacity: mobOpacity }}
          className="absolute top-0 right-0 w-[48vw] max-w-[210px] aspect-square origin-top-right transform-gpu will-change-transform"
        >
          <motion.svg
            animate={
              isParted
                ? { x: '55%', y: '-45%', rotate: 14, opacity: 0.15 }
                : { x: '0%', y: '0%', rotate: 0, opacity: 1 }
            }
            transition={tapSpring}
            viewBox="0 0 220 220"
            className="w-full h-full block -scale-x-100"
            fill="none"
          >
            <defs>
              <path id="m2-lf-sm" d="M0 0 C11 -6 26 -5 40 0 C26 5 11 6 0 0 Z" />
              <path id="m2-lf-md" d="M0 0 C16 -9 38 -7 60 0 C38 7 16 9 0 0 Z" />
              <path id="m2-lf-lg" d="M0 0 C22 -12 52 -10 82 0 C52 10 22 12 0 0 Z" />
            </defs>
            <g fill="#0A1A13" fillOpacity="0.92">
              <path d="M-10 24 Q76 42 162 102" stroke="#0A1A13" strokeWidth="4" strokeLinecap="round" />
              <use href="#m2-lf-lg" transform="translate(24 30) rotate(-18)" />
              <use href="#m2-lf-md" transform="translate(66 44) rotate(-6)" />
              <use href="#m2-lf-md" transform="translate(108 64) rotate(8)" />
              <use href="#m2-lf-sm" transform="translate(140 86) rotate(20)" />
              <use href="#m2-lf-lg" transform="translate(36 38) rotate(32)" />
              <use href="#m2-lf-md" transform="translate(80 54) rotate(44)" />
            </g>
            <g fill="#040A07">
              <path d="M-8 -4 Q86 12 182 54" stroke="#040A07" strokeWidth="5.5" strokeLinecap="round" />
              <use href="#m2-lf-lg" transform="translate(18 8) rotate(12)" />
              <use href="#m2-lf-md" transform="translate(72 20) rotate(22)" />
              <use href="#m2-lf-md" transform="translate(120 34) rotate(26)" />
              <use href="#m2-lf-sm" transform="translate(158 46) rotate(22)" />
              <use href="#m2-lf-lg" transform="translate(10 24) rotate(52)" />
              <use href="#m2-lf-md" transform="translate(54 32) rotate(58)" />
            </g>
          </motion.svg>
        </motion.div>

        {/* Bottom-Left Fern Cluster */}
        <motion.div
          style={{ x: mobLeftX, y: mobBotY, opacity: mobOpacity }}
          className="absolute bottom-0 left-0 w-[44vw] max-w-[195px] aspect-square origin-bottom-left transform-gpu will-change-transform"
        >
          <motion.svg
            animate={
              isParted
                ? { x: '-55%', y: '35%', rotate: 12, opacity: 0.15 }
                : { x: '0%', y: '0%', rotate: 0, opacity: 1 }
            }
            transition={tapSpring}
            viewBox="0 0 220 220"
            className="w-full h-full block"
            fill="none"
          >
            <defs>
              <path id="m3-lf-sm" d="M0 0 C11 -6 26 -5 40 0 C26 5 11 6 0 0 Z" />
              <path id="m3-lf-md" d="M0 0 C16 -9 38 -7 60 0 C38 7 16 9 0 0 Z" />
              <path id="m3-lf-lg" d="M0 0 C22 -12 52 -10 82 0 C52 10 22 12 0 0 Z" />
            </defs>
            <g fill="#0A1A13" fillOpacity="0.9">
              <path d="M-12 224 Q58 148 158 98" stroke="#0A1A13" strokeWidth="4.5" strokeLinecap="round" />
              <use href="#m3-lf-lg" transform="translate(18 190) rotate(-52)" />
              <use href="#m3-lf-md" transform="translate(54 158) rotate(-42)" />
              <use href="#m3-lf-md" transform="translate(92 132) rotate(-32)" />
              <use href="#m3-lf-sm" transform="translate(128 112) rotate(-22)" />
              <use href="#m3-lf-md" transform="translate(34 184) rotate(6)" />
              <use href="#m3-lf-md" transform="translate(74 154) rotate(14)" />
              <use href="#m3-lf-sm" transform="translate(112 130) rotate(18)" />
            </g>
            <g fill="#040A07">
              <path d="M-10 228 Q68 184 166 184" stroke="#040A07" strokeWidth="5" strokeLinecap="round" />
              <use href="#m3-lf-lg" transform="translate(26 202) rotate(-30)" />
              <use href="#m3-lf-md" transform="translate(76 190) rotate(-18)" />
              <use href="#m3-lf-sm" transform="translate(124 186) rotate(-8)" />
              <use href="#m3-lf-md" transform="translate(16 172) rotate(-62)" />
            </g>
          </motion.svg>
        </motion.div>

        {/* Bottom-Right Fern Cluster */}
        <motion.div
          style={{ x: mobRightX, y: mobBotY, opacity: mobOpacity }}
          className="absolute bottom-0 right-0 w-[44vw] max-w-[195px] aspect-square origin-bottom-right transform-gpu will-change-transform"
        >
          <motion.svg
            animate={
              isParted
                ? { x: '55%', y: '35%', rotate: -12, opacity: 0.15 }
                : { x: '0%', y: '0%', rotate: 0, opacity: 1 }
            }
            transition={tapSpring}
            viewBox="0 0 220 220"
            className="w-full h-full block -scale-x-100"
            fill="none"
          >
            <defs>
              <path id="m4-lf-sm" d="M0 0 C11 -6 26 -5 40 0 C26 5 11 6 0 0 Z" />
              <path id="m4-lf-md" d="M0 0 C16 -9 38 -7 60 0 C38 7 16 9 0 0 Z" />
              <path id="m4-lf-lg" d="M0 0 C22 -12 52 -10 82 0 C52 10 22 12 0 0 Z" />
            </defs>
            <g fill="#0A1A13" fillOpacity="0.9">
              <path d="M-12 224 Q58 148 158 98" stroke="#0A1A13" strokeWidth="4.5" strokeLinecap="round" />
              <use href="#m4-lf-lg" transform="translate(18 190) rotate(-52)" />
              <use href="#m4-lf-md" transform="translate(54 158) rotate(-42)" />
              <use href="#m4-lf-md" transform="translate(92 132) rotate(-32)" />
              <use href="#m4-lf-sm" transform="translate(128 112) rotate(-22)" />
              <use href="#m4-lf-md" transform="translate(34 184) rotate(6)" />
              <use href="#m4-lf-md" transform="translate(74 154) rotate(14)" />
              <use href="#m4-lf-sm" transform="translate(112 130) rotate(18)" />
            </g>
            <g fill="#040A07">
              <path d="M-10 228 Q68 184 166 184" stroke="#040A07" strokeWidth="5" strokeLinecap="round" />
              <use href="#m4-lf-lg" transform="translate(26 202) rotate(-30)" />
              <use href="#m4-lf-md" transform="translate(76 190) rotate(-18)" />
              <use href="#m4-lf-sm" transform="translate(124 186) rotate(-8)" />
              <use href="#m4-lf-md" transform="translate(16 172) rotate(-62)" />
            </g>
          </motion.svg>
        </motion.div>
      </div>

      {/* ===================== DESKTOP CANOPY (sm+) ===================== */}
      <div className="hidden sm:block absolute inset-0 overflow-hidden">
        {/* Left Lush Botanical Canopy Framing */}
        <motion.div
          style={{ x: leftX, y: topY, scale: canopyScale, opacity: canopyOpacity }}
          className="absolute left-0 top-0 bottom-0 w-[37vw] max-w-[600px] origin-left will-change-transform"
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

            {/* Back Depth Foliage Layer (#0A1A13) */}
            <g fill="#0A1A13" fillOpacity="0.95">
              <path
                d="M-20 34 Q185 80 390 190"
                stroke="#0A1A13"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <use href="#lb-lg" transform="translate(55 52) rotate(-26)" />
              <use href="#lb-lg" transform="translate(132 76) rotate(-14)" />
              <use href="#lb-md" transform="translate(210 106) rotate(-2)" />
              <use href="#lb-md" transform="translate(285 140) rotate(12)" />
              <use href="#lb-sm" transform="translate(348 172) rotate(22)" />
              <use href="#lb-lg" transform="translate(76 62) rotate(32)" />
              <use href="#lb-lg" transform="translate(158 92) rotate(44)" />
              <use href="#lb-md" transform="translate(238 128) rotate(52)" />
              <use href="#lb-md" transform="translate(310 162) rotate(48)" />

              <path
                d="M-20 315 Q150 326 320 402"
                stroke="#0A1A13"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <use href="#lb-lg" transform="translate(34 318) rotate(-32)" />
              <use href="#lb-lg" transform="translate(110 330) rotate(-18)" />
              <use href="#lb-md" transform="translate(186 352) rotate(-6)" />
              <use href="#lb-md" transform="translate(256 378) rotate(8)" />
              <use href="#lb-lg" transform="translate(64 328) rotate(26)" />
              <use href="#lb-md" transform="translate(148 346) rotate(36)" />
              <use href="#lb-md" transform="translate(222 372) rotate(30)" />

              <path
                d="M-20 828 Q154 686 384 592"
                stroke="#0A1A13"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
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

            {/* Foreground Crisp Deep Forest Silhouette (#040A07) */}
            <g fill="#040A07">
              <path d="M-25 -10 H102 C88 168 82 345 96 525 C106 665 122 790 154 910 H-25 Z" />

              <path
                d="M-15 -10 Q210 26 445 104"
                stroke="#040A07"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <use href="#lb-lg" transform="translate(54 8) rotate(-14)" />
              <use href="#lb-lg" transform="translate(154 26) rotate(-4)" />
              <use href="#lb-lg" transform="translate(248 50) rotate(8)" />
              <use href="#lb-md" transform="translate(340 76) rotate(16)" />
              <use href="#lb-lg" transform="translate(38 18) rotate(28)" />
              <use href="#lb-lg" transform="translate(132 36) rotate(40)" />
              <use href="#lb-lg" transform="translate(226 60) rotate(48)" />
              <use href="#lb-md" transform="translate(314 86) rotate(46)" />
              <use href="#lb-sm" transform="translate(392 104) rotate(32)" />

              <path
                d="M-10 490 Q125 496 268 548"
                stroke="#040A07"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <use href="#lb-lg" transform="translate(56 494) rotate(-24)" />
              <use href="#lb-md" transform="translate(142 508) rotate(-10)" />
              <use href="#lb-md" transform="translate(212 530) rotate(4)" />
              <use href="#lb-lg" transform="translate(76 504) rotate(28)" />
              <use href="#lb-md" transform="translate(162 522) rotate(34)" />

              <path
                d="M-20 905 Q128 768 336 692"
                stroke="#040A07"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <use href="#lb-lg" transform="translate(28 854) rotate(-56)" />
              <use href="#lb-lg" transform="translate(86 802) rotate(-46)" />
              <use href="#lb-lg" transform="translate(152 758) rotate(-36)" />
              <use href="#lb-md" transform="translate(220 726) rotate(-26)" />
              <use href="#lb-md" transform="translate(282 704) rotate(-18)" />
              <use href="#lb-lg" transform="translate(56 846) rotate(6)" />
              <use href="#lb-lg" transform="translate(124 794) rotate(14)" />
              <use href="#lb-md" transform="translate(194 752) rotate(20)" />
              <use href="#lb-md" transform="translate(260 722) rotate(20)" />

              <path
                d="M-15 908 Q165 848 398 856"
                stroke="#040A07"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <use href="#lb-lg" transform="translate(96 870) rotate(-24)" />
              <use href="#lb-md" transform="translate(198 856) rotate(-14)" />
              <use href="#lb-md" transform="translate(294 854) rotate(-6)" />
            </g>
          </svg>
        </motion.div>

        {/* Right Lush Botanical Canopy Framing (Asymmetric mirror) */}
        <motion.div
          style={{ x: rightX, y: topY, scale: canopyScale, opacity: canopyOpacity }}
          className="absolute right-0 top-0 bottom-0 w-[37vw] max-w-[600px] origin-right will-change-transform"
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
              <path
                d="M580 44 Q375 90 172 200"
                stroke="#0A1A13"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <use href="#rb-lg" transform="translate(505 62) rotate(26)" />
              <use href="#rb-lg" transform="translate(428 86) rotate(14)" />
              <use href="#rb-md" transform="translate(350 116) rotate(2)" />
              <use href="#rb-md" transform="translate(275 150) rotate(-12)" />
              <use href="#rb-sm" transform="translate(212 182) rotate(-22)" />
              <use href="#rb-lg" transform="translate(484 72) rotate(-32)" />
              <use href="#rb-lg" transform="translate(402 102) rotate(-44)" />
              <use href="#rb-md" transform="translate(322 138) rotate(-52)" />
              <use href="#rb-md" transform="translate(250 172) rotate(-48)" />

              <path
                d="M580 342 Q410 352 242 426"
                stroke="#0A1A13"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <use href="#rb-lg" transform="translate(526 346) rotate(32)" />
              <use href="#rb-lg" transform="translate(450 358) rotate(18)" />
              <use href="#rb-md" transform="translate(374 380) rotate(6)" />
              <use href="#rb-md" transform="translate(304 406) rotate(-8)" />
              <use href="#rb-lg" transform="translate(496 356) rotate(-26)" />
              <use href="#rb-md" transform="translate(412 374) rotate(-36)" />
              <use href="#rb-md" transform="translate(338 398) rotate(-30)" />

              <path
                d="M580 818 Q406 678 178 586"
                stroke="#0A1A13"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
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

              <path
                d="M575 -8 Q350 30 118 110"
                stroke="#040A07"
                strokeWidth="9"
                strokeLinecap="round"
              />
              <use href="#rb-lg" transform="translate(506 12) rotate(14)" />
              <use href="#rb-lg" transform="translate(406 30) rotate(4)" />
              <use href="#rb-lg" transform="translate(312 54) rotate(-8)" />
              <use href="#rb-md" transform="translate(220 80) rotate(-16)" />
              <use href="#rb-lg" transform="translate(522 22) rotate(-28)" />
              <use href="#rb-lg" transform="translate(428 40) rotate(-40)" />
              <use href="#rb-lg" transform="translate(334 64) rotate(-48)" />
              <use href="#rb-md" transform="translate(246 90) rotate(-46)" />
              <use href="#rb-sm" transform="translate(168 108) rotate(-32)" />

              <path
                d="M570 505 Q435 512 292 564"
                stroke="#040A07"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
              <use href="#rb-lg" transform="translate(504 510) rotate(24)" />
              <use href="#rb-md" transform="translate(418 524) rotate(10)" />
              <use href="#rb-md" transform="translate(348 546) rotate(-4)" />
              <use href="#rb-lg" transform="translate(484 520) rotate(-28)" />
              <use href="#rb-md" transform="translate(398 538) rotate(-34)" />

              <path
                d="M580 902 Q432 764 224 688"
                stroke="#040A07"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <use href="#rb-lg" transform="translate(532 850) rotate(56)" />
              <use href="#rb-lg" transform="translate(474 798) rotate(46)" />
              <use href="#rb-lg" transform="translate(408 754) rotate(36)" />
              <use href="#rb-md" transform="translate(340 722) rotate(26)" />
              <use href="#rb-md" transform="translate(278 700) rotate(18)" />
              <use href="#rb-lg" transform="translate(504 842) rotate(-6)" />
              <use href="#rb-lg" transform="translate(436 790) rotate(-14)" />
              <use href="#rb-md" transform="translate(366 748) rotate(-20)" />
              <use href="#rb-md" transform="translate(300 718) rotate(-20)" />

              <path
                d="M575 908 Q395 848 162 856"
                stroke="#040A07"
                strokeWidth="6.5"
                strokeLinecap="round"
              />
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
