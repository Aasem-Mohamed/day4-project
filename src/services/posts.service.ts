import Post from "../models/posts.model";
import { IPost } from "../types";
import APIError from "../utils/APIError";

class PostService {
    static async createPost(postData: IPost, userId: string) {
        const newPost = await Post.create({ ...postData, userId });
        return newPost.toObject();
    }

    static async getAllPosts(userId?: string) {
        const posts = await Post.find().populate('userId', 'name email').lean();

        return posts.map(post => {
            if (!post.userId) {
                return { ...post, isOwner: false };
            }
            const postOwnerId = (post.userId as any)._id?.toString() || (post.userId as any).toString();
            return {
                ...post,
                isOwner: userId ? postOwnerId === userId : false
            };
        });
    }

    static async getPostById(id: string, userId?: string) {
        const post = await Post.findById(id).populate('userId', 'name email').lean();

        if (!post) {
            return null;
        }

        const postOwnerId = (post.userId as any)._id?.toString() || (post.userId as any).toString();

        return {
            ...post,
            isOwner: userId ? postOwnerId === userId : false
        };
    }

    static async updatePostById(id: string, userId: string, data: Partial<IPost>) {
        const post = await Post.findById(id);

        if (!post) {
            return null; // Not found
        }

        if (post.userId.toString() !== userId) {
            throw new APIError("Forbidden", 403);
        }

        const updatedPost = await Post.findByIdAndUpdate(id, data, { new: true }).lean();
        return updatedPost;
    }

    static async deletePostById(id: string, userId: string) {
        const post = await Post.findById(id);

        if (!post) {
            return null; // Not found
        }

        if (post.userId.toString() !== userId) {
            throw new APIError("Forbidden", 403);
        }

        const deletedPost = await Post.findByIdAndDelete(id).lean();
        return deletedPost;
    }
}

export default PostService;
