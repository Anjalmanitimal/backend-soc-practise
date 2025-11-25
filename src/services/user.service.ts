import { UserRepository } from "../repositories/user.repository";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";
import { User } from "../types/user.types";

export const UserService = {
  getAllUsers: (): User[] => {
    return UserRepository.findAll();
  },

  getUserById: (id: string): User | undefined => {
    return UserRepository.findById(id);
  },

  createUser: (data: CreateUserDto): User => {
    if (UserRepository.findById(data.id)) {
      throw new Error("User ID already exists");
    }
    if (UserRepository.findByEmail(data.email)) {
      throw new Error("Email already exists");
    }
    if (UserRepository.findByUsername(data.username)) {
      throw new Error("Username already exists");
    }

    return UserRepository.create(data);
  },

  updateUser: (id: string, data: UpdateUserDto): User => {
    const existing = UserRepository.findById(id);
    if (!existing) throw new Error("User not found");

    if (
      UserRepository.findByEmail(data.email) &&
      data.email !== existing.email
    ) {
      throw new Error("Email already exists");
    }

    if (
      UserRepository.findByUsername(data.username) &&
      data.username !== existing.username
    ) {
      throw new Error("Username already exists");
    }

    const updated: User = { ...existing, ...data };
    return UserRepository.update(id, updated);
  },

  deleteUser: (id: string): void => {
    const deleted = UserRepository.delete(id);
    if (!deleted) throw new Error("User not found");
  },
};
