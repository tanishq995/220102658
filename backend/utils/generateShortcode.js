import ShortUrl from '../models/ShortUrl.js';

const ALPHANUMERIC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

function generateRandomCode(length = 6) {
  return Array.from({ length }, () =>
    ALPHANUMERIC.charAt(Math.floor(Math.random() * ALPHANUMERIC.length))
  ).join('');
}

export async function generateUniqueShortcode() {
  let code, exists;
  do {
    code = generateRandomCode();
    exists = await ShortUrl.findOne({ shortcode: code });
  } while (exists);
  return code;
}
