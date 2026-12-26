import { useState } from 'react';

interface SorryCartoonProps {
  forgiven: boolean;
  isHugging: boolean;
  hugNonce: number;
  hugMessage: string;
  pleadingLevel: number;
  onTap: () => void;
}

export function HuggingBearsSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 320"
      className={className}
      role="img"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hugCaramel" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#d7a682" />
          <stop offset="100%" stopColor="#bc835d" />
        </linearGradient>
        <linearGradient id="hugCream" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fffaf6" />
          <stop offset="100%" stopColor="#f3e2d8" />
        </linearGradient>
        <linearGradient id="hugBelly" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fff4eb" />
          <stop offset="100%" stopColor="#f5dec9" />
        </linearGradient>
        <radialGradient id="hugAura" cx="50%" cy="52%" r="50%">
          <stop offset="0%" stopColor="#ff9eb5" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#ffd7df" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffd7df" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft pulsing warm aura behind the cuddling bears */}
      <circle cx="160" cy="170" r="126" fill="url(#hugAura)" className="animate-hug-glow" />

      {/* Ground shadow */}
      <ellipse cx="160" cy="272" rx="92" ry="12" fill="#d49b9c" opacity="0.28" />

      {/* Delicate rising vector hearts above their heads (soft & gentle, no emoji chaos) */}
      <g className="animate-tiny-heart-1">
        <path
          d="M160 66 c-4-7-13-5-13 2.5 0 6 13 13 13 13 s13-7 13-13 c0-7.5-9-9.5-13-2.5z"
          fill="#e8587a"
        />
      </g>
      <g className="animate-tiny-heart-2">
        <path
          d="M124 88 c-3-5-10-3.5-10 2 0 4.5 10 9.5 10 9.5 s10-5 10-9.5 c0-5.5-7-7-10-2z"
          fill="#f2849e"
        />
      </g>
      <g className="animate-tiny-heart-3">
        <path
          d="M198 84 c-3-5-10-3.5-10 2 0 4.5 10 9.5 10 9.5 s10-5 10-9.5 c0-5.5-7-7-10-2z"
          fill="#f59ab0"
        />
      </g>

      {/* Gentle swaying cuddle group */}
      <g className="animate-hug-sway">
        {/* LEFT BEAR (Caramel bear — slides in snugly) */}
        <g className="animate-hug-left">
          {/* Caramel back arm wrapping behind cream bear */}
          <path
            d="M138 196 Q178 190 212 206"
            fill="none"
            stroke="#6d4736"
            strokeWidth="22"
            strokeLinecap="round"
          />
          <path
            d="M138 196 Q178 190 212 206"
            fill="none"
            stroke="#c68d67"
            strokeWidth="15"
            strokeLinecap="round"
          />

          {/* Ears */}
          <circle cx="84" cy="112" r="21" fill="url(#hugCaramel)" stroke="#6d4736" strokeWidth="3.2" />
          <circle cx="84" cy="113" r="11" fill="#f3c7c2" />
          <circle cx="152" cy="108" r="21" fill="url(#hugCaramel)" stroke="#6d4736" strokeWidth="3.2" />
          <circle cx="152" cy="109" r="11" fill="#f3c7c2" />

          {/* Body */}
          <ellipse cx="126" cy="222" rx="48" ry="46" fill="url(#hugCaramel)" stroke="#6d4736" strokeWidth="3.2" />
          <ellipse cx="128" cy="228" rx="28" ry="28" fill="url(#hugBelly)" />

          {/* Feet */}
          <ellipse cx="98" cy="264" rx="19" ry="12" fill="#c78e68" stroke="#6d4736" strokeWidth="3" />
          <ellipse cx="136" cy="266" rx="18" ry="11" fill="#c78e68" stroke="#6d4736" strokeWidth="3" />

          {/* Head tilted warmly toward partner */}
          <g transform="rotate(9 124 156)">
            <ellipse cx="124" cy="154" rx="56" ry="49" fill="url(#hugCaramel)" stroke="#6d4736" strokeWidth="3.2" />
            <ellipse cx="129" cy="168" rx="22" ry="16" fill="url(#hugBelly)" />

            {/* Happy deep blush */}
            <ellipse cx="89" cy="166" rx="13" ry="8" fill="#f27a92" className="animate-blush" />
            <ellipse cx="163" cy="166" rx="12" ry="7.5" fill="#f27a92" className="animate-blush" />

            {/* Squeezed shut happy smiling eyes */}
            <path d="M98 152 Q106 142 114 152" fill="none" stroke="#4a2c20" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M138 152 Q146 142 154 152" fill="none" stroke="#4a2c20" strokeWidth="3.5" strokeLinecap="round" />

            {/* Nose & cozy smile */}
            <ellipse cx="130" cy="162" rx="6.5" ry="4.8" fill="#4a2c20" />
            <path d="M122 170 Q130 177 138 170" fill="none" stroke="#4a2c20" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        </g>

        {/* RIGHT PARTNER (Soft cream teddy — snuggles cheek-to-cheek) */}
        <g className="animate-hug-right">
          {/* Ears */}
          <circle cx="176" cy="108" r="20" fill="url(#hugCream)" stroke="#7c5652" strokeWidth="3.2" />
          <circle cx="176" cy="109" r="10.5" fill="#f7c8cf" />
          <circle cx="241" cy="116" r="20" fill="url(#hugCream)" stroke="#7c5652" strokeWidth="3.2" />
          <circle cx="241" cy="117" r="10.5" fill="#f7c8cf" />

          {/* Body */}
          <ellipse cx="196" cy="224" rx="46" ry="45" fill="url(#hugCream)" stroke="#7c5652" strokeWidth="3.2" />

          {/* Feet */}
          <ellipse cx="186" cy="266" rx="18" ry="11" fill="#f5e7de" stroke="#7c5652" strokeWidth="3" />
          <ellipse cx="224" cy="264" rx="19" ry="12" fill="#f5e7de" stroke="#7c5652" strokeWidth="3" />

          {/* Head tilted softly against caramel bear */}
          <g transform="rotate(-10 202 156)">
            <ellipse cx="202" cy="156" rx="53" ry="47" fill="url(#hugCream)" stroke="#7c5652" strokeWidth="3.2" />
            <ellipse cx="195" cy="170" rx="20" ry="15" fill="#ffffff" />

            {/* Sweet little pink blush */}
            <ellipse cx="164" cy="168" rx="12" ry="7.5" fill="#f590a5" className="animate-blush" />
            <ellipse cx="235" cy="167" rx="12.5" ry="7.5" fill="#f590a5" className="animate-blush" />

            {/* Content closed eyes */}
            <path d="M170 155 Q178 145 186 155" fill="none" stroke="#573936" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M210 155 Q218 145 226 155" fill="none" stroke="#573936" strokeWidth="3.5" strokeLinecap="round" />

            {/* Nose & gentle smile */}
            <ellipse cx="195" cy="164" rx="6" ry="4.5" fill="#7c5652" />
            <path d="M188 172 Q195 178 202 172" fill="none" stroke="#573936" strokeWidth="2.6" strokeLinecap="round" />

            {/* Cute tiny rose bow beside ear */}
            <g transform="translate(226 122) rotate(18)">
              <ellipse cx="-6" cy="0" rx="6" ry="4" fill="#e8587a" stroke="#fff" strokeWidth="1" />
              <ellipse cx="6" cy="0" rx="6" ry="4" fill="#e8587a" stroke="#fff" strokeWidth="1" />
              <circle cx="0" cy="0" r="2.8" fill="#bf3958" />
            </g>
          </g>

          {/* Cream bear's front arm wrapping warmly across caramel bear */}
          <g className="animate-hug-pat">
            <path
              d="M186 204 Q152 216 124 206"
              fill="none"
              stroke="#7c5652"
              strokeWidth="21"
              strokeLinecap="round"
            />
            <path
              d="M186 204 Q152 216 124 206"
              fill="none"
              stroke="#fff7f0"
              strokeWidth="14.5"
              strokeLinecap="round"
            />
            <circle cx="122" cy="205" r="8" fill="#f7c8cf" />
          </g>
        </g>

        {/* Caramel bear's front paw hugging right across cream bear's shoulder */}
        <g className="animate-hug-pat" style={{ animationDelay: '0.4s' }}>
          <path
            d="M138 220 Q176 232 204 218"
            fill="none"
            stroke="#6d4736"
            strokeWidth="21"
            strokeLinecap="round"
          />
          <path
            d="M138 220 Q176 232 204 218"
            fill="none"
            stroke="#d29c76"
            strokeWidth="14.5"
            strokeLinecap="round"
          />
          <circle cx="204" cy="218" r="7.5" fill="#f3c7c2" />
        </g>
      </g>

      {/* Subtle golden sparkles around the cuddle */}
      <path
        className="animate-sparkle"
        d="M58 130 L61 138 L69 141 L61 144 L58 152 L55 144 L47 141 L55 138 Z"
        fill="#e8a84a"
      />
      <path
        className="animate-sparkle"
        style={{ animationDelay: '0.9s' }}
        d="M266 136 L269 143 L276 146 L269 149 L266 156 L263 149 L256 146 L263 143 Z"
        fill="#e8a84a"
      />
    </svg>
  );
}

