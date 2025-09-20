// import express from 'express';
// import {
//   createShortUrl,
//   redirectUrl,
//   getStats
// } from '../controllers/urlController.js';

// const router = express.Router();

// router.post('/shorturls', createShortUrl);
// router.get('/shorturls/:shortcode', getStats);
// router.get('/:shortcode', redirectUrl);

// export default router;


// import express from 'express';
// const router = express.Router();
// import {
//   createShortUrl,
//   getUrlStats,
//   handleRedirect
// } from '../controllers/urlController.js';

// // Create a new short URL
// router.post('/shorturls', createShortUrl);

// // Get statistics about a specific short URL
// router.get('/shorturls/:shortcode', getUrlStats);

// // Handle redirection from short URL to original URL
// router.get('/:shortcode', handleRedirect);

// export default router;

import express from 'express';
const router = express.Router();
import {
  createShortUrl,
  getUrlStats,
  handleRedirect
} from '../controllers/urlController.js';

// Create a new short URL
router.post('/shorturls', createShortUrl);

// Get statistics about a specific short URL
router.get('/shorturls/:shortcode', getUrlStats);

// Handle redirection from short URL to original URL
router.get('/:shortcode', handleRedirect);

export default router;
