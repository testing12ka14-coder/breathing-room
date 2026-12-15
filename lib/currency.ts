export const CURRENCIES = [
  ["USD", "US Dollar"], ["PKR", "Pakistani Rupee"], ["INR", "Indian Rupee"], ["GBP", "British Pound"], ["EUR", "Euro"],
  ["AED", "UAE Dirham"], ["SAR", "Saudi Riyal"], ["QAR", "Qatari Riyal"], ["KWD", "Kuwaiti Dinar"], ["BHD", "Bahraini Dinar"], ["OMR", "Omani Rial"],
  ["CAD", "Canadian Dollar"], ["AUD", "Australian Dollar"], ["NZD", "New Zealand Dollar"], ["SGD", "Singapore Dollar"], ["MYR", "Malaysian Ringgit"], ["IDR", "Indonesian Rupiah"],
  ["JPY", "Japanese Yen"], ["CNY", "Chinese Yuan"], ["HKD", "Hong Kong Dollar"], ["KRW", "South Korean Won"], ["THB", "Thai Baht"], ["PHP", "Philippine Peso"], ["VND", "Vietnamese Dong"],
  ["CHF", "Swiss Franc"], ["SEK", "Swedish Krona"], ["NOK", "Norwegian Krone"], ["DKK", "Danish Krone"], ["PLN", "Polish Zloty"], ["CZK", "Czech Koruna"], ["HUF", "Hungarian Forint"], ["RON", "Romanian Leu"],
  ["TRY", "Turkish Lira"], ["RUB", "Russian Ruble"], ["UAH", "Ukrainian Hryvnia"], ["BRL", "Brazilian Real"], ["MXN", "Mexican Peso"], ["ARS", "Argentine Peso"], ["CLP", "Chilean Peso"], ["COP", "Colombian Peso"],
  ["ZAR", "South African Rand"], ["NGN", "Nigerian Naira"], ["KES", "Kenyan Shilling"], ["GHS", "Ghanaian Cedi"], ["EGP", "Egyptian Pound"], ["MAD", "Moroccan Dirham"], ["BDT", "Bangladeshi Taka"], ["LKR", "Sri Lankan Rupee"], ["NPR", "Nepalese Rupee"],
] as const;

export const LOCALES = [
  ["en-US", "English (United States)"], ["en-GB", "English (United Kingdom)"], ["en-PK", "English (Pakistan)"],
  ["ur-PK", "اردو (پاکستان)"], ["en-IN", "English (India)"], ["hi-IN", "हिन्दी (भारत)"], ["ar-AE", "العربية (الإمارات)"],
  ["en-CA", "English (Canada)"], ["en-AU", "English (Australia)"], ["de-DE", "Deutsch (Deutschland)"], ["fr-FR", "Français (France)"],
  ["es-ES", "Español (España)"], ["es-MX", "Español (México)"], ["pt-BR", "Português (Brasil)"], ["fr-CA", "Français (Canada)"], ["ar-SA", "العربية (السعودية)"], ["ja-JP", "日本語 (日本)"], ["zh-CN", "简体中文"], ["zh-TW", "繁體中文"], ["ko-KR", "한국어 (대한민국)"], ["it-IT", "Italiano (Italia)"], ["nl-NL", "Nederlands"], ["sv-SE", "Svenska"], ["tr-TR", "Türkçe"], ["ru-RU", "Русский"],
] as const;

const REGION_CURRENCY: Record<string, string> = {
  DE: "EUR", FR: "EUR", ES: "EUR", IT: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", FI: "EUR", IE: "EUR", PT: "EUR", GR: "EUR", LU: "EUR", SK: "EUR", SI: "EUR", EE: "EUR", LV: "EUR", LT: "EUR", CY: "EUR", MT: "EUR",
  US: "USD", PK: "PKR", IN: "INR", GB: "GBP", JP: "JPY", CN: "CNY", AE: "AED", SA: "SAR", QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR",
  CA: "CAD", AU: "AUD", NZ: "NZD", SG: "SGD", MY: "MYR", ID: "IDR", HK: "HKD", KR: "KRW", TH: "THB", PH: "PHP", VN: "VND",
  CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", PL: "PLN", CZ: "CZK", HU: "HUF", RO: "RON", TR: "TRY", RU: "RUB", UA: "UAH",
  BR: "BRL", MX: "MXN", AR: "ARS", CL: "CLP", CO: "COP", ZA: "ZAR", NG: "NGN", KE: "KES", GH: "GHS", EG: "EGP", MA: "MAD", BD: "BDT", LK: "LKR", NP: "NPR",
};

export function isSupportedCurrency(code: string): boolean {
  if (typeof code !== "string" || !/^[A-Z]{3}$/.test(code)) return false;
  try { new Intl.NumberFormat("en", { style: "currency", currency: code }); return true; }
  catch { return false; }
}

export function getCurrencyOptions(locale: string): ReadonlyArray<readonly [string, string]> {
  try {
    const codes = typeof Intl.supportedValuesOf === "function" ? Intl.supportedValuesOf("currency") : CURRENCIES.map(([code]) => code);
    const names = new Intl.DisplayNames([locale], { type: "currency" });
    return codes.map(code => [code, names.of(code) ?? code] as const).sort((a, b) => a[0].localeCompare(b[0]));
  } catch { return CURRENCIES; }
}

export function currencyForLocale(locale: string): string {
  const region = locale.split("-").at(-1)?.toUpperCase() ?? "US";
  return REGION_CURRENCY[region] ?? "USD";
}

export function formatCurrency(value: number, currency: string, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency }).format(Number.isFinite(value) ? value : 0);
  } catch {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(Number.isFinite(value) ? value : 0);
  }
}

export function currencySymbol(currency: string, locale: string): string {
  try {
    return new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 0 }).formatToParts(0).find(part => part.type === "currency")?.value ?? currency;
  } catch { return currency; }
}
