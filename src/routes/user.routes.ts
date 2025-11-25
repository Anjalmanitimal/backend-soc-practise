import { Request, Response, Router } from "express";
import { UserController } from "../controllers/user.controller";
import { UserRepository } from "../repositories/user.repository";
import { UserService } from "../services/user.service";

// Create repository, service, and controller instances
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController();

const router: Router = Router();

// CRUD routes
router.get("/", userController.getUsers);
router.get("/:id", userController.getUserById);
router.post("/", userController.createUser);
router.put("/:id", userController.updateUser);
router.delete("/:id", userController.deleteUser);

export default router;