export function SorryCartoon({
  forgiven,
  isHugging,
  hugNonce,
  hugMessage,
  pleadingLevel,
  onTap,
}: SorryCartoonProps) {
  const [squishing, setSquishing] = useState(false);

  const handleTap = () => {
    setSquishing(false);
    requestAnimationFrame(() => {
      setSquishing(true);
    });
    onTap();
  };

  return (
    <button
      type="button"
      onClick={handleTap}
      onAnimationEnd={() => setSquishing(false)}
      aria-label={isHugging ? 'Two bears hugging tightly, tap for another cuddle' : forgiven ? 'Happy bear smiling, tap for a tight hug' : 'Sorry bear asking for forgiveness, tap for a tight hug'}
      className="group relative flex flex-col items-center justify-center w-full max-w-[360px] mx-auto cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/60 rounded-3xl"
    >
      {/* Cute floating speech bubble when hugging */}
      {isHugging && (
        <div
          key={hugNonce}
          className="animate-bubble-pop relative z-20 mb-2 max-w-[90vw] sm:max-w-none px-3.5 sm:px-4 py-1.5 rounded-2xl bg-white shadow-[0_10px_25px_-10px_rgba(191,57,88,0.3)] border border-rose-200/80 text-xs sm:text-sm font-extrabold text-rose-600 text-center"
        >
          <span>{hugMessage}</span>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-white border-r border-b border-rose-200/80 rotate-45"
          />
        </div>
      )}

      {/* Soft warm halo behind cartoon — fluid down to 320px phones */}
      <div
        className={`relative flex items-center justify-center w-[min(76vw,275px)] h-[min(76vw,275px)] sm:w-[320px] sm:h-[320px] lg:w-[345px] lg:h-[345px] rounded-full transition-colors duration-500 ${
          isHugging
            ? 'bg-gradient-to-b from-[#ffdce5] via-[#fff0f2] to-[#fde2dc] shadow-[0_24px_60px_-18px_rgba(217,75,106,0.36)]'
            : forgiven
            ? 'bg-gradient-to-b from-[#ffe2e8] via-[#fff0ed] to-[#fde4dc] shadow-[0_20px_50px_-20px_rgba(191,57,88,0.22)]'
            : 'bg-gradient-to-b from-[#fde9e4] via-[#fff4f0] to-[#f9ddd6] shadow-[0_20px_50px_-20px_rgba(191,57,88,0.22)]'
        }`}
      >
        {isHugging ? (
          <HuggingBearsSVG
            key={hugNonce}
            className={`w-[95%] h-[95%] overflow-visible ${
              squishing ? 'animate-squish-tap' : ''
            }`}
          />
        ) : (
          <svg
            viewBox="0 0 320 320"
            className={`w-[92%] h-[92%] overflow-visible ${
              squishing ? 'animate-squish-tap' : forgiven ? 'animate-happy-jump' : 'animate-float-slow'
            }`}
            role="img"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="bearFur" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d7a682" />
                <stop offset="100%" stopColor="#bd8560" />
              </linearGradient>
              <linearGradient id="bearBelly" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff3e8" />
                <stop offset="100%" stopColor="#f5dec9" />
              </linearGradient>
              <linearGradient id="heartGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ff7b98" />
                <stop offset="100%" stopColor="#d94b6a" />
              </linearGradient>
            </defs>

            {/* Ground shadow */}
            <ellipse
              cx="160"
              cy="278"
              rx={forgiven ? 64 : 70}
              ry="11"
              fill="#d9a5a0"
              opacity="0.28"
            />

            {/* Floating sparkles when forgiven */}
            {forgiven && (
              <g>
                <path
                  className="animate-sparkle"
                  d="M52 86 L56 96 L66 100 L56 104 L52 114 L48 104 L38 100 L48 96 Z"
                  fill="#e8a84a"
                />
                <path
                  className="animate-sparkle"
                  style={{ animationDelay: '0.7s' }}
                  d="M266 72 L270 81 L279 85 L270 89 L266 98 L262 89 L253 85 L262 81 Z"
                  fill="#e8a84a"
                />
                <path
                  className="animate-sparkle"
                  style={{ animationDelay: '1.3s' }}
                  d="M248 155 L251 162 L258 165 L251 168 L248 175 L245 168 L238 165 L245 162 Z"
                  fill="#ff7b98"
                />
                <g className="animate-float-drift" style={{ animationDuration: '3.6s' }}>
                  <path
                    d="M78 58 c-4-7-14-5-14 3 0 6 14 14 14 14 s14-8 14-14 c0-8-10-10-14-3z"
                    fill="#f26b88"
                  />
                </g>
                <g className="animate-float-drift" style={{ animationDuration: '4.1s', animationDelay: '0.8s' }}>
                  <path
                    d="M234 50 c-3.5-6-12-4-12 2.5 0 5.5 12 12 12 12 s12-6.5 12-12 c0-6.5-8.5-8.5-12-2.5z"
                    fill="#ff8da6"
                  />
                </g>
              </g>
            )}

            {/* Floating tiny pleading heart when not yet forgiven */}
            {!forgiven && (
              <g className="animate-float-drift" style={{ animationDuration: '3.8s' }}>
                <path
                  d="M246 72 c-4-7-15-5-15 3 0 7 15 16 15 16 s15-9 15-16 c0-8-11-10-15-3z"
                  fill="#f06c88"
                  stroke="#fff"
                  strokeWidth="2"
                />
                <path
                  d="M246 74 l-3 6 5 3 -2 6"
                  fill="none"
                  stroke="#fff7f5"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* Little floating envelope on left when not forgiven */}
            {!forgiven && (
              <g transform="translate(50 76) rotate(-14)" className="animate-float-drift" style={{ animationDuration: '4.6s', animationDelay: '0.6s' }}>
                <rect x="0" y="0" width="32" height="22" rx="4" fill="#fff" stroke="#eab7be" strokeWidth="1.8" />
                <path d="M2 2 L16 13 L30 2" fill="none" stroke="#eab7be" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="16" cy="12" r="3.2" fill="#d94b6a" />
              </g>
            )}

            {/* Bear Ears */}
            <g className="animate-ear-left">
              <circle cx="104" cy="92" r="28" fill="url(#bearFur)" stroke="#6d4736" strokeWidth="3.5" />
              <circle cx="104" cy="93" r="15" fill="#f3c7c2" />
            </g>
            <g className="animate-ear-right">
              <circle cx="216" cy="92" r="28" fill="url(#bearFur)" stroke="#6d4736" strokeWidth="3.5" />
              <circle cx="216" cy="93" r="15" fill="#f3c7c2" />
            </g>

            {/* Bear Chubby Body */}
            <ellipse
              cx="160"
              cy="228"
              rx="62"
              ry="50"
              fill="url(#bearFur)"
              stroke="#6d4736"
              strokeWidth="3.5"
            />
            <ellipse cx="160" cy="233" rx="38" ry="32" fill="url(#bearBelly)" />

            {/* Cute Little Feet */}
            <g>
              <ellipse cx="122" cy="267" rx="22" ry="14" fill="#c9936d" stroke="#6d4736" strokeWidth="3.2" />
              <ellipse cx="122" cy="268" rx="10" ry="6" fill="#f3c7c2" />
              <ellipse cx="198" cy="267" rx="22" ry="14" fill="#c9936d" stroke="#6d4736" strokeWidth="3.2" />
              <ellipse cx="198" cy="268" rx="10" ry="6" fill="#f3c7c2" />
            </g>

            {/* Bear Head */}
            <ellipse
              cx="160"
              cy="146"
              rx="78"
              ry="66"
              fill="url(#bearFur)"
              stroke="#6d4736"
              strokeWidth="3.5"
            />

            {/* Tiny tuft of hair on top */}
            <path
              d="M150 82 Q158 68 164 81 Q172 70 174 83"
              fill="none"
              stroke="#6d4736"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Soft Cream Muzzle */}
            <ellipse cx="160" cy="166" rx="32" ry="23" fill="url(#bearBelly)" />

            {/* Rosy Blush Cheeks */}
            <ellipse
              cx="109"
              cy="163"
              rx={forgiven ? 17 : 15}
              ry={forgiven ? 10 : 8.5}
              fill="#f28499"
              className="animate-blush"
            />
            <ellipse
              cx="211"
              cy="163"
              rx={forgiven ? 17 : 15}
              ry={forgiven ? 10 : 8.5}
              fill="#f28499"
              className="animate-blush"
            />
            <g stroke="#e05875" strokeWidth="1.6" strokeLinecap="round" opacity="0.65">
              <line x1="101" y1="166" x2="105" y2="161" />
              <line x1="109" y1="166" x2="113" y2="161" />
              <line x1="207" y1="166" x2="211" y2="161" />
              <line x1="215" y1="166" x2="219" y2="161" />
            </g>

            {/* Eyes */}
            {forgiven ? (
              <g fill="none" stroke="#4a2c20" strokeWidth="4.2" strokeLinecap="round">
                <path d="M117 146 Q128 131 139 146" />
                <path d="M181 146 Q192 131 203 146" />
              </g>
            ) : (
              <g>
                <path
                  d={pleadingLevel > 0 ? 'M116 119 Q126 114 137 125' : 'M118 122 Q127 117 137 125'}
                  fill="none"
                  stroke="#6d4736"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d={pleadingLevel > 0 ? 'M204 119 Q194 114 183 125' : 'M202 122 Q193 117 183 125'}
                  fill="none"
                  stroke="#6d4736"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                <g className="animate-bear-blink">
                  <circle cx="128" cy="144" r="11.5" fill="#3a2219" />
                  <circle cx="124" cy="140" r="4.2" fill="#fff" />
                  <circle cx="132" cy="148" r="2.1" fill="#fff" opacity="0.9" />
                  <circle cx="192" cy="144" r="11.5" fill="#3a2219" />
                  <circle cx="188" cy="140" r="4.2" fill="#fff" />
                  <circle cx="196" cy="148" r="2.1" fill="#fff" opacity="0.9" />
                </g>

                <path
                  className="animate-tear"
                  d="M119 156 C115 164 123 166 119 156 Z"
                  fill="#89c9f5"
                  stroke="#64a9dc"
                  strokeWidth="1"
                />
                {pleadingLevel > 0 && (
                  <path
                    className="animate-tear-delay"
                    d="M201 156 C197 164 205 166 201 156 Z"
                    fill="#89c9f5"
                    stroke="#64a9dc"
                    strokeWidth="1"
                  />
                )}
              </g>
            )}

            {/* Bear Nose */}
            <ellipse cx="160" cy="158" rx="9" ry="6.5" fill="#4a2c20" />
            <ellipse cx="157" cy="156" rx="2.8" ry="1.6" fill="#fff" opacity="0.55" />

            {/* Mouth */}
            {forgiven ? (
              <path
                d="M148 168 Q160 183 172 168"
                fill="#e36d86"
                stroke="#4a2c20"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : pleadingLevel > 0 ? (
              <path
                d="M150 175 Q155 168 160 173 Q165 168 170 175"
                fill="none"
                stroke="#4a2c20"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M151 174 Q160 166 169 174"
                fill="none"
                stroke="#4a2c20"
                strokeWidth="3"
                strokeLinecap="round"
              />
            )}

            {/* Paws & Prop */}
            {forgiven ? (
              <g>
                <g className="animate-wave-paw">
                  <ellipse
                    cx="222"
                    cy="204"
                    rx="17"
                    ry="22"
                    transform="rotate(28 222 204)"
                    fill="url(#bearFur)"
                    stroke="#6d4736"
                    strokeWidth="3.2"
                  />
                  <circle cx="225" cy="197" r="6.5" fill="#f3c7c2" />
                </g>

                <g className="animate-heartbeat">
                  <path
                    d="M160 250 C140 234 118 220 118 202 C118 189 129 180 141 180 C150 180 157 185 160 192 C163 185 170 180 179 180 C191 180 202 189 202 202 C202 220 180 234 160 250 Z"
                    fill="url(#heartGrad)"
                    stroke="#fff"
                    strokeWidth="3.2"
                  />
                  <path
                    d="M145 208 C145 201 154 201 160 208 C166 215 175 215 175 208 C175 201 166 201 160 208 C154 215 145 215 145 208 Z"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                </g>

                <ellipse
                  cx="118"
                  cy="214"
                  rx="16"
                  ry="19"
                  transform="rotate(-24 118 214)"
                  fill="url(#bearFur)"
                  stroke="#6d4736"
                  strokeWidth="3.2"
                />
              </g>
            ) : (
              <g>
                <g transform="translate(160 226) rotate(-2)">
                  <rect
                    x="-54"
                    y="-24"
                    width="108"
                    height="48"
                    rx="12"
                    fill="#ffffff"
                    stroke="#e3a9b3"
                    strokeWidth="2.6"
                  />
                  <text
                    x="0"
                    y="3"
                    textAnchor="middle"
                    fill="#bf3958"
                    fontFamily="Fraunces, Georgia, serif"
                    fontWeight="700"
                    fontSize="21"
                  >
                    {pleadingLevel >= 2 ? 'pls?? 🥺' : pleadingLevel === 1 ? 'maaf krdo' : 'Sorryy!'}
                  </text>
                  <text
                    x="0"
                    y="18"
                    textAnchor="middle"
                    fill="#8c626a"
                    fontFamily="Nunito, sans-serif"
                    fontWeight="700"
                    fontSize="9.5"
                    letterSpacing="0.5"
                  >
                    {pleadingLevel >= 1 ? 'please jaan' : 'my babbyyy'}
                  </text>
                </g>

                <ellipse
                  cx="104"
                  cy="223"
                  rx="15"
                  ry="13"
                  transform="rotate(-10 104 223)"
                  fill="url(#bearFur)"
                  stroke="#6d4736"
                  strokeWidth="3"
                />
                <ellipse
                  cx="216"
                  cy="222"
                  rx="15"
                  ry="13"
                  transform="rotate(10 216 222)"
                  fill="url(#bearFur)"
                  stroke="#6d4736"
                  strokeWidth="3"
                />
              </g>
            )}
          </svg>
        )}
      </div>

      <span className="mt-3.5 sm:mt-4 text-xs font-semibold text-ink-muted tracking-wide text-center px-2 transition-colors group-hover:text-rose-600">
        {isHugging
          ? 'Tight warm hug in progress · tap to cuddle again'
          : forgiven
          ? 'Happy bear unlocked · tap for a tight hug'
          : 'Tap the bear for a tight warm hug'}
      </span>
    </button>
  );
}
