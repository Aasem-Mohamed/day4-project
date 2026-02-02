import { z } from "zod";
import { IGenralSchema } from "../types";

export const createPostSchema: IGenralSchema = {
    body: z.object({
        title: z.string().min(3, "Title must be at least 3 characters long"),
        content: z.string().min(10, "Content must be at least 10 characters long"),
    })
};

export const updatePostSchema: IGenralSchema = {
    body: z.object({
        title: z.string().min(3, "Title must be at least 3 characters long").optional(),
        content: z.string().min(10, "Content must be at least 10 characters long").optional(),
    }).refine(data => data.title || data.content, {
        message: "At least one field (title or content) must be provided for update"
    })
};
