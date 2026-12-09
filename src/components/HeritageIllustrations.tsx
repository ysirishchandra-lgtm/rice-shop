interface IllustrationProps {
  className?: string;
}

/** 01 — Delicate golden paddy panicle with slender leaves */
export function PaddyIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Main curved stem */}
      <path
        data-stroke
        d="M48 84C48 64 49 46 54 20"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Slender leaves */}
      <path
        data-stroke
        d="M48 76C34 70 26 56 24 40C33 48 41 58 48 70"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-stroke
        d="M49 72C62 66 71 54 74 38C64 46 56 56 49 68"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Golden paddy grains along upper panicle */}
      <path
        data-stroke
        d="M54 14C57 18 57 23 54 27C51 23 51 18 54 14Z"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        data-stroke
        d="M46 22C50 24 51 29 48 33C44 30 43 25 46 22Z"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        data-stroke
        d="M62 24C58 26 57 31 60 35C64 32 65 27 62 24Z"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        data-stroke
        d="M44 33C48 35 49 40 46 44C42 41 41 36 44 33Z"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        data-stroke
        d="M60 35C56 37 55 42 58 46C62 43 63 38 60 35Z"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 02 — Refined rice grain silhouette and inner crease */
export function GrainIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Primary slender grain */}
      <path
        data-stroke
        d="M58 18C67 26 66 47 54 64C45 77 33 82 28 77C23 72 28 59 38 45C49 29 52 14 58 18Z"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-stroke
        d="M54 27C49 41 42 54 33 68"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Companion grain */}
      <path
        data-stroke
        d="M72 48C76 54 73 65 65 73C58 80 51 82 48 79C45 76 48 68 55 60C62 52 68 43 72 48Z"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** 03 — Handcrafted wooden bowl holding clean rice */
export function BowlIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Bowl body */}
      <path
        data-stroke
        d="M16 46H80C80 65 66 76 48 76C30 76 16 65 16 46Z"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base foot */}
      <path
        data-stroke
        d="M34 76L36 82H60L62 76"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Gentle heaped rice mound */}
      <path
        data-stroke
        d="M22 46C28 34 38 30 48 30C58 30 68 34 74 46"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Subtle wood rim contour */}
      <path
        data-stroke
        d="M24 55C36 58 60 58 72 55"
        stroke="#70543C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** 04 — Warm household table & freshly cooked steaming bowl */
export function TableIllustration({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Table horizon line */}
      <path
        data-stroke
        d="M12 76H84"
        stroke="#70543C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Serving bowl on table */}
      <path
        data-stroke
        d="M24 50H72C72 64 62 73 48 73C34 73 24 64 24 50Z"
        stroke="#173D2B"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Cooked rice crest */}
      <path
        data-stroke
        d="M29 50C34 42 41 39 48 39C55 39 62 42 67 50"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Gentle rising warmth wisps */}
      <path
        data-stroke
        d="M38 32C36 27 40 23 38 18"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        data-stroke
        d="M48 29C46 24 50 19 48 14"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        data-stroke
        d="M58 32C56 27 60 23 58 18"
        stroke="#9A7228"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Subtle botanical paddy watermark for Wholesale Forest Green band */
export function WholesalePaddyWatermark({ className }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 320 420"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M170 410C168 310 176 210 206 72"
        stroke="#C49A48"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M170 360C112 325 78 260 72 190C108 225 142 275 169 334"
        stroke="#C49A48"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M174 340C226 306 258 244 268 176C232 212 198 262 174 318"
        stroke="#C49A48"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M208 48C218 62 216 82 204 94C194 82 196 62 208 48Z"
        stroke="#C49A48"
        strokeWidth="1.5"
      />
      <path
        d="M180 78C194 86 198 104 188 118C174 110 170 92 180 78Z"
        stroke="#C49A48"
        strokeWidth="1.5"
      />
      <path
        d="M232 88C218 96 214 114 224 128C238 120 242 102 232 88Z"
        stroke="#C49A48"
        strokeWidth="1.5"
      />
      <path
        d="M172 122C186 130 190 148 180 162C166 154 162 136 172 122Z"
        stroke="#C49A48"
        strokeWidth="1.5"
      />
      <path
        d="M222 132C208 140 204 158 214 172C228 164 232 146 222 132Z"
        stroke="#C49A48"
        strokeWidth="1.5"
      />
    </svg>
  );
}
