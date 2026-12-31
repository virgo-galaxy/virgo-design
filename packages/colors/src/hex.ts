// The public OKLCH and palette APIs use different output casing. Share the
// input grammar without changing the strings consumers store or compare.
export function hexDigits(value: string) {
  const hex = value.trim().replace(/^#/, '');
  if (/^[0-9a-f]{3}$/i.test(hex)) return hex.replace(/./g, '$&$&');
  return /^[0-9a-f]{6}$/i.test(hex) ? hex : undefined;
}
