
import type {UIMessage} from 'ai'
import {connectDB} from './mongodb'
import {ChatModel} from '../models/Chat'

    // Extracts the first user message from the messages array, 
    // retrieves its text content, and returns a truncated version of the text (
    // up to 30 characters) or a default title "New Chat" if no user message is found.
function makeTitle(messages: UIMessage[]) {
    const firstUser = messages.find((m)=> m.role === 'user');
    // Finds the first part of the user message that is of type 'text'.
    const text = firstUser?.parts.find((p)=> p.type==='text')
    const actualText= text && 'text' in text ? text.text : '';
    return actualText.slice(0, 30) || 'New Chat'
}

export async function saveChat({id, messages}:
    { id: string,
        messages: UIMessage[]
    }) {
        await connectDB();
        await ChatModel.findByIdAndUpdate(id, {
            $set: {messages},
            $setOnInsert: {title: makeTitle(messages)}
        },
        {upsert: true}
    );
    }
    
    /*  NOTE-
    The `upsert` option is set to true, which means that if a document with the 
     specified `id` does not exist, a new document will be created with the provided 
     `messages` and `title`. If a document with the specified `id` already exists,
     it will be updated with the new `messages`, and the `title` will remain unchanged.
    */ 
    