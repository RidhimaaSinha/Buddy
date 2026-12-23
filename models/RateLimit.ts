import mongoose, { Schema } from 'mongoose';

const RateLimitSchema = new Schema({
  _id: { type: String, required: true }, // userId: minutes
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, expires: 0 },
});

export const RateLimitModel =
  mongoose.models.RateLimit || mongoose.model('RateLimit', RateLimitSchema);

  /* 
  we want to limit the number of requests per user per minute
  */