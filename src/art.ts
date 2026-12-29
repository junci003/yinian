import type { VenueId } from './types';

/**
 * 所有场景、香炉、窗与山水均为手写 SVG 与 CSS 动效，不依赖外部图片素材。
 * 场景中的宗教意象保持克制、概括，不代表任何宗教团体或官方仪轨。
 */

const VENUE_LABEL: Record<VenueId, string> = {
  temple: '暮色古寺与香炉',
  tao: '月下道观山门与香炉',
  church: '暮光礼拜堂彩窗与祭台',
  quiet: '远山静水与一叶小舟',
};

/* ------------------------------------------------------------------ */
/*  Home hero                                                          */
/* ------------------------------------------------------------------ */

export function heroArt(): string {
  return `
  <div class="hero-art" aria-hidden="true">
    <div class="hero-orbit hero-orbit--one"></div>
    <div class="hero-orbit hero-orbit--two"></div>
    <div class="moon-window">
      <svg viewBox="0 0 800 800" role="presentation" focusable="false">
        <defs>
          <clipPath id="hero-clip"><circle cx="400" cy="400" r="390"/></clipPath>
          <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#0d2521"/>
            <stop offset=".36" stop-color="#21423a"/>
            <stop offset=".6" stop-color="#637666"/>
            <stop offset=".8" stop-color="#c49762"/>
            <stop offset="1" stop-color="#e6bc84"/>
          </linearGradient>
          <radialGradient id="hero-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stop-color="#fbe4b5" stop-opacity=".85"/>
            <stop offset=".45" stop-color="#ecb979" stop-opacity=".3"/>
            <stop offset="1" stop-color="#ecb979" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="hero-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="#587065"/>
            <stop offset=".35" stop-color="#284840"/>
            <stop offset="1" stop-color="#0b211d"/>
          </linearGradient>
          <linearGradient id="hero-mist" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stop-color="#f1ddba" stop-opacity="0"/>
            <stop offset=".5" stop-color="#f1ddba" stop-opacity=".38"/>
            <stop offset="1" stop-color="#f1ddba" stop-opacity="0"/>
          </linearGradient>
          <filter id="hero-blur-lg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="16"/></filter>
          <filter id="hero-blur-sm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
        </defs>
        <g clip-path="url(#hero-clip)">
          <rect width="800" height="800" fill="url(#hero-sky)"/>
          <g fill="#f4e7c9" opacity=".55">
            <circle cx="118" cy="102" r="1.5"/><circle cx="222" cy="64" r="1"/><circle cx="352" cy="122" r="1.2"/>
            <circle cx="670" cy="78" r="1.3"/><circle cx="720" cy="154" r="1"/><circle cx="82" cy="190" r="1"/>
          </g>
          <circle cx="528" cy="240" r="220" fill="url(#hero-glow)"/>
          <circle cx="528" cy="240" r="76" fill="#f4d9a5"/>
          <circle cx="528" cy="240" r="102" fill="none" stroke="#f5dfb7" stroke-opacity=".2"/>
          <circle cx="528" cy="240" r="136" fill="none" stroke="#f5dfb7" stroke-opacity=".1"/>

          <g class="hero-cloud hero-cloud--a" filter="url(#hero-blur-sm)" fill="#d9b88b" opacity=".22">
            <ellipse cx="250" cy="210" rx="190" ry="10"/>
            <ellipse cx="130" cy="246" rx="140" ry="8"/>
          </g>
          <g class="hero-cloud hero-cloud--b" filter="url(#hero-blur-sm)" fill="#e8c792" opacity=".2">
            <ellipse cx="610" cy="322" rx="180" ry="9"/>
            <ellipse cx="530" cy="348" rx="120" ry="6"/>
          </g>

          <g fill="none" stroke="#162d26" stroke-width="2.4" stroke-linecap="round" opacity=".8">
            <path d="M592 300q9-8 18 0q9-8 18 0"/>
            <path d="M638 275q7-6 14 0q7-6 14 0"/>
            <path d="M470 318q6-5 12 0q6-5 12 0"/>
          </g>

          <path d="M0 448 C72 418 132 382 204 394 C260 404 296 438 354 418 C424 394 470 344 548 370 C618 394 654 430 716 412 C752 402 782 380 800 368 L800 800 L0 800 Z" fill="#33584d" opacity=".78"/>
          <path d="M0 516 C96 470 176 474 244 504 C332 462 412 482 486 510 C564 474 646 456 724 494 C756 510 782 512 800 520 L800 800 L0 800 Z" fill="#1a3a33"/>
          <path d="M0 604 C100 566 206 564 314 592 C432 544 542 574 644 592 C712 574 766 564 800 574 L800 800 L0 800 Z" fill="#0f2621"/>

          <g filter="url(#hero-blur-lg)" class="hero-mist hero-mist--a">
            <rect x="-140" y="474" width="1080" height="56" fill="url(#hero-mist)"/>
          </g>
          <g filter="url(#hero-blur-sm)" class="hero-mist hero-mist--b">
            <rect x="-120" y="544" width="1060" height="44" fill="url(#hero-mist)" opacity=".58"/>
          </g>

          <path d="M0 606 C120 596 260 596 400 606 C540 616 690 624 800 620 L800 800 L0 800 Z" fill="url(#hero-water)" opacity=".9"/>
          <g fill="#f5d9a6" opacity=".28" filter="url(#hero-blur-sm)">
            <ellipse cx="528" cy="660" rx="64" ry="7"/>
            <ellipse cx="528" cy="686" rx="44" ry="4"/>
          </g>
          <g stroke="#f4ddb5" stroke-linecap="round" opacity=".34">
            <path d="M486 650h84" stroke-width="2"/>
            <path d="M505 670h46" stroke-width="1.4"/>
            <path d="M498 702h60" stroke-width="1.2"/>
            <path d="M516 728h26" stroke-width="1"/>
          </g>

          <g class="hero-temple">
            <path d="M86 662 C160 594 236 566 330 554 C416 544 492 580 544 634 L544 690 L70 690 Z" fill="#0b1f1b"/>
            <path d="M140 592 C220 592 284 580 328 548 C382 576 452 590 520 592 L512 610 C438 610 372 602 318 580 C270 602 208 612 128 610 Z" fill="#0a1c18"/>
            <rect x="206" y="508" width="194" height="66" fill="#102a24"/>
            <g fill="#e9b56c" opacity=".9">
              <rect x="238" y="530" width="18" height="28"/>
              <rect x="294" y="530" width="24" height="28"/>
              <rect x="354" y="530" width="18" height="28"/>
            </g>
            <path d="M174 512 C212 508 246 498 276 472 L290 460 L306 472 C336 496 366 506 410 510 C380 528 342 534 302 528 L276 522 L250 528 C222 532 196 526 174 512Z" fill="#081814"/>
            <path d="M250 472 Q274 462 298 438 L302 438 Q326 462 352 472 L338 482 L266 482Z" fill="#0c201b"/>
            <path d="M276 440 Q298 432 318 414 L330 426 Q340 438 364 444 L346 452 L288 452Z" fill="#0b1c18"/>
            <path d="M318 414 V402" stroke="#caa064" stroke-width="2.2"/>
            <path d="M228 574 H378 L392 600 H214 Z" fill="#0c211c"/>
            <g stroke="#d7ae71" stroke-opacity=".34" stroke-width="1">
              <path d="M254 574 L244 600"/><path d="M282 574 L276 600"/><path d="M310 574 L310 600"/><path d="M338 574 L346 600"/><path d="M364 574 L378 600"/>
            </g>
            <rect x="302" y="600" width="18" height="46" fill="#081713"/>
          </g>

          <g class="hero-pines">
            <path d="M406 690 C392 618 396 558 380 508 C368 470 346 442 336 416 L348 410 C362 438 384 464 398 500 C414 540 416 594 424 646 L446 690Z" fill="#071713"/>
            <g fill="#0a1e19">
              <ellipse cx="322" cy="418" rx="58" ry="22"/>
              <ellipse cx="378" cy="388" rx="54" ry="20"/>
              <ellipse cx="292" cy="456" rx="58" ry="20"/>
              <ellipse cx="350" cy="446" rx="62" ry="22"/>
              <ellipse cx="424" cy="468" rx="46" ry="18"/>
            </g>
            <g fill="#285044" opacity=".45">
              <path d="M292 404 Q322 390 356 400 Q322 398 292 404Z"/>
              <path d="M346 376 Q380 364 414 376 Q380 370 346 376Z"/>
              <path d="M264 442 Q300 430 332 440 Q300 434 264 442Z"/>
            </g>
          </g>

          <path d="M602 800 C618 724 662 668 710 632 C734 614 758 596 782 566 L800 550 L800 800Z" fill="#071814"/>
          <path d="M664 790 C684 716 716 676 762 642 C778 630 790 618 800 600 L800 790Z" fill="#0a1f1a"/>

          <g class="hero-sitter">
            <circle cx="694" cy="562" r="10" fill="#061310"/>
            <path d="M684 574 Q700 566 712 576 L716 612 L680 612Z" fill="#061310"/>
            <path d="M674 616 Q700 604 726 616 Q738 624 726 630 L674 630 Q662 624 674 616Z" fill="#061310"/>
            <path d="M714 588 Q730 600 734 616" fill="none" stroke="#061310" stroke-width="5" stroke-linecap="round"/>
            <circle cx="738" cy="626" r="18" fill="url(#hero-glow)" opacity=".7"/>
            <circle cx="738" cy="624" r="3.6" fill="#f8d591"/>
          </g>

          <g class="hero-lanterns">
            <g class="hero-lantern hero-lantern--one">
              <circle cx="362" cy="676" r="20" fill="url(#hero-glow)" opacity=".55"/>
              <path d="M354 672 Q362 662 370 672 Q370 684 362 688 Q354 684 354 672Z" fill="#f2c77d"/>
            </g>
            <g class="hero-lantern hero-lantern--two">
              <circle cx="450" cy="706" r="15" fill="url(#hero-glow)" opacity=".45"/>
              <path d="M444 703 Q450 696 456 703 Q456 712 450 715 Q444 712 444 703Z" fill="#eec078"/>
            </g>
            <g class="hero-lantern hero-lantern--three">
              <circle cx="606" cy="724" r="18" fill="url(#hero-glow)" opacity=".6"/>
              <path d="M599 721 Q606 713 613 721 Q613 731 606 735 Q599 731 599 721Z" fill="#f1c378"/>
            </g>
          </g>

          <g fill="none" stroke="#0b201b" stroke-width="3" stroke-linecap="round" opacity=".85">
            <path d="M74 800 C92 754 108 720 126 690 M112 800 C120 754 138 722 160 700 M40 800 C46 760 60 730 74 710"/>
            <path d="M128 742 C150 718 166 700 190 686 M154 784 C176 754 200 732 226 720"/>
          </g>

          <g class="hero-motes" fill="#f7dfac">
            <circle class="mote m1" cx="214" cy="310" r="2"/>
            <circle class="mote m2" cx="336" cy="262" r="1.5"/>
            <circle class="mote m3" cx="612" cy="418" r="1.8"/>
            <circle class="mote m4" cx="460" cy="334" r="1.2"/>
            <circle class="mote m5" cx="750" cy="356" r="1.6"/>
            <circle class="mote m6" cx="260" cy="520" r="1.3"/>
          </g>
        </g>
        <circle cx="400" cy="400" r="394" fill="none" stroke="#c8a76d" stroke-opacity=".45" stroke-width="1.5"/>
      </svg>
    </div>
    <div class="hero-seal" aria-hidden="true">静</div>
    <div class="hero-verse" aria-hidden="true">
      <span>一窗山色</span><i></i><span>半日清闲</span>
    </div>
    <span class="hero-petal hero-petal--one" aria-hidden="true"></span>
    <span class="hero-petal hero-petal--two" aria-hidden="true"></span>
    <span class="hero-petal hero-petal--three" aria-hidden="true"></span>
  </div>`;
}

