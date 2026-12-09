const suffixes = ['', 'K', 'M', 'B', 'T'];

// Builds a letter suffix (aa, ab, ... az, ba, bb, ... zz) for tiers beyond the suffixes list.
export function getSuffix(tier: number): string {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  let result = '';
  let number = tier - suffixes.length + 26;

  while (number >= 0) {
    result = alphabet[number % 26] + result;
    number = Math.floor(number / 26) - 1;
  }

  return result;
}

// Formats a number for display: max 3 digits, then a suffix (1.50K, 123K, 1.00aa).
// Only used for display, the real value in the store stays a normal number.
export function formatNumber(value: number): string {
  // Prevents the loop from running indefinitely if the value is Infinity or NaN.
  if (!Number.isFinite(value)) {
    return '∞';
  }

  // Below 1000 show the whole number, rounded down
  if (value < 1000) {
    return Math.floor(value).toString();
  }

  let tier = 0;

  while (value >= 1000 ** (tier + 1)) {
    tier++;
  }

  const scaled = value / 1000 ** tier;
  const decimalPlaces = scaled < 10 ? 2 : scaled < 100 ? 1 : 0;
  const factor = 10 ** decimalPlaces;
  const roundedDown = Math.floor(scaled * factor) / factor;

  return `${roundedDown.toFixed(decimalPlaces)}${tier < suffixes.length ? suffixes[tier] : getSuffix(tier)}`;
}
