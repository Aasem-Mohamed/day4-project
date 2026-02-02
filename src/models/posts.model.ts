import mongoose from 'mongoose';
import { IPostDocument } from '../types';

const postSchema = new mongoose.Schema<IPostDocument>({
    title: {
        type: String,
        required: true,
    },
    content: {
        type: String,
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'users',
        required: true,
    },
}, {
    timestamps: true,
});

const Post = mongoose.model<IPostDocument>("posts", postSchema);

export default Post;
