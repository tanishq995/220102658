// import ShortUrl from '../models/ShortUrl.js';
// import ClickEvent from '../models/ClickEvent.js';
// import { generateUniqueShortcode } from '../utils/generateShortcode.js';
// import { getCountry } from '../utils/geoLookup.js';
// import validator from 'validator';

// export async function createShortUrl(req, res) {
//   const { url, validity, shortcode } = req.body;

//   if (!url || !validator.isURL(url)) {
//     return res.status(400).json({ error: 'Invalid or missing URL' });
//   }

//   let code = shortcode;
//   if (shortcode) {
//     if (!/^[A-Za-z0-9]+$/.test(shortcode)) {
//       return res.status(400).json({ error: 'Shortcode must be alphanumeric' });
//     }

//     const exists = await ShortUrl.findOne({ shortcode });
//     if (exists) return res.status(409).json({ error: 'Shortcode already in use' });
//   } else {
//     code = await generateUniqueShortcode();
//   }

//   const now = new Date();
//   const minutes = parseInt(validity) || 30;
//   const expiryDate = new Date(now.getTime() + minutes * 60000);

//   const shortUrl = new ShortUrl({
//     shortcode: code,
//     longUrl: url,
//     expiresAt: expiryDate
//   });

//   await shortUrl.save();

//   res.status(201).json({
//     shortLink: `${process.env.BASE_URL}/${code}`,
//     expiry: expiryDate.toISOString()
//   });
// }

// export async function redirectUrl(req, res) {
//   const { shortcode } = req.params;

//   const shortUrl = await ShortUrl.findOne({ shortcode });
//   if (!shortUrl) return res.status(404).json({ error: 'Shortcode not found' });

//   if (new Date() > shortUrl.expiresAt) {
//     return res.status(410).json({ error: 'Shortlink expired' });
//   }

//   const ip = req.ip || req.connection.remoteAddress;
//   const referrer = req.get('Referrer') || '';
//   const country = getCountry(ip);

//   await ClickEvent.create({ shortcode, referrer, ip, country });

//   res.redirect(shortUrl.longUrl);
// }

// export async function getStats(req, res) {
//   const { shortcode } = req.params;

//   const shortUrl = await ShortUrl.findOne({ shortcode });
//   if (!shortUrl) return res.status(404).json({ error: 'Shortcode not found' });

//   const clicks = await ClickEvent.find({ shortcode });

//   res.json({
//     originalUrl: shortUrl.longUrl,
//     createdAt: shortUrl.createdAt,
//     expiry: shortUrl.expiresAt,
//     totalClicks: clicks.length,
//     clicks: clicks.map(c => ({
//       timestamp: c.clickedAt,
//       referrer: c.referrer,
//       country: c.country
//     }))
//   });
// }

// export async function getUrlStats(req, res) {
//   const { shortcode } = req.params;

//   const shortUrl = await ShortUrl.findOne({ shortcode });
//   if (!shortUrl) return res.status(404).json({ error: 'Shortcode not found' });

//   const clicks = await ClickEvent.find({ shortcode });

//   res.json({
//     originalUrl: shortUrl.longUrl,
//     createdAt: shortUrl.createdAt,
//     expiry: shortUrl.expiresAt,
//     totalClicks: clicks.length,
//     clicks: clicks.map(c => ({
//       timestamp: c.clickedAt,
//       referrer: c.referrer,
//       country: c.country
//     }))
//   });
// }

import ShortUrl from '../models/ShortUrl.js';
import ClickEvent from '../models/ClickEvent.js';
import { generateUniqueShortcode } from '../utils/generateShortcode.js';
import { getCountry } from '../utils/geoLookup.js';
import validator from 'validator';

export async function createShortUrl(req, res) {
  const { url, validity, shortcode } = req.body;

  if (!url || !validator.isURL(url)) {
    return res.status(400).json({ error: 'Invalid or missing URL' });
  }

  let code = shortcode;
  if (shortcode) {
    if (!/^[A-Za-z0-9]+$/.test(shortcode)) {
      return res.status(400).json({ error: 'Shortcode must be alphanumeric' });
    }

    const exists = await ShortUrl.findOne({ shortcode });
    if (exists) return res.status(409).json({ error: 'Shortcode already in use' });
  } else {
    code = await generateUniqueShortcode();
  }

  const now = new Date();
  const minutes = parseInt(validity) || 30;
  const expiryDate = new Date(now.getTime() + minutes * 60000);

  const shortUrl = new ShortUrl({
    shortcode: code,
    longUrl: url,
    expiresAt: expiryDate
  });

  await shortUrl.save();

  res.status(201).json({
    shortLink: `${process.env.BASE_URL}/${code}`,
    expiry: expiryDate.toISOString()
  });
}

export async function handleRedirect(req, res) {
  const { shortcode } = req.params;

  const shortUrl = await ShortUrl.findOne({ shortcode });
  if (!shortUrl) return res.status(404).json({ error: 'Shortcode not found' });

  if (new Date() > shortUrl.expiresAt) {
    return res.status(410).json({ error: 'Shortlink expired' });
  }

  const ip = req.ip || req.connection.remoteAddress;
  const referrer = req.get('Referrer') || '';
  const country = getCountry(ip);

  await ClickEvent.create({ shortcode, referrer, ip, country });

  res.redirect(shortUrl.longUrl);
}

export async function getUrlStats(req, res) {
  const { shortcode } = req.params;

  const shortUrl = await ShortUrl.findOne({ shortcode });
  if (!shortUrl) return res.status(404).json({ error: 'Shortcode not found' });

  const clicks = await ClickEvent.find({ shortcode });

  res.json({
    originalUrl: shortUrl.longUrl,
    createdAt: shortUrl.createdAt,
    expiry: shortUrl.expiresAt,
    totalClicks: clicks.length,
    clicks: clicks.map(c => ({
      timestamp: c.clickedAt,
      referrer: c.referrer,
      country: c.country
    }))
  });
}
