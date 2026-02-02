import { z } from "zod";
import { IGenralSchema, Role } from "../types";


const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/;

export const signUpSchema: IGenralSchema = {
    body: z
        .object({
            name: z.string().min(3),
            password: z.string().regex(passwordRegex, "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one symbol"),
            email: z.string().email("Invalid email address"),
            repeatPassword: z.string().min(8, "Password must be at least 8 characters long"),
            age: z.number().min(18).max(100),
        })
        .refine((data) => data.password === data.repeatPassword, {
            path: ["repeatPassword"],
            message: "Passwords do not match",
        })

}

export const signInSchema: IGenralSchema = {
    body: z.object({
        email: z.string().email("Invalid email address"),
        password: z.string().regex(passwordRegex, "Password must be at least 8 characters long, contain at least one uppercase letter, one lowercase letter, one number, and one symbol"),
    })
}