export function heroHills(): string {
  return `
  <svg class="hero-hills" viewBox="0 0 1440 210" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M0 150 C170 150 250 80 420 106 C560 128 640 150 800 112 C960 74 1090 120 1220 140 C1330 156 1390 130 1440 116 L1440 210 L0 210Z" fill="#1e342d" opacity=".09"/>
    <path d="M0 184 C180 150 330 174 480 170 C680 164 800 118 980 152 C1140 182 1280 158 1440 170 L1440 210 L0 210Z" fill="#1e342d" opacity=".12"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Scene shell                                                        */
/* ------------------------------------------------------------------ */

export function sceneArt(venueId: VenueId): string {
  const svg = {
    temple: templeScene(),
    tao: taoScene(),
    church: churchScene(),
    quiet: quietScene(),
  }[venueId];
  return `<div class="scene scene--${venueId}" data-scene="${venueId}" role="img" aria-label="${VENUE_LABEL[venueId]}">${svg}</div>`;
}

/* ------------------------------------------------------------------ */
/*  Temple                                                             */
/* ------------------------------------------------------------------ */

function templeScene(): string {
  return `
  <svg class="scene-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="temple-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0d0b08"/>
        <stop offset=".28" stop-color="#34251a"/>
        <stop offset=".56" stop-color="#80532f"/>
        <stop offset=".75" stop-color="#d09a58"/>
        <stop offset="1" stop-color="#e0b476"/>
      </linearGradient>
      <radialGradient id="temple-sun-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe4ae" stop-opacity=".85"/>
        <stop offset=".35" stop-color="#efba6e" stop-opacity=".36"/>
        <stop offset="1" stop-color="#efba6e" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="temple-hall-glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffd68c"/>
        <stop offset=".55" stop-color="#f1ae55"/>
        <stop offset="1" stop-color="#9a5525"/>
      </linearGradient>
      <linearGradient id="temple-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#2c1d13"/>
        <stop offset=".45" stop-color="#18100b"/>
        <stop offset="1" stop-color="#090806"/>
      </linearGradient>
      <linearGradient id="temple-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#6c4e33"/>
        <stop offset=".4" stop-color="#2c1e14"/>
        <stop offset="1" stop-color="#0e0c09"/>
      </linearGradient>
      <linearGradient id="temple-bronze" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#8b622f"/>
        <stop offset=".4" stop-color="#3f2a14"/>
        <stop offset="1" stop-color="#120d08"/>
      </linearGradient>
      <linearGradient id="temple-mist" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#f3d8ac" stop-opacity="0"/>
        <stop offset=".5" stop-color="#f3d8ac" stop-opacity=".28"/>
        <stop offset="1" stop-color="#f3d8ac" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="temple-ember-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe7b0" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#ff9c42" stop-opacity=".6"/>
        <stop offset="1" stop-color="#ff7a2a" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="temple-lamp-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe6ac" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#ffb35e" stop-opacity=".55"/>
        <stop offset="1" stop-color="#ff9a3d" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="temple-vignette" cx=".42" cy=".48" r=".72">
        <stop offset=".45" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#050403" stop-opacity=".62"/>
      </radialGradient>
      <filter id="temple-blur-lg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="temple-blur-md" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="temple-blur-sm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#temple-sky)"/>
    <circle cx="795" cy="300" r="330" fill="url(#temple-sun-glow)"/>
    <circle cx="795" cy="300" r="138" fill="#f7d79c"/>
    <circle cx="795" cy="300" r="168" fill="none" stroke="#f4d6a0" stroke-opacity=".18"/>
    <circle cx="795" cy="300" r="210" fill="none" stroke="#f4d6a0" stroke-opacity=".09"/>
    <g fill="#f6e3c3" opacity=".45">
      <circle cx="150" cy="108" r="1.6"/><circle cx="310" cy="70" r="1.1"/><circle cx="486" cy="142" r="1.3"/>
      <circle cx="1192" cy="88" r="1.3"/><circle cx="1360" cy="166" r="1.1"/><circle cx="1450" cy="74" r="1.5"/>
    </g>

    <g class="art-cloud art-cloud--slow" filter="url(#temple-blur-md)" opacity=".34" fill="#e8bd86">
      <ellipse cx="300" cy="190" rx="210" ry="18"/>
      <ellipse cx="520" cy="212" rx="150" ry="12"/>
    </g>
    <g class="art-cloud art-cloud--slower" filter="url(#temple-blur-md)" opacity=".24" fill="#aa8258">
      <ellipse cx="1210" cy="160" rx="250" ry="22"/>
      <ellipse cx="1330" cy="198" rx="150" ry="12"/>
    </g>

    <g fill="none" stroke="#2c1d13" stroke-width="2.4" stroke-linecap="round" opacity=".72">
      <path d="M1070 260q12-10 24 0q12-10 24 0"/>
      <path d="M1128 224q9-7 18 0q9-7 18 0"/>
      <path d="M456 230q8-6 16 0q8-6 16 0"/>
    </g>

    <path d="M0 610 C130 560 230 480 350 505 C460 530 520 460 630 480 C710 495 760 530 840 520 C940 505 1010 450 1110 480 C1230 515 1320 600 1420 585 C1490 575 1550 540 1600 520 L1600 1000 L0 1000Z" fill="#7a5838" opacity=".5"/>
    <path d="M0 650 C160 590 290 570 420 600 C560 630 640 555 760 590 C880 625 980 570 1100 600 C1230 635 1350 620 1600 560 L1600 1000 L0 1000Z" fill="#3f2c1e"/>
    <path d="M0 710 C200 670 330 660 500 690 C640 715 730 675 860 700 C1000 730 1150 690 1300 680 C1430 672 1530 700 1600 670 L1600 1000 L0 1000Z" fill="#21160f"/>

    <g class="art-mist art-mist--a" filter="url(#temple-blur-md)">
      <rect x="-160" y="600" width="1920" height="64" fill="url(#temple-mist)"/>
    </g>
    <g class="art-mist art-mist--b" filter="url(#temple-blur-sm)" opacity=".7">
      <rect x="-100" y="662" width="1820" height="36" fill="url(#temple-mist)"/>
    </g>

    <!-- 庭院与水池 -->
    <rect x="0" y="786" width="1600" height="214" fill="url(#temple-ground)"/>
    <g opacity=".28" stroke="#c08c4f" stroke-width="1.2" fill="none">
      <path d="M0 862 H1600M0 910 H1600M0 962 H1600"/>
      <path d="M560 800 L260 1000M640 800 L470 1000M720 800 L670 1000M880 800 L930 1000M960 800 L1130 1000M1040 800 L1340 1000"/>
    </g>
    <ellipse cx="140" cy="902" rx="320" ry="82" fill="url(#temple-water)" opacity=".92"/>
    <g fill="#0e110c" opacity=".8">
      <ellipse cx="102" cy="886" rx="48" ry="10"/>
      <ellipse cx="218" cy="912" rx="60" ry="12"/>
      <ellipse cx="314" cy="882" rx="34" ry="8"/>
    </g>
    <g fill="#e4b66f" opacity=".55">
      <ellipse cx="140" cy="882" rx="7" ry="3"/>
      <ellipse cx="252" cy="900" rx="6" ry="2.6"/>
    </g>

    <!-- 两侧松影 -->
    <g class="art-pine-left">
      <path d="M194 824 C214 726 204 630 230 540 C242 498 258 462 262 420 L278 422 C274 470 260 510 252 552 C234 640 248 730 238 824 Z" fill="#0f150f"/>
      <g fill="#0e1a13">
        <ellipse cx="204" cy="388" rx="104" ry="38"/>
        <ellipse cx="298" cy="360" rx="90" ry="34"/>
        <ellipse cx="334" cy="424" rx="86" ry="34"/>
        <ellipse cx="152" cy="454" rx="84" ry="30"/>
        <ellipse cx="254" cy="470" rx="94" ry="32"/>
        <ellipse cx="364" cy="488" rx="64" ry="24"/>
        <ellipse cx="126" cy="514" rx="58" ry="22"/>
      </g>
      <g fill="#2d4832" opacity=".42">
        <path d="M152 374 Q210 352 270 372 Q210 366 152 374Z"/>
        <path d="M270 348 Q318 332 360 350 Q318 342 270 348Z"/>
        <path d="M118 440 Q162 424 204 440 Q162 434 118 440Z"/>
        <path d="M212 458 Q262 442 308 458 Q262 450 212 458Z"/>
      </g>
    </g>
    <g class="art-branch-right" fill="#0b0c08">
      <path d="M1600 108 C1482 124 1372 120 1276 168 C1314 178 1352 170 1400 154 C1450 170 1528 162 1600 150Z"/>
      <ellipse cx="1312" cy="150" rx="100" ry="28"/>
      <ellipse cx="1392" cy="118" rx="86" ry="26"/>
      <ellipse cx="1242" cy="198" rx="74" ry="22"/>
      <ellipse cx="1510" cy="84" rx="124" ry="32"/>
    </g>

    <!-- 殿宇 -->
    <g class="art-temple-hall">
      <rect x="470" y="652" width="660" height="24" fill="#1d130d"/>
      <rect x="500" y="676" width="600" height="16" fill="#150e0a"/>
      <path d="M670 692 H930 L962 792 H638 Z" fill="#23170f"/>
      <g stroke="#c08c4f" stroke-opacity=".28" stroke-width="2">
        <path d="M670 716 H930M660 742 H940M650 768 H950"/>
      </g>
      <rect x="572" y="492" width="456" height="164" fill="#2e1c11"/>
      <rect x="590" y="508" width="420" height="6" fill="#180f0a" opacity=".6"/>
      <!-- 侧窗 -->
      <g fill="#e6a557" opacity=".72">
        <rect x="612" y="548" width="58" height="72" rx="2"/>
        <rect x="930" y="548" width="58" height="72" rx="2"/>
      </g>
      <g stroke="#2a1a10" stroke-width="5" opacity=".85">
        <path d="M641 548 V620M612 572 H670M612 598 H670M959 548 V620M930 572 H988M930 598 H988"/>
      </g>
      <!-- 中门 -->
      <rect x="722" y="526" width="156" height="130" fill="url(#temple-hall-glow)"/>
      <g stroke="#2b1a10" stroke-width="5" opacity=".9">
        <path d="M748 526 V656M774 526 V656M800 526 V656M826 526 V656M852 526 V656"/>
        <path d="M722 562 H878M722 600 H878M722 638 H878"/>
      </g>
      <rect x="720" y="524" width="160" height="134" fill="none" stroke="#170e09" stroke-width="10"/>
      <rect x="558" y="498" width="24" height="158" fill="#1a110b"/>
      <rect x="1018" y="498" width="24" height="158" fill="#1a110b"/>
      <rect x="690" y="510" width="12" height="144" fill="#1d120c" opacity=".6"/>
      <rect x="898" y="510" width="12" height="144" fill="#1d120c" opacity=".6"/>

      <!-- 下层屋檐 -->
      <path d="M406 500 C500 494 592 488 656 464 C696 448 720 420 748 408 L852 408 C880 420 904 448 944 464 C1008 488 1100 494 1194 500 C1136 526 1058 534 980 530 L620 530 C542 534 464 526 406 500Z" fill="#120c09"/>
      <path d="M406 500 C384 491 370 480 360 464 C380 476 398 486 416 489Z" fill="#120c09"/>
      <path d="M1194 500 C1216 491 1230 480 1240 464 C1220 476 1202 486 1184 489Z" fill="#120c09"/>
      <path d="M748 408 H852" stroke="#d29b54" stroke-opacity=".65" stroke-width="4"/>
      <path d="M406 500 C500 494 592 488 656 464 C696 448 720 420 748 408" fill="none" stroke="#c99555" stroke-opacity=".25" stroke-width="2"/>
      <path d="M1194 500 C1100 494 1008 488 944 464 C904 448 880 420 852 408" fill="none" stroke="#c99555" stroke-opacity=".25" stroke-width="2"/>

      <!-- 上层楼阁与屋顶 -->
      <rect x="694" y="388" width="212" height="62" fill="#2b1a10"/>
      <g fill="#e8a958" opacity=".7">
        <rect x="716" y="404" width="38" height="34"/>
        <rect x="781" y="404" width="38" height="34"/>
        <rect x="846" y="404" width="38" height="34"/>
      </g>
      <g stroke="#1a100b" stroke-width="4" opacity=".8">
        <path d="M735 404 V438M800 404 V438M865 404 V438"/>
      </g>
      <path d="M592 398 C664 392 712 378 742 348 C762 328 782 310 800 288 C818 310 838 328 858 348 C888 378 936 392 1008 398 C952 416 888 422 842 418 L758 418 C712 422 648 416 592 398Z" fill="#150e0a"/>
      <path d="M586 392 C574 386 566 378 560 368 C574 376 588 384 602 390Z" fill="#150e0a"/>
      <path d="M1014 392 C1026 386 1034 378 1040 368 C1026 376 1012 384 998 390Z" fill="#150e0a"/>
      <path d="M800 288 V262" stroke="#c79554" stroke-width="4" stroke-linecap="round"/>
      <circle cx="800" cy="258" r="8" fill="#c79554" opacity=".8"/>
      <path d="M592 398 C664 392 712 378 742 348 C762 328 782 310 800 288 C818 310 838 328 858 348 C888 378 936 392 1008 398" fill="none" stroke="#d2a05e" stroke-opacity=".28" stroke-width="2"/>

      <!-- 檐下小灯 -->
      <g class="art-hanging-lanterns">
        <path d="M610 520 V540M990 520 V540" stroke="#2a180e" stroke-width="2"/>
        <circle cx="610" cy="552" r="26" fill="url(#temple-lamp-glow)" opacity=".55"/>
        <ellipse cx="610" cy="552" rx="11" ry="15" fill="#e39a4c"/>
        <circle cx="990" cy="552" r="26" fill="url(#temple-lamp-glow)" opacity=".55"/>
        <ellipse cx="990" cy="552" rx="11" ry="15" fill="#e39a4c"/>
      </g>
    </g>

    <!-- 香炉 -->
    <g class="art-censer">
      <ellipse cx="800" cy="916" rx="152" ry="26" fill="#050504" opacity=".65"/>
      <path d="M726 906 C714 886 704 860 700 832 L900 832 C896 860 886 886 874 906 Z" fill="#1b120b"/>
      <path d="M686 806 C672 790 674 774 688 766 C680 780 684 792 698 798Z" fill="#382512"/>
      <path d="M914 806 C928 790 926 774 912 766 C920 780 916 792 902 798Z" fill="#382512"/>
      <ellipse cx="800" cy="806" rx="118" ry="24" fill="#3b2815"/>
      <path d="M696 822 C708 864 736 896 800 900 C864 896 892 864 904 822 Z" fill="url(#temple-bronze)"/>
      <ellipse cx="800" cy="806" rx="118" ry="24" fill="none" stroke="#9a6d36" stroke-width="2" opacity=".85"/>
      <path d="M708 840 Q800 872 892 840" fill="none" stroke="#d09c55" stroke-opacity=".38" stroke-width="2.4"/>
      <path d="M712 852 C724 878 752 891 800 894 C848 891 876 878 888 852" fill="none" stroke="#d09c55" stroke-opacity=".16" stroke-width="2"/>
      <ellipse cx="800" cy="806" rx="94" ry="15" fill="#5b4630"/>
      <ellipse cx="770" cy="802" rx="12" ry="3.4" fill="#8b714f" opacity=".7"/>
      <ellipse cx="832" cy="809" rx="14" ry="3.8" fill="#8b714f" opacity=".55"/>
      <rect x="744" y="900" width="20" height="26" rx="5" fill="#22150c"/>
      <rect x="836" y="900" width="20" height="26" rx="5" fill="#22150c"/>
      <text x="800" y="864" text-anchor="middle" font-size="24" fill="#e0b16d" opacity=".38" font-family="serif">香</text>
    </g>

    <!-- 免费清香 -->
    <g class="scene-prop prop-free-incense">
      <g class="incense-smoke" filter="url(#temple-blur-sm)" fill="none" stroke="#f5e8d0" stroke-linecap="round">
        <path class="smoke s1" d="M783 696 C758 640 804 598 778 540 C758 494 790 446 774 404" stroke-width="7" stroke-opacity=".3"/>
        <path class="smoke s2" d="M800 690 C824 628 784 584 812 528 C832 490 804 448 820 410" stroke-width="8" stroke-opacity=".24"/>
        <path class="smoke s3" d="M817 696 C842 640 798 602 824 546 C848 500 814 458 834 420" stroke-width="6" stroke-opacity=".25"/>
      </g>
      <circle cx="800" cy="698" r="30" fill="url(#temple-ember-glow)" opacity=".55"/>
      <path d="M786 803 L783 706M800 802 V694M814 803 L817 706" stroke="#75502e" stroke-width="4" stroke-linecap="round"/>
      <g fill="#ffb35c">
        <circle cx="783" cy="705" r="4.2"/><circle cx="800" cy="692" r="4.2"/><circle cx="817" cy="705" r="4.2"/>
      </g>
    </g>

    <!-- 付费沉香 -->
    <g class="scene-prop prop-premium-incense">
      <g class="incense-smoke" filter="url(#temple-blur-sm)" fill="none" stroke="#ffedd0" stroke-linecap="round">
        <path class="smoke s1" d="M782 646 C752 570 806 518 776 442 C754 390 790 330 770 280" stroke-width="10" stroke-opacity=".34"/>
        <path class="smoke s2" d="M800 638 C834 556 786 490 820 424 C842 376 812 322 832 268" stroke-width="11" stroke-opacity=".27"/>
        <path class="smoke s3" d="M818 646 C850 576 802 520 836 452 C862 398 828 342 848 296" stroke-width="8" stroke-opacity=".28"/>
      </g>
      <circle cx="800" cy="640" r="46" fill="url(#temple-ember-glow)" opacity=".65"/>
      <path d="M782 803 L778 640M800 802 V626M818 803 L822 640" stroke="#b1844e" stroke-width="5" stroke-linecap="round"/>
      <g fill="#ffd27c">
        <circle cx="778" cy="638" r="5.5"/><circle cx="800" cy="624" r="5.5"/><circle cx="822" cy="638" r="5.5"/>
      </g>
      <g fill="#ff9f46" opacity=".7">
        <circle cx="792" cy="568" r="2"/><circle cx="812" cy="520" r="1.4"/><circle cx="786" cy="476" r="1.2"/>
      </g>
    </g>

    <!-- 莲花灯（最多同时显示三盏） -->
    <g class="art-lamp-ledge">
      <path d="M512 866 C546 850 716 850 750 866 L756 890 C702 902 558 902 506 890 Z" fill="#1a120c"/>
      <path d="M526 872 C572 860 678 860 730 872" fill="none" stroke="#c18f52" stroke-opacity=".25" stroke-width="2"/>
    </g>
    <g class="art-lamps">
      <g class="lamp-piece l1">
        <circle cx="566" cy="822" r="62" fill="url(#temple-lamp-glow)" opacity=".55"/>
        <path d="M532 852 C540 834 554 824 566 814 C578 824 592 834 600 852 C586 862 546 862 532 852Z" fill="#e9a24a"/>
        <path d="M540 848 C548 834 558 826 566 820M592 848 C584 834 574 826 566 820" fill="none" stroke="#ffe0a3" stroke-opacity=".55" stroke-width="2"/>
        <path d="M558 823 C558 810 566 802 566 790 C572 802 574 813 572 823Z" fill="#ffe3a0"/>
        <ellipse cx="566" cy="862" rx="38" ry="7" fill="#6a431e" opacity=".65"/>
      </g>
      <g class="lamp-piece l2">
        <circle cx="632" cy="814" r="62" fill="url(#temple-lamp-glow)" opacity=".55"/>
        <path d="M598 844 C606 826 620 816 632 806 C644 816 658 826 666 844 C652 854 612 854 598 844Z" fill="#e9a24a"/>
        <path d="M606 840 C614 826 624 818 632 812M658 840 C650 826 640 818 632 812" fill="none" stroke="#ffe0a3" stroke-opacity=".55" stroke-width="2"/>
        <path d="M624 815 C624 802 632 794 632 782 C638 794 640 805 638 815Z" fill="#ffe3a0"/>
        <ellipse cx="632" cy="854" rx="38" ry="7" fill="#6a431e" opacity=".65"/>
      </g>
      <g class="lamp-piece l3">
        <circle cx="698" cy="828" r="62" fill="url(#temple-lamp-glow)" opacity=".55"/>
        <path d="M664 858 C672 840 686 830 698 820 C710 830 724 840 732 858 C718 868 678 868 664 858Z" fill="#e9a24a"/>
        <path d="M672 854 C680 840 690 832 698 826M724 854 C716 840 706 832 698 826" fill="none" stroke="#ffe0a3" stroke-opacity=".55" stroke-width="2"/>
        <path d="M690 829 C690 816 698 808 698 796 C704 808 706 819 704 829Z" fill="#ffe3a0"/>
        <ellipse cx="698" cy="868" rx="38" ry="7" fill="#6a431e" opacity=".65"/>
      </g>
    </g>

    <g class="art-motes" fill="#ffd99b">
      <circle class="art-mote" cx="514" cy="420" r="2"/>
      <circle class="art-mote" cx="604" cy="636" r="1.4"/>
      <circle class="art-mote" cx="960" cy="456" r="1.6"/>
      <circle class="art-mote" cx="1094" cy="686" r="1.8"/>
      <circle class="art-mote" cx="420" cy="700" r="1.3"/>
      <circle class="art-mote" cx="1048" cy="388" r="1.2"/>
    </g>
    <rect width="1600" height="1000" fill="url(#temple-vignette)" pointer-events="none"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Tao                                                                */
/* ------------------------------------------------------------------ */

function taoScene(): string {
  return `
  <svg class="scene-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="tao-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#061516"/>
        <stop offset=".34" stop-color="#0c2928"/>
        <stop offset=".6" stop-color="#345c54"/>
        <stop offset=".8" stop-color="#9ba58a"/>
        <stop offset="1" stop-color="#c2aa81"/>
      </linearGradient>
      <radialGradient id="tao-moon-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#f7edcd" stop-opacity=".82"/>
        <stop offset=".4" stop-color="#c5d8c4" stop-opacity=".25"/>
        <stop offset="1" stop-color="#c5d8c4" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="tao-mist" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e3e8d7" stop-opacity="0"/>
        <stop offset=".46" stop-color="#e3e8d7" stop-opacity=".34"/>
        <stop offset="1" stop-color="#e3e8d7" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="tao-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#203c34"/>
        <stop offset=".45" stop-color="#11261f"/>
        <stop offset="1" stop-color="#071310"/>
      </linearGradient>
      <linearGradient id="tao-waterfall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e0ecdf" stop-opacity=".08"/>
        <stop offset=".25" stop-color="#dbe8dc" stop-opacity=".5"/>
        <stop offset="1" stop-color="#c4d6c8" stop-opacity=".1"/>
      </linearGradient>
      <linearGradient id="tao-censer" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#638273"/>
        <stop offset=".45" stop-color="#29443a"/>
        <stop offset="1" stop-color="#0c1916"/>
      </linearGradient>
      <radialGradient id="tao-ember-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fff0bf" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#f6b760" stop-opacity=".55"/>
        <stop offset="1" stop-color="#e79845" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="tao-lamp-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe7b0" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#f4b15c" stop-opacity=".55"/>
        <stop offset="1" stop-color="#f29a45" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="tao-vignette" cx=".42" cy=".48" r=".72">
        <stop offset=".45" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#030b09" stop-opacity=".62"/>
      </radialGradient>
      <filter id="tao-blur-lg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="24"/></filter>
      <filter id="tao-blur-md" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="8"/></filter>
      <filter id="tao-blur-sm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.4"/></filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#tao-sky)"/>
    <g fill="#eef0d8" opacity=".48">
      <circle cx="210" cy="90" r="1.5"/><circle cx="410" cy="150" r="1.1"/><circle cx="1400" cy="110" r="1.4"/>
      <circle cx="1300" cy="230" r="1"/><circle cx="640" cy="80" r="1.2"/><circle cx="1500" cy="300" r="1.1"/>
    </g>
    <circle cx="1000" cy="220" r="285" fill="url(#tao-moon-glow)"/>
    <circle cx="1000" cy="220" r="118" fill="#efe2bd"/>
    <circle cx="1000" cy="220" r="146" fill="none" stroke="#f3e8c7" stroke-opacity=".18"/>
    <circle cx="1000" cy="220" r="184" fill="none" stroke="#f3e8c7" stroke-opacity=".1"/>

    <g class="art-cloud art-cloud--slow" filter="url(#tao-blur-md)" opacity=".26" fill="#d3dfcd">
      <ellipse cx="1160" cy="260" rx="245" ry="18"/>
      <ellipse cx="1280" cy="300" rx="160" ry="12"/>
    </g>
    <g class="art-cloud art-cloud--slower" filter="url(#tao-blur-md)" opacity=".18" fill="#bbcfbd">
      <ellipse cx="380" cy="256" rx="220" ry="16"/>
      <ellipse cx="560" cy="230" rx="130" ry="10"/>
    </g>

    <g fill="none" stroke="#e1eadc" stroke-width="2.2" stroke-linecap="round" opacity=".7">
      <path d="M474 228q10-9 20 0q10-9 20 0"/>
      <path d="M522 204q8-7 16 0q8-7 16 0"/>
    </g>
    <g fill="none" stroke="#e8efde" stroke-width="2.4" stroke-linecap="round" opacity=".58" transform="translate(1150 330)">
      <path d="M0 0q14-13 28 0q14-13 28 0"/>
      <path d="M42 30q11-9 22 0q11-9 22 0"/>
    </g>

    <!-- 远峰 -->
    <path d="M0 620 C130 588 214 516 312 472 C360 450 398 390 452 340 C492 402 540 464 618 492 C698 522 768 498 846 458 C924 418 978 462 1034 438 C1098 408 1136 334 1208 296 C1260 380 1328 476 1418 510 C1498 540 1542 576 1600 562 L1600 1000 L0 1000Z" fill="#51776b" opacity=".42"/>
    <path d="M334 584 C440 560 530 520 612 504 C680 490 742 510 800 530 C870 554 936 550 1010 522 C1090 492 1170 504 1260 552 L1300 746 L300 760Z" fill="#2b5148" opacity=".8"/>

    <!-- 左山与瀑布 -->
    <path d="M0 472 C116 472 200 394 292 334 C344 392 402 448 484 502 C548 544 610 584 672 624 L672 1000 L0 1000Z" fill="#14342e"/>
    <path d="M140 470 C210 420 256 376 292 334 C322 370 352 404 390 438 C320 438 246 462 176 504Z" fill="#21473e" opacity=".6"/>
    <g fill="none" stroke="#9bb6a3" stroke-opacity=".16" stroke-width="2">
      <path d="M214 560 C264 510 304 450 334 402M280 604 C330 550 370 490 398 448"/>
    </g>
    <path d="M470 498 C486 560 452 620 474 700 C480 732 462 782 478 850 L496 850 C480 780 496 720 486 664 C474 612 498 556 482 498Z" fill="url(#tao-waterfall)" filter="url(#tao-blur-sm)"/>
    <ellipse cx="488" cy="848" rx="74" ry="18" fill="#d7e6da" opacity=".18" filter="url(#tao-blur-md)"/>

    <!-- 右山 -->
    <path d="M1600 420 C1480 440 1372 362 1272 302 C1212 352 1160 432 1110 492 C1070 540 1020 586 960 622 L960 1000 L1600 1000Z" fill="#102c28"/>
    <path d="M1600 468 C1500 468 1440 438 1380 398 C1342 440 1310 476 1270 512 C1360 530 1480 534 1600 512Z" fill="#1d443c" opacity=".55"/>

    <!-- 山门 -->
    <g class="art-tao-gate">
      <rect x="560" y="640" width="480" height="24" fill="#1b302b"/>
      <rect x="592" y="664" width="416" height="15" fill="#152923"/>
      <path d="M712 680 H888 L934 824 H666 Z" fill="#132720"/>
      <g stroke="#9db5a0" stroke-opacity=".2" stroke-width="2">
        <path d="M706 707 H894M698 736 H902M686 768 H914M678 796 H922"/>
      </g>
      <rect x="660" y="408" width="30" height="236" fill="#15251f"/>
      <rect x="910" y="408" width="30" height="236" fill="#15251f"/>
      <path d="M678 410 C672 540 674 590 678 644" fill="none" stroke="#b6a27c" stroke-opacity=".25" stroke-width="2"/>
      <path d="M928 410 C934 540 932 590 928 644" fill="none" stroke="#b6a27c" stroke-opacity=".25" stroke-width="2"/>
      <rect x="650" y="410" width="300" height="26" fill="#1b2f29"/>
      <rect x="676" y="456" width="248" height="16" fill="#152923"/>
      <path d="M586 386 C672 378 736 364 780 344 L820 344 C864 364 928 378 1014 386 C954 406 890 412 838 408 L762 408 C710 412 646 406 586 386Z" fill="#0a1d19"/>
      <path d="M586 386 C566 378 554 366 546 350 C564 364 582 374 600 380Z" fill="#0a1d19"/>
      <path d="M1014 386 C1034 378 1046 366 1054 350 C1036 364 1018 374 1000 380Z" fill="#0a1d19"/>
      <path d="M724 352 C760 344 782 330 800 304 C818 330 840 344 876 352 C846 364 754 364 724 352Z" fill="#0d2420"/>
      <path d="M800 304 V280" stroke="#bfa06a" stroke-width="3.4" stroke-linecap="round"/>
      <rect x="752" y="422" width="96" height="64" rx="4" fill="#0c1b17" stroke="#b18d53" stroke-opacity=".65" stroke-width="2"/>
      <text x="800" y="467" text-anchor="middle" font-family="'Noto Serif SC','STKaiti',serif" font-size="42" fill="#d6b16e">道</text>
      <path d="M586 386 C672 378 736 364 780 344 L820 344 C864 364 928 378 1014 386" fill="none" stroke="#c3a369" stroke-opacity=".3" stroke-width="2"/>
    </g>

    <!-- 松 -->
    <g class="art-pine-left">
      <path d="M100 880 C142 778 128 690 162 604 C186 548 224 508 242 462 C254 430 244 398 262 354 L282 360 C268 408 282 438 268 478 C244 548 204 592 188 650 C162 730 172 804 152 880Z" fill="#081713"/>
      <path d="M172 640 C230 598 268 560 312 540 M188 590 C140 566 104 536 78 498" fill="none" stroke="#081713" stroke-width="12" stroke-linecap="round"/>
      <g fill="#0a1e19">
        <ellipse cx="278" cy="346" rx="94" ry="27"/>
        <ellipse cx="190" cy="394" rx="90" ry="25"/>
        <ellipse cx="338" cy="408" rx="82" ry="24"/>
        <ellipse cx="118" cy="464" rx="98" ry="28"/>
        <ellipse cx="240" cy="482" rx="102" ry="28"/>
        <ellipse cx="332" cy="538" rx="94" ry="28"/>
        <ellipse cx="64" cy="532" rx="74" ry="22"/>
        <ellipse cx="442" cy="576" rx="66" ry="21"/>
      </g>
      <g fill="#366253" opacity=".35">
        <path d="M212 332 Q278 312 338 332 Q278 324 212 332Z"/>
        <path d="M128 386 Q190 368 252 386 Q190 378 128 386Z"/>
        <path d="M88 448 Q118 432 148 444 Q118 440 88 448Z"/>
        <path d="M268 520 Q332 502 386 524 Q332 512 268 520Z"/>
      </g>
    </g>

    <!-- 地面、云气与前景 -->
    <path d="M0 824 C150 800 282 828 420 848 C560 868 680 836 800 846 C970 858 1110 820 1250 810 C1380 802 1500 820 1600 818 L1600 1000 L0 1000Z" fill="url(#tao-ground)"/>
    <g class="art-mist art-mist--a" filter="url(#tao-blur-lg)">
      <rect x="-160" y="600" width="1920" height="82" fill="url(#tao-mist)"/>
    </g>
    <g class="art-mist art-mist--b" filter="url(#tao-blur-md)" opacity=".72">
      <rect x="-120" y="744" width="1840" height="76" fill="url(#tao-mist)"/>
    </g>
    <g class="art-mist art-mist--c" filter="url(#tao-blur-md)" opacity=".38">
      <rect x="-160" y="850" width="1920" height="60" fill="url(#tao-mist)"/>
    </g>
    <g fill="none" stroke="#081713" stroke-width="3.2" stroke-linecap="round" opacity=".8">
      <path d="M42 1000 C74 906 92 852 122 802 M86 1000 C100 922 124 870 154 830 M124 1000 C136 934 156 890 190 850"/>
    </g>
    <path d="M1280 1000 C1310 890 1360 820 1420 760 C1460 720 1500 700 1600 680 L1600 1000Z" fill="#0a1b17"/>

    <!-- 石栏与长明灯 -->
    <g class="art-lamp-ledge">
      <path d="M492 872 C528 854 716 854 752 872 L760 896 C700 908 546 908 484 896 Z" fill="#13241f"/>
      <path d="M508 878 C558 864 690 864 738 878" fill="none" stroke="#c4a46d" stroke-opacity=".25" stroke-width="2"/>
    </g>
    <g class="art-lamps">
      <g class="lamp-piece l1">
        <circle cx="554" cy="814" r="66" fill="url(#tao-lamp-glow)" opacity=".58"/>
        <path d="M530 860 H580 L572 844 H538 Z" fill="#5e7a67"/>
        <path d="M546 844 C548 830 554 824 554 808 C562 822 564 834 562 844Z" fill="#ffe3a1"/>
        <path d="M542 846 H570" stroke="#d8b06c" stroke-opacity=".55" stroke-width="2"/>
      </g>
      <g class="lamp-piece l2">
        <circle cx="628" cy="806" r="66" fill="url(#tao-lamp-glow)" opacity=".58"/>
        <path d="M604 852 H654 L646 836 H612 Z" fill="#5e7a67"/>
        <path d="M620 836 C622 822 628 816 628 800 C636 814 638 826 636 836Z" fill="#ffe3a1"/>
        <path d="M616 838 H644" stroke="#d8b06c" stroke-opacity=".55" stroke-width="2"/>
      </g>
      <g class="lamp-piece l3">
        <circle cx="696" cy="822" r="66" fill="url(#tao-lamp-glow)" opacity=".58"/>
        <path d="M672 868 H722 L714 852 H680 Z" fill="#5e7a67"/>
        <path d="M688 852 C690 838 696 832 696 816 C704 830 706 842 704 852Z" fill="#ffe3a1"/>
        <path d="M684 854 H712" stroke="#d8b06c" stroke-opacity=".55" stroke-width="2"/>
      </g>
    </g>

    <!-- 香炉 -->
    <g class="art-censer">
      <ellipse cx="800" cy="916" rx="142" ry="24" fill="#020b09" opacity=".7"/>
      <path d="M730 904 C720 884 710 860 706 834 L894 834 C890 860 880 884 870 904 Z" fill="#10211c"/>
      <ellipse cx="800" cy="808" rx="108" ry="22" fill="#29443a"/>
      <path d="M702 824 C714 864 740 894 800 898 C860 894 886 864 898 824 Z" fill="url(#tao-censer)"/>
      <ellipse cx="800" cy="808" rx="108" ry="22" fill="none" stroke="#b29b6d" stroke-width="2" opacity=".7"/>
      <path d="M714 840 Q800 868 886 840" fill="none" stroke="#c5b077" stroke-opacity=".36" stroke-width="2"/>
      <ellipse cx="800" cy="808" rx="86" ry="13" fill="#5d705b"/>
      <rect x="752" y="900" width="18" height="24" rx="5" fill="#0b1815"/>
      <rect x="830" y="900" width="18" height="24" rx="5" fill="#0b1815"/>
      <text x="800" y="866" text-anchor="middle" font-size="22" fill="#d9c08e" opacity=".34" font-family="serif">静</text>
    </g>

    <g class="scene-prop prop-free-incense">
      <g class="incense-smoke" filter="url(#tao-blur-sm)" fill="none" stroke="#eff0df" stroke-linecap="round">
        <path class="smoke s1" d="M784 698 C756 640 806 594 778 536 C754 486 790 438 770 394" stroke-width="7" stroke-opacity=".28"/>
        <path class="smoke s2" d="M800 692 C826 630 786 582 814 524 C836 482 804 438 824 398" stroke-width="8" stroke-opacity=".22"/>
        <path class="smoke s3" d="M816 698 C842 638 800 600 828 544 C852 498 818 456 840 414" stroke-width="6" stroke-opacity=".24"/>
      </g>
      <circle cx="800" cy="700" r="30" fill="url(#tao-ember-glow)" opacity=".52"/>
      <path d="M786 804 L783 706M800 804 V694M814 804 L817 706" stroke="#7d5b38" stroke-width="4" stroke-linecap="round"/>
      <g fill="#ffbf6b">
        <circle cx="783" cy="705" r="4.2"/><circle cx="800" cy="692" r="4.2"/><circle cx="817" cy="705" r="4.2"/>
      </g>
    </g>

    <g class="art-motes" fill="#f3e1b0">
      <circle class="art-mote" cx="450" cy="410" r="1.8"/>
      <circle class="art-mote" cx="576" cy="650" r="1.3"/>
      <circle class="art-mote" cx="968" cy="464" r="1.6"/>
      <circle class="art-mote" cx="1086" cy="672" r="1.8"/>
      <circle class="art-mote" cx="360" cy="740" r="1.3"/>
      <circle class="art-mote" cx="900" cy="700" r="1.2"/>
    </g>
    <rect width="1600" height="1000" fill="url(#tao-vignette)" pointer-events="none"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Church                                                             */
/* ------------------------------------------------------------------ */

function glassPanes(x: number, y: number, cols: number, rows: number, w: number, h: number, palette: string[]): string {
  let out = '';
  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const index = (row * 7 + col * 3 + row * col) % palette.length;
      const opacity = 0.62 + ((row + col * 2) % 4) * 0.09;
      out += `<rect x="${(x + col * w + 2).toFixed(1)}" y="${(y + row * h + 2).toFixed(1)}" width="${(w - 4).toFixed(1)}" height="${(h - 4).toFixed(1)}" fill="${palette[index]}" opacity="${opacity.toFixed(2)}"/>`;
    }
  }
  return out;
}

function churchScene(): string {
  const centerPalette = ['#e7b266', '#f2d28f', '#c97956', '#5c7eb5', '#d9a35c', '#7b4f67', '#f3d89d', '#4a90a6'];
  const sidePalette = ['#5c7eb5', '#e7b266', '#6ca7b5', '#c97956', '#8e9fd0', '#f2d28f', '#4a79a8'];
  const centerPanes = glassPanes(704, 96, 4, 10, 48, 46, centerPalette);
  const leftPanes = glassPanes(493, 158, 3, 9, 38, 45, sidePalette);
  const rightPanes = glassPanes(993, 158, 3, 9, 38, 45, sidePalette);
  return `
  <svg class="scene-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="church-wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#050a13"/>
        <stop offset=".48" stop-color="#0c1729"/>
        <stop offset="1" stop-color="#142035"/>
      </linearGradient>
      <linearGradient id="church-floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#1b2a41"/>
        <stop offset=".6" stop-color="#0c1524"/>
        <stop offset="1" stop-color="#050911"/>
      </linearGradient>
      <linearGradient id="church-pane-glow" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f7dda5" stop-opacity=".95"/>
        <stop offset=".55" stop-color="#dfa058" stop-opacity=".78"/>
        <stop offset="1" stop-color="#7e4c44" stop-opacity=".5"/>
      </linearGradient>
      <linearGradient id="church-pane-side" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#7cb5db" stop-opacity=".95"/>
        <stop offset=".6" stop-color="#4d78ac" stop-opacity=".8"/>
        <stop offset="1" stop-color="#b16f75" stop-opacity=".52"/>
      </linearGradient>
      <linearGradient id="church-ray" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#f1d39b" stop-opacity=".26"/>
        <stop offset=".45" stop-color="#e9c284" stop-opacity=".1"/>
        <stop offset="1" stop-color="#f1d39b" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="church-window-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#f5d594" stop-opacity=".55"/>
        <stop offset=".55" stop-color="#c28d55" stop-opacity=".16"/>
        <stop offset="1" stop-color="#c28d55" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="church-candle-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe9b3" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#f3b55d" stop-opacity=".5"/>
        <stop offset="1" stop-color="#e8943c" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="church-lily-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#f4ecd8" stop-opacity=".35"/>
        <stop offset="1" stop-color="#f4ecd8" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="church-altar-cloth" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#c9b590"/>
        <stop offset="1" stop-color="#887253"/>
      </linearGradient>
      <radialGradient id="church-vignette" cx=".44" cy=".48" r=".7">
        <stop offset=".4" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#02050c" stop-opacity=".7"/>
      </radialGradient>
      <filter id="church-blur-lg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="26"/></filter>
      <filter id="church-blur-md" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9"/></filter>
      <filter id="church-blur-sm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3"/></filter>
      <clipPath id="church-center-clip">
        <path d="M704 556 L704 300 Q704 196 800 76 Q896 196 896 300 L896 556 Z"/>
      </clipPath>
      <clipPath id="church-left-clip">
        <path d="M493 556 L493 316 Q493 232 550 158 Q607 232 607 316 L607 556 Z"/>
      </clipPath>
      <clipPath id="church-right-clip">
        <path d="M993 556 L993 316 Q993 232 1050 158 Q1107 232 1107 316 L1107 556 Z"/>
      </clipPath>
    </defs>

    <rect width="1600" height="1000" fill="url(#church-wall)"/>

    <!-- 穹顶肋拱 -->
    <g fill="none" stroke="#15233a" stroke-linecap="round">
      <path d="M30 20 Q290 150 560 30" stroke-width="30"/>
      <path d="M40 84 Q300 198 600 104" stroke-width="12" opacity=".7"/>
      <path d="M1570 20 Q1310 150 1040 30" stroke-width="30"/>
      <path d="M1560 84 Q1300 198 1000 104" stroke-width="12" opacity=".7"/>
    </g>

    <!-- 侧墙石柱与尖拱 -->
    <g class="art-church-columns">
      <path d="M0 0 H238 C258 300 258 660 230 1000 H0 Z" fill="#060c17"/>
      <path d="M263 0 C300 290 300 690 258 1000" fill="none" stroke="#1c2b43" stroke-width="20"/>
      <path d="M238 200 C252 400 252 620 236 860" fill="none" stroke="#374a65" stroke-opacity=".28" stroke-width="3"/>
      <g transform="translate(1600 0) scale(-1 1)">
        <path d="M0 0 H238 C258 300 258 660 230 1000 H0 Z" fill="#060c17"/>
        <path d="M263 0 C300 290 300 690 258 1000" fill="none" stroke="#1c2b43" stroke-width="20"/>
        <path d="M238 200 C252 400 252 620 236 860" fill="none" stroke="#374a65" stroke-opacity=".28" stroke-width="3"/>
      </g>
    </g>

    <!-- 窗户柔光 -->
    <ellipse cx="800" cy="340" rx="260" ry="300" fill="url(#church-window-glow)"/>
    <ellipse cx="550" cy="370" rx="120" ry="240" fill="url(#church-window-glow)" opacity=".55"/>
    <ellipse cx="1050" cy="370" rx="120" ry="240" fill="url(#church-window-glow)" opacity=".55"/>

    <!-- 左窗 -->
    <g class="art-window art-window--left">
      <g clip-path="url(#church-left-clip)">
        <rect x="493" y="150" width="114" height="410" fill="url(#church-pane-side)"/>
        ${leftPanes}
        <rect x="493" y="150" width="114" height="410" fill="url(#church-pane-side)" opacity=".25"/>
        <rect x="493" y="150" width="114" height="410" fill="none" stroke="#050b15" stroke-width="28" opacity=".35"/>
      </g>
      <g stroke="#0b1525" stroke-linecap="round" fill="none">
        <path d="M550 158 V556" stroke-width="9"/>
        <path d="M493 316 H607M493 384 H607M493 452 H607M493 520 H607" stroke-width="6"/>
        <path d="M512 260 L550 190 L588 260" stroke-width="6" opacity=".8"/>
      </g>
      <path d="M493 556 L493 316 Q493 232 550 158 Q607 232 607 316 L607 556 Z" fill="none" stroke="#263750" stroke-width="12"/>
      <rect x="478" y="556" width="144" height="14" rx="3" fill="#2d3d56"/>
    </g>

    <!-- 右窗 -->
    <g class="art-window art-window--right">
      <g clip-path="url(#church-right-clip)">
        <rect x="993" y="150" width="114" height="410" fill="url(#church-pane-side)"/>
        ${rightPanes}
        <rect x="993" y="150" width="114" height="410" fill="url(#church-pane-side)" opacity=".25"/>
        <rect x="993" y="150" width="114" height="410" fill="none" stroke="#050b15" stroke-width="28" opacity=".35"/>
      </g>
      <g stroke="#0b1525" stroke-linecap="round" fill="none">
        <path d="M1050 158 V556" stroke-width="9"/>
        <path d="M993 316 H1107M993 384 H1107M993 452 H1107M993 520 H1107" stroke-width="6"/>
        <path d="M1012 260 L1050 190 L1088 260" stroke-width="6" opacity=".8"/>
      </g>
      <path d="M993 556 L993 316 Q993 232 1050 158 Q1107 232 1107 316 L1107 556 Z" fill="none" stroke="#263750" stroke-width="12"/>
      <rect x="978" y="556" width="144" height="14" rx="3" fill="#2d3d56"/>
    </g>

    <!-- 中央大窗 -->
    <g class="art-window art-window--center">
      <g clip-path="url(#church-center-clip)">
        <rect x="704" y="70" width="192" height="486" fill="url(#church-pane-glow)"/>
        ${centerPanes}
        <rect x="704" y="70" width="192" height="486" fill="url(#church-pane-glow)" opacity=".28"/>
        <rect x="704" y="70" width="48" height="486" fill="#b7654e" opacity=".25"/>
        <rect x="848" y="70" width="48" height="486" fill="#4d7eaf" opacity=".28"/>
        <rect x="704" y="70" width="192" height="486" fill="none" stroke="#050b15" stroke-width="34" opacity=".35"/>
        <rect x="704" y="500" width="192" height="70" fill="#070d17" opacity=".45"/>
      </g>
      <g stroke="#0b1525" stroke-linecap="round" fill="none">
        <path d="M752 186 V556M800 78 V556M848 186 V556" stroke-width="14"/>
        <path d="M704 262 H896M704 350 H896M704 438 H896M704 520 H896" stroke-width="8"/>
        <circle cx="800" cy="176" r="38" stroke-width="9"/>
        <path d="M800 138 V214M762 176 H838M773 150 L827 202M827 150 L773 202" stroke-width="5" opacity=".85"/>
        <path d="M726 286 L800 106 L874 286" stroke-width="6" opacity=".75"/>
      </g>
      <path d="M704 556 L704 300 Q704 196 800 76 Q896 196 896 300 L896 556 Z" fill="none" stroke="#2c3c55" stroke-width="16"/>
      <rect x="683" y="556" width="234" height="16" rx="3" fill="#30415b"/>
    </g>

    <!-- 光柱 -->
    <g class="art-rays" style="mix-blend-mode: screen">
      <path class="ray ray--one" d="M722 320 L470 900 L648 934 L800 520 Z" fill="url(#church-ray)"/>
      <path class="ray ray--two" d="M878 320 L1130 900 L952 934 L800 520 Z" fill="url(#church-ray)"/>
      <path class="ray ray--three" d="M772 576 L670 960 L980 974 L838 576 Z" fill="url(#church-ray)" opacity=".8"/>
    </g>

    <!-- 祭台 -->
    <g class="art-altar">
      <rect x="646" y="642" width="318" height="20" rx="2" fill="#33435f"/>
      <rect x="656" y="662" width="298" height="54" fill="#1a2740"/>
      <rect x="646" y="642" width="318" height="4" fill="#ba9b6c" opacity=".55"/>
      <path d="M768 662 H842 L848 742 H762 Z" fill="url(#church-altar-cloth)"/>
      <path d="M768 662 V742M842 662 V742" stroke="#d5b77e" stroke-opacity=".55" stroke-width="3"/>
      <path d="M774 698 H836" stroke="#9a6f45" stroke-opacity=".6" stroke-width="3"/>
      <rect x="694" y="716" width="32" height="26" fill="#1d2b43"/>
      <rect x="886" y="716" width="32" height="26" fill="#1d2b43"/>
    </g>

    <!-- 十字架 -->
    <g class="art-cross">
      <path d="M795 470 H806 V648 H795 Z" fill="#0c1522"/>
      <path d="M760 512 H842 V523 H760 Z" fill="#0c1522"/>
      <path d="M797 470 V648" stroke="#d7b273" stroke-opacity=".38" stroke-width="2"/>
      <path d="M760 513 H842" stroke="#d7b273" stroke-opacity=".38" stroke-width="2"/>
    </g>

    <!-- 地面 -->
    <rect x="0" y="742" width="1600" height="258" fill="url(#church-floor)"/>
    <path d="M722 742 H878 L1080 1000 L520 1000 Z" fill="#3f2831" opacity=".68"/>
    <path d="M722 742 L520 1000M878 742 L1080 1000" stroke="#c3a36b" stroke-opacity=".25" stroke-width="3"/>
    <g stroke="#7f98ba" stroke-opacity=".1" stroke-width="1.5" fill="none">
      <path d="M0 792 H1600M0 854 H1600M0 930 H1600"/>
      <path d="M600 742 L180 1000M680 742 L430 1000M800 742 V1000M920 742 L1170 1000M1000 742 L1420 1000"/>
    </g>
    <path d="M600 742 H1000 L1040 756 H560 Z" fill="#26354f"/>
    <rect x="0" y="704" width="1600" height="42" fill="#0a1321" opacity=".7"/>

    <!-- 长椅 -->
    <g class="art-pews">
      <g>
        <path d="M286 762 L596 762 L596 798 L300 798 Z" fill="#101b2d"/>
        <path d="M286 762 L596 762 L596 771 L292 771 Z" fill="#2e4260" opacity=".62"/>
        <path d="M252 816 L580 816 L580 858 L266 858 Z" fill="#0f1a2a"/>
        <path d="M252 816 L580 816 L580 826 L258 826 Z" fill="#334866" opacity=".58"/>
        <path d="M192 882 L558 882 L558 934 L214 934 Z" fill="#0c1625"/>
        <path d="M192 882 L558 882 L558 894 L199 894 Z" fill="#334866" opacity=".5"/>
        <path d="M92 964 L526 964 L526 1000 L118 1000 Z" fill="#08111e"/>
        <path d="M92 964 L526 964 L526 977 L101 977 Z" fill="#394d6b" opacity=".45"/>
      </g>
      <g transform="translate(1600 0) scale(-1 1)">
        <path d="M286 762 L596 762 L596 798 L300 798 Z" fill="#101b2d"/>
        <path d="M286 762 L596 762 L596 771 L292 771 Z" fill="#2e4260" opacity=".62"/>
        <path d="M252 816 L580 816 L580 858 L266 858 Z" fill="#0f1a2a"/>
        <path d="M252 816 L580 816 L580 826 L258 826 Z" fill="#334866" opacity=".58"/>
        <path d="M192 882 L558 882 L558 934 L214 934 Z" fill="#0c1625"/>
        <path d="M192 882 L558 882 L558 894 L199 894 Z" fill="#334866" opacity=".5"/>
        <path d="M92 964 L526 964 L526 1000 L118 1000 Z" fill="#08111e"/>
        <path d="M92 964 L526 964 L526 977 L101 977 Z" fill="#394d6b" opacity=".45"/>
      </g>
    </g>

    <!-- 蜡烛暖光 -->
    <circle class="lit-glow glow-candle" cx="942" cy="592" r="130" fill="url(#church-candle-glow)"/>

    <!-- 百合花（虚拟道具） -->
    <g class="scene-prop prop-lily">
      <circle cx="676" cy="580" r="96" fill="url(#church-lily-glow)"/>
      <path d="M660 662 H698 L690 604 H668 Z" fill="#2c3c57"/>
      <path d="M656 662 H702 L698 650 H660 Z" fill="#c0a575" opacity=".55"/>
      <g fill="none" stroke="#738c79" stroke-width="4" stroke-linecap="round">
        <path d="M676 610 C664 584 650 566 632 552"/>
        <path d="M678 610 C678 580 680 552 684 528"/>
        <path d="M680 610 C696 584 714 566 732 554"/>
        <path d="M666 610 C650 596 638 584 624 580"/>
        <path d="M688 610 C706 596 720 586 734 582"/>
      </g>
      <g fill="#6f8976" opacity=".9">
        <path d="M658 598 C638 586 628 592 630 604 C642 612 652 608 658 598Z"/>
        <path d="M696 598 C716 588 726 594 722 606 C710 612 700 608 696 598Z"/>
      </g>
      <g fill="#f3ebd9">
        <path d="M632 552 C620 542 614 528 618 516 C630 522 636 534 632 552Z"/>
        <path d="M632 552 C630 538 636 524 646 518 C650 532 644 546 632 552Z"/>
        <path d="M632 552 C618 552 606 544 602 532 C616 528 628 538 632 552Z"/>
        <path d="M684 528 C674 514 674 498 682 486 C692 498 694 514 684 528Z"/>
        <path d="M684 528 C680 512 688 498 700 492 C704 508 696 522 684 528Z"/>
        <path d="M684 528 C694 512 708 506 718 508 C712 522 700 530 684 528Z"/>
        <path d="M732 554 C740 538 752 530 764 530 C760 544 748 554 732 554Z"/>
        <path d="M732 554 C738 540 734 526 726 518 C718 532 722 546 732 554Z"/>
        <path d="M732 554 C748 552 760 544 766 532 C752 528 740 538 732 554Z"/>
        <path d="M624 580 C612 574 604 564 604 554 C616 556 624 566 624 580Z"/>
        <path d="M624 580 C632 568 640 560 650 556 C650 570 640 580 624 580Z"/>
        <path d="M734 582 C744 570 754 564 764 562 C760 576 748 584 734 582Z"/>
        <path d="M734 582 C730 570 734 558 742 552 C750 564 744 576 734 582Z"/>
      </g>
      <g fill="#d6aa5b">
        <circle cx="632" cy="544" r="4"/><circle cx="684" cy="514" r="4"/><circle cx="734" cy="544" r="4"/>
        <circle cx="624" cy="569" r="3"/><circle cx="742" cy="569" r="3"/>
      </g>
    </g>

    <!-- 祈祷烛（虚拟道具） -->
    <g class="scene-prop prop-candle">
      <path d="M896 710 H984 L990 722 H890 Z" fill="#3f3a30"/>
      <path d="M912 710 V672 M940 710 V660 M966 710 V680" stroke="#9c8357" stroke-width="6" stroke-linecap="round"/>
      <path d="M904 674 H920 V712 H904 Z" fill="#d8cbb2"/>
      <path d="M930 660 H950 V712 H930 Z" fill="#e6dac2"/>
      <path d="M958 681 H974 V712 H958 Z" fill="#d4c5a8"/>
      <g fill="#ffd17f">
        <path class="candle-flame cf1" d="M912 655 C906 665 908 674 912 676 C917 674 920 665 912 655Z"/>
        <path class="candle-flame cf2" d="M940 642 C933 652 935 660 940 662 C945 660 947 652 940 642Z"/>
        <path class="candle-flame cf3" d="M966 664 C960 674 962 682 966 684 C971 682 974 674 966 664Z"/>
      </g>
      <g fill="#ffb45e" opacity=".8">
        <circle cx="912" cy="665" r="2.2"/><circle cx="940" cy="651" r="2.4"/><circle cx="966" cy="674" r="2.1"/>
      </g>
    </g>

    <!-- 空气里的微尘 -->
    <g class="art-motes" fill="#f7deb0">
      <circle class="art-mote" cx="670" cy="390" r="1.8"/>
      <circle class="art-mote" cx="930" cy="330" r="1.6"/>
      <circle class="art-mote" cx="772" cy="712" r="1.3"/>
      <circle class="art-mote" cx="590" cy="660" r="1.5"/>
      <circle class="art-mote" cx="1030" cy="600" r="1.3"/>
      <circle class="art-mote" cx="806" cy="256" r="1.4"/>
      <circle class="art-mote" cx="700" cy="780" r="1.2"/>
      <circle class="art-mote" cx="980" cy="806" r="1.4"/>
    </g>
    <rect width="1600" height="1000" fill="url(#church-vignette)" pointer-events="none"/>
  </svg>`;
}

/* ------------------------------------------------------------------ */
/*  Quiet room                                                         */
/* ------------------------------------------------------------------ */

function quietScene(): string {
  return `
  <svg class="scene-svg" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id="quiet-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0d2020"/>
        <stop offset=".35" stop-color="#29463f"/>
        <stop offset=".6" stop-color="#748d7f"/>
        <stop offset=".76" stop-color="#c2b590"/>
        <stop offset="1" stop-color="#e2c898"/>
      </linearGradient>
      <radialGradient id="quiet-sun-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#fff0c9" stop-opacity=".85"/>
        <stop offset=".4" stop-color="#edc784" stop-opacity=".28"/>
        <stop offset="1" stop-color="#edc784" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="quiet-water" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#849a87"/>
        <stop offset=".2" stop-color="#557669"/>
        <stop offset=".58" stop-color="#1a3a32"/>
        <stop offset="1" stop-color="#071b19"/>
      </linearGradient>
      <linearGradient id="quiet-mist" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#e6e7d7" stop-opacity="0"/>
        <stop offset=".5" stop-color="#e6e7d7" stop-opacity=".34"/>
        <stop offset="1" stop-color="#e6e7d7" stop-opacity="0"/>
      </linearGradient>
      <linearGradient id="quiet-cliff" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#142e29"/>
        <stop offset="1" stop-color="#071613"/>
      </linearGradient>
      <radialGradient id="quiet-lantern-glow" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="#ffe8b1" stop-opacity=".95"/>
        <stop offset=".4" stop-color="#f5af5c" stop-opacity=".5"/>
        <stop offset="1" stop-color="#e9984a" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="quiet-vignette" cx=".44" cy=".48" r=".72">
        <stop offset=".45" stop-color="#000" stop-opacity="0"/>
        <stop offset="1" stop-color="#03100e" stop-opacity=".6"/>
      </radialGradient>
      <filter id="quiet-blur-lg" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="22"/></filter>
      <filter id="quiet-blur-md" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="quiet-blur-sm" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="2.2"/></filter>
    </defs>

    <rect width="1600" height="1000" fill="url(#quiet-sky)"/>
    <g fill="#f5eed9" opacity=".45">
      <circle cx="166" cy="102" r="1.5"/><circle cx="360" cy="64" r="1"/><circle cx="565" cy="140" r="1.2"/>
      <circle cx="1290" cy="96" r="1.3"/><circle cx="1440" cy="176" r="1"/><circle cx="250" cy="226" r="1"/>
    </g>
    <circle cx="980" cy="252" r="290" fill="url(#quiet-sun-glow)"/>
    <circle cx="980" cy="252" r="108" fill="#f0d7a6"/>
    <circle cx="980" cy="252" r="136" fill="none" stroke="#f5e3bd" stroke-opacity=".18"/>
    <circle cx="980" cy="252" r="176" fill="none" stroke="#f5e3bd" stroke-opacity=".09"/>

    <g class="art-cloud art-cloud--slow" filter="url(#quiet-blur-md)" opacity=".28" fill="#d9c7a3">
      <ellipse cx="280" cy="190" rx="220" ry="16"/>
      <ellipse cx="500" cy="212" rx="160" ry="11"/>
    </g>
    <g class="art-cloud art-cloud--slower" filter="url(#quiet-blur-md)" opacity=".22" fill="#bfbea7">
      <ellipse cx="1220" cy="206" rx="230" ry="17"/>
      <ellipse cx="1370" cy="246" rx="140" ry="10"/>
    </g>
    <g fill="none" stroke="#26372f" stroke-width="2.3" stroke-linecap="round" opacity=".7">
      <path d="M612 246q11-9 22 0q11-9 22 0"/>
      <path d="M668 214q8-7 16 0q8-7 16 0"/>
      <path d="M1170 300q8-6 16 0q8-6 16 0"/>
    </g>

    <!-- 远山 -->
    <path d="M0 524 C130 492 260 424 398 452 C516 476 600 500 700 472 C820 438 930 424 1060 458 C1180 488 1280 482 1410 452 C1500 432 1560 452 1600 442 L1600 660 L0 660 Z" fill="#95a595" opacity=".42"/>
    <path d="M0 566 C160 536 260 512 390 534 C520 556 610 518 740 498 C860 480 970 508 1090 526 C1220 546 1340 512 1600 520 L1600 660 L0 660 Z" fill="#567469" opacity=".75"/>
    <path d="M0 610 C160 590 300 602 450 594 C620 586 730 562 880 572 C1030 582 1160 604 1320 592 C1440 584 1530 574 1600 578 L1600 680 L0 680 Z" fill="#263f37"/>

    <g class="art-mist art-mist--a" filter="url(#quiet-blur-lg)">
      <rect x="-180" y="560" width="1960" height="70" fill="url(#quiet-mist)"/>
    </g>

    <!-- 水面 -->
    <rect x="0" y="612" width="1600" height="388" fill="url(#quiet-water)"/>
    <g fill="#f2d6a1" opacity=".3" filter="url(#quiet-blur-md)">
      <ellipse cx="980" cy="658" rx="84" ry="7"/>
      <ellipse cx="980" cy="686" rx="56" ry="4"/>
    </g>
    <g class="art-ripples" stroke="#f0ddb8" stroke-linecap="round" opacity=".32" fill="none">
      <path d="M906 648 H1054" stroke-width="2"/>
      <path d="M932 670 H1028" stroke-width="1.4"/>
      <path d="M924 704 H1036" stroke-width="1.2"/>
      <path d="M950 734 H1010" stroke-width="1"/>
      <path d="M300 742 H460" stroke-width="1"/>
      <path d="M1160 772 H1290" stroke-width="1"/>
      <path d="M580 690 H660" stroke-width=".8" opacity=".7"/>
    </g>
    <g class="art-water-lines" stroke="#cfe0d2" stroke-opacity=".14" stroke-width="1.2" fill="none">
      <path d="M0 676 C180 670 360 682 540 678"/>
      <path d="M700 770 C860 762 1020 772 1180 766"/>
      <path d="M180 860 C380 850 580 862 780 856"/>
      <path d="M960 894 C1130 886 1300 898 1470 890"/>
    </g>

    <!-- 小舟 -->
    <g class="art-boat" opacity=".85">
      <path d="M356 832 C384 822 454 818 492 826 C476 852 420 864 356 832 Z" fill="#0f211c"/>
      <path d="M374 830 C392 810 436 806 462 824 C440 834 404 838 374 830Z" fill="#173029"/>
      <path d="M472 826 C490 824 500 830 498 836 C490 838 480 836 472 836Z" fill="#0d1e1a"/>
      <path d="M388 862 C424 870 462 866 488 856" stroke="#c6d5c8" stroke-opacity=".18" stroke-width="2" fill="none"/>
    </g>

    <!-- 左侧山石与松 -->
    <path d="M0 650 C90 644 160 674 208 730 C250 778 300 806 350 836 C290 862 190 870 110 860 C70 854 34 842 0 824Z" fill="url(#quiet-cliff)"/>
    <g class="art-pine-left">
      <path d="M146 840 C160 760 144 694 174 620 C192 572 228 540 252 492 C264 466 260 432 276 400 L296 408 C282 448 292 472 278 506 C254 566 222 606 208 660 C190 730 202 788 190 840Z" fill="#081814"/>
      <path d="M182 650 C238 604 288 568 334 542 M200 596 C160 566 132 526 112 486" fill="none" stroke="#081814" stroke-width="12" stroke-linecap="round"/>
      <g fill="#0c211b">
        <ellipse cx="304" cy="394" rx="96" ry="28"/>
        <ellipse cx="208" cy="432" rx="86" ry="26"/>
        <ellipse cx="366" cy="462" rx="88" ry="26"/>
        <ellipse cx="130" cy="502" rx="88" ry="26"/>
        <ellipse cx="262" cy="524" rx="102" ry="28"/>
        <ellipse cx="382" cy="580" rx="72" ry="24"/>
        <ellipse cx="200" cy="586" rx="82" ry="24"/>
      </g>
      <g fill="#3d6656" opacity=".32">
        <path d="M236 380 Q304 360 368 380 Q304 372 236 380Z"/>
        <path d="M148 422 Q208 404 270 422 Q208 414 148 422Z"/>
        <path d="M68 490 Q130 472 190 490 Q130 482 68 490Z"/>
        <path d="M320 566 Q382 548 438 570 Q382 558 320 566Z"/>
      </g>
    </g>
    <g fill="none" stroke="#081814" stroke-width="3.2" stroke-linecap="round" opacity=".8">
      <path d="M300 880 C318 836 340 804 372 782 M336 878 C350 842 368 818 398 802 M386 870 C400 844 416 824 442 812"/>
    </g>

    <!-- 前景生态与涟漪 -->
    <g fill="#0c211b" opacity=".9">
      <ellipse cx="760" cy="882" rx="32" ry="7"/>
      <ellipse cx="790" cy="870" rx="16" ry="4"/>
      <ellipse cx="1150" cy="854" rx="24" ry="5"/>
      <ellipse cx="600" cy="930" rx="36" ry="8"/>
    </g>
    <g fill="none" stroke="#e6cfaa" stroke-linecap="round" opacity=".22">
      <path d="M724 890 C744 902 778 902 800 892" stroke-width="2"/>
      <path d="M708 908 C742 926 796 922 826 906" stroke-width="1.4"/>
    </g>

    <!-- 河灯（虚拟道具） -->
    <g class="art-river-lanterns">
      <g class="river-piece r1">
        <circle cx="902" cy="790" r="70" fill="url(#quiet-lantern-glow)" opacity=".6"/>
        <path d="M862 824 C874 802 894 790 902 776 C910 790 930 802 942 824 C922 838 882 838 862 824Z" fill="#e7a04b"/>
        <path d="M876 818 C884 802 896 792 902 786M928 818 C920 802 908 792 902 786" fill="none" stroke="#ffe2a1" stroke-opacity=".65" stroke-width="2"/>
        <path d="M894 786 C894 770 902 760 902 746 C910 760 912 774 910 786Z" fill="#ffe4a3"/>
        <ellipse cx="902" cy="842" rx="40" ry="6" fill="#f0b666" opacity=".3"/>
        <path d="M858 846 C880 856 924 856 946 846" fill="none" stroke="#efd6aa" stroke-opacity=".25" stroke-width="2"/>
      </g>
      <g class="river-piece r2">
        <circle cx="1006" cy="754" r="60" fill="url(#quiet-lantern-glow)" opacity=".55"/>
        <path d="M970 786 C980 766 996 756 1006 742 C1016 756 1032 766 1042 786 C1024 798 988 798 970 786Z" fill="#e7a04b"/>
        <path d="M982 780 C990 766 1000 758 1006 752M1030 780 C1022 766 1012 758 1006 752" fill="none" stroke="#ffe2a1" stroke-opacity=".65" stroke-width="2"/>
        <path d="M998 752 C998 738 1006 728 1006 714 C1014 728 1016 742 1014 752Z" fill="#ffe4a3"/>
        <ellipse cx="1006" cy="804" rx="36" ry="5" fill="#f0b666" opacity=".3"/>
      </g>
      <g class="river-piece r3">
        <circle cx="826" cy="864" r="62" fill="url(#quiet-lantern-glow)" opacity=".56"/>
        <path d="M788 896 C800 874 816 866 826 854 C836 866 852 874 864 896 C846 908 806 908 788 896Z" fill="#e7a04b"/>
        <path d="M802 890 C808 874 820 866 826 862M850 890 C842 874 830 866 826 862" fill="none" stroke="#ffe2a1" stroke-opacity=".65" stroke-width="2"/>
        <path d="M818 862 C818 848 826 838 826 824 C834 838 836 852 834 862Z" fill="#ffe4a3"/>
        <ellipse cx="826" cy="914" rx="36" ry="5" fill="#f0b666" opacity=".3"/>
      </g>
    </g>

    <!-- 右下角草影 -->
    <g fill="none" stroke="#071613" stroke-width="3" stroke-linecap="round" opacity=".72">
      <path d="M1450 1000 C1462 918 1480 870 1508 824 M1496 1000 C1510 928 1532 884 1558 850 M1540 1000 C1552 940 1570 902 1600 874"/>
    </g>

    <g class="art-motes" fill="#f6e0af">
      <circle class="art-mote" cx="510" cy="460" r="1.6"/>
      <circle class="art-mote" cx="690" cy="610" r="1.2"/>
      <circle class="art-mote" cx="1110" cy="538" r="1.8"/>
      <circle class="art-mote" cx="760" cy="712" r="1.4"/>
      <circle class="art-mote" cx="1252" cy="670" r="1.6"/>
      <circle class="art-mote" cx="890" cy="586" r="1.2"/>
      <circle class="art-mote" cx="360" cy="772" r="1.4"/>
    </g>
    <rect width="1600" height="1000" fill="url(#quiet-vignette)" pointer-events="none"/>
  </svg>`;
}
