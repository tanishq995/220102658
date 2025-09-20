import mongoose from 'mongoose';

const clickEventSchema = new mongoose.Schema({
  shortcode: { type: String, required: true },
  clickedAt: { type: Date, default: Date.now },
  referrer: { type: String },
  ip: { type: String },
  country: { type: String }
});

const ClickEvent = mongoose.model('ClickEvent', clickEventSchema);
export default ClickEvent;
