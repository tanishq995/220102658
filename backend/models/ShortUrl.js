import mongoose from 'mongoose';

const shortUrlSchema = new mongoose.Schema({
  shortcode: { type: String, required: true, unique: true },
  longUrl: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true }
});

const ShortUrl = mongoose.model('ShortUrl', shortUrlSchema);
export default ShortUrl;
