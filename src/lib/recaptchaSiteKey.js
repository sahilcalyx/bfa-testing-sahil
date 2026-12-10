/**
 * Google reCAPTCHA v2 site key (public, shipped to the browser).
 * Shared so forms do not each hardcode it.
 */
export const RECAPTCHA_SITE_KEY = "6LdxNigqAAAAAJ6jU9uuhEtrAw-s8J_qnsGCVvj5";

/**
 * Google's published test pair. It renders on localhost and always passes.
 * https://developers.google.com/recaptcha/docs/faq
 */
export const RECAPTCHA_DEV_SITE_KEY = "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI";
export const RECAPTCHA_DEV_SECRET_KEY = "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFu5Rc3kQm9l";

export function getRecaptchaSiteKey() {
  return process.env.NODE_ENV === "development"
    ? RECAPTCHA_DEV_SITE_KEY
    : RECAPTCHA_SITE_KEY;
}

export function resolveRecaptchaSecret(envSecret) {
  if (process.env.NODE_ENV === "development") return RECAPTCHA_DEV_SECRET_KEY;
  return envSecret;
}
