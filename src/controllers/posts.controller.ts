import { Request, Response, NextFunction } from "express";
import PostService from "../services/posts.service";
import { IParamsWithId, IAuthRequest } from "../types";
import APIError from "../utils/APIError";

class PostsController {
    static async createPost(req: IAuthRequest, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.userId; // Auth middleware guarantees this
            const newPost = await PostService.createPost(req.body, userId);
            return res.status(201).json({ message: "Post created successfully", data: newPost });
        } catch (error) {
            next(error);
        }
    }

    static async getAllPosts(req: IAuthRequest, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.userId;
            const posts = await PostService.getAllPosts(userId);
            return res.status(200).json({ message: "Posts fetched successfully", data: posts });
        } catch (error) {
            next(error);
        }
    }

    static async getPostById(req: IAuthRequest, res: Response, next: NextFunction) {
        try {
            const userId = req.user?.userId;
            const post = await PostService.getPostById(req.params.id as string, userId);

            if (!post) {
                return res.status(404).json({ message: "Post not found" });
            }

            return res.status(200).json({ message: "Post fetched successfully", data: post });
        } catch (error) {
            next(error);
        }
    }

    static async updatePostById(req: IAuthRequest, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.userId;
            const post = await PostService.updatePostById(req.params.id as string, userId, req.body);

            if (!post) {
                // If service returns null (not found), but we might have thrown 403 if found but not owner
                // Service logic: null -> not found. throw -> forbidden.
                return res.status(404).json({ message: "Post not found" });
            }

            return res.status(200).json({ message: "Post updated successfully", data: post });
        } catch (error) {
            next(error);
        }
    }

    static async deletePostById(req: IAuthRequest, res: Response, next: NextFunction) {
        try {
            const userId = req.user!.userId;
            const post = await PostService.deletePostById(req.params.id as string, userId);

            if (!post) {
                return res.status(404).json({ message: "Post not found" });
            }

            return res.status(200).json({ message: "Post deleted successfully", data: post });
        } catch (error) {
            next(error);
        }
    }
}

export default PostsController;
