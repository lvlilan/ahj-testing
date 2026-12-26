export function luhnCheck(number) {
  const digits = number.replace(/\D/g, "");
  if (digits.length < 12) return false;

  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i], 10);
    if (isEven) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

export function getCardSystem(number) {
  const digits = number.replace(/\D/g, "");

  if (/^4/.test(digits)) return "visa";
  if (/^220[0-4]/.test(digits)) return "mir";
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "mastercard";
  if (/^3[47]/.test(digits)) return "amex";
  if (/^6(011|5)/.test(digits)) return "discover";
  if (/^(50|5[6-9]|6)/.test(digits)) return "maestro";
  if (/^35/.test(digits)) return "jcb";

  return "unknown";
}

export function validateCard(number) {
  const digits = number.replace(/\D/g, "");
  if (!digits) return { valid: false, system: "unknown" };

  const valid = luhnCheck(digits);
  const system = getCardSystem(digits);
  return { valid, system };
}
