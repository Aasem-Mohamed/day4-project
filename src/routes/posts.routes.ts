import { Router } from "express";
import PostsController from "../controllers/posts.controller";
import validateSchema from "../middlewares/validator";
import { createPostSchema, updatePostSchema } from "../schemas/posts";
import authMiddleware from "../middlewares/auth";

const router = Router();

// Apply auth middleware to all routes
router.use(authMiddleware);

// create a new post
router.post("/", validateSchema(createPostSchema), PostsController.createPost);

// get all posts
router.get("/", PostsController.getAllPosts);

// get post by id
router.get("/:id", PostsController.getPostById);

// update post by id
router.patch("/:id", validateSchema(updatePostSchema), PostsController.updatePostById);

// delete post by id
router.delete("/:id", PostsController.deletePostById);

export default router;
