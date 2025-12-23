export function formatNumber(num, options = {}) {
  if (num === null || num === undefined || num === '') return '';
  
  const value = typeof num === 'string' ? parseFloat(num) : num;
  if (isNaN(value)) return '';

  const { decimals = 0, compact = false, prefix = '', suffix = '' } = options;

  if (compact && Math.abs(value) >= 1000) {
    // Use compact notation for large numbers
    if (Math.abs(value) >= 1000000000) {
      return `${prefix}${(value / 1000000000).toFixed(1)}B${suffix}`;
    } else if (Math.abs(value) >= 1000000) {
      return `${prefix}${(value / 1000000).toFixed(1)}M${suffix}`;
    } else if (Math.abs(value) >= 1000) {
      return `${prefix}${(value / 1000).toFixed(1)}K${suffix}`;
    }
  }

  // Use standard formatting with commas
  return `${prefix}${value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })}${suffix}`;
}

export function parseFormattedNumber(str) {
  if (!str) return '';
  // Remove commas, currency symbols, and other formatting
  return str.toString().replace(/[^0-9.-]/g, '');
}