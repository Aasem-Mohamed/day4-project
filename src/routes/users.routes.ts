import { Router } from "express";
import UsersController from "../controllers/users.controller";
import validateSchema from "../middlewares/validator";
import { signUpSchema, signInSchema } from "../schemas/users";
import authMiddleware from "../middlewares/auth";
import authorize from "../middlewares/authorize";
import { Role } from "../types";

const router = Router();

// get all users
router.get("/", authMiddleware, authorize(Role.ADMIN), UsersController.getAllUsers);

// get with id
router.get("/:id", UsersController.getUserById);

// create a new user
router.post("/sign-up", validateSchema(signUpSchema), UsersController.signUp);

router.post("/sign-in", validateSchema(signInSchema), UsersController.signIn);

// update with id
router.patch("/:id", UsersController.updateUser);

// delete with id
router.delete("/:id", UsersController.deleteUser);

export default router;