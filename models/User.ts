
import mongoose, {Schema} from 'mongoose';

const userSchema = new Schema({
  email: { type: String, required: true, unique: true, lowercase: true , trim: true },
  passwordHash: { type: String, required: true },
  inputTokens: { type: Number, default: 0 },
  outputTokens: { type: Number, default: 0 },
},
{  timestamps: true,
});

export const UserModel = mongoose.models.User || mongoose.model('User', userSchema);