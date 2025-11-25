import { Request, Response } from "express";
import { z } from "zod";
import { UserRepository } from "../repositories/user.repository";

import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";
import { UserService } from "../services/user.service";

const userRepository = new UserRepository();
const userService = new UserService(userRepository);

export class UserController {
  // CREATE USER
  createUser = async (req: Request, res: Response) => {
    try {
      const validation = CreateUserDto.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ errors: validation.error });
      }

      const newUser = await userService.createUser(validation.data);
      return res.status(201).json(newUser);
    } catch (error: any) {
      return res
        .status(400)
        .json({ error: error.message ?? "Something went wrong" });
    }
  };

  // GET ALL USERS
  getUsers = async (req: Request, res: Response) => {
    try {
      const users = await userService.getAllUsers();
      return res.status(200).json(users);
    } catch (error: any) {
      return res.status(500).json({ error: "Failed to fetch users" });
    }
  };

  // GET SINGLE USER
  getUserById = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const user = await userService.getUserById(id);
      return res.status(200).json(user);
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  };

  // UPDATE USER
  updateUser = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      const validation = UpdateUserDto.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ errors: validation.error });
      }

      const updatedUser = await userService.updateUser(id, validation.data);
      return res.status(200).json(updatedUser);
    } catch (error: any) {
      return res.status(400).json({ error: error.message });
    }
  };

  // DELETE USER
  deleteUser = async (req: Request, res: Response) => {
    try {
      const id = req.params.id;
      await userService.deleteUser(id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(404).json({ error: error.message });
    }
  };
}
