/**
 * OpenTel ロゴマーク
 * 「O」のリング（Open）＋ 確認のチェック（公式確認済み）＋ 切れ目の金色ドット（着信）
 */
export function LogoMark({ size = 38 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <rect width="48" height="48" rx="12" className="fill-navy-solid" />
      <circle
        cx="24"
        cy="24"
        r="13"
        stroke="#fff"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeDasharray="65.7 16"
        transform="rotate(-10 24 24)"
      />
      <path d="M18.5 24.5l4.2 4.2 7.3-8.4" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="33.2" cy="14.8" r="3.4" fill="#f5d67b" />
    </svg>
  );
}
