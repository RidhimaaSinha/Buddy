
import mongoose, {Schema} from 'mongoose';

const chatSchema = new Schema({
    _id: { type: String, required: true },
    userId: { type: String, index: true },
    title: { type: String, default: "New Chat" },
    messages: {type: [Schema.Types.Mixed], default: []},
    },
    {timestamps: true}
)

export const ChatModel = mongoose.models.Chat || mongoose.model('Chat', chatSchema);