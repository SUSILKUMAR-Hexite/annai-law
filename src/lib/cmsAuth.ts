/**
 * Validates CMS Secret Key and PIN against environment variables.
 */
export function verifyCmsCredentials(
  key?: string | null,
  pin?: string | null
): boolean {
  const secretKey = process.env.CMS_SECRET_KEY || "annai2026";
  const secretPin = process.env.CMS_SECRET_PIN || "9000";

  if (!key || !pin) return false;
  return key === secretKey && pin === secretPin;
}
