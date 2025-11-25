import {
  CreateUserDto,
  UpdateUserDto,
  UserResponseDto,
} from "../dtos/user.dto";
import { UserRepository } from "../repositories/user.repository";

export class UserService {
  constructor(private userRepository: UserRepository) {}

  // CREATE USER
  async createUser(userData: CreateUserDto): Promise<UserResponseDto> {
    const existingId = await this.userRepository.findById(userData.id);
    if (existingId) throw new Error("User ID already exists");

    const existingEmail = await this.userRepository.findByEmail(userData.email);
    if (existingEmail) throw new Error("Email already exists");

    const existingUsername = await this.userRepository.findByUsername(
      userData.username
    );
    if (existingUsername) throw new Error("Username already exists");

    // Create user
    const newUser = await this.userRepository.createUser(userData);

    const response: UserResponseDto = {
      id: newUser.id,
      username: newUser.username,
      email: newUser.email,
      name: newUser.name,
      age: newUser.age ?? null,
    };

    return response;
  }

  // GET all users
  async getAllUsers(): Promise<UserResponseDto[]> {
    const users = await this.userRepository.getUsers();

    return users.map((u) => ({
      id: u.id,
      username: u.username,
      email: u.email,
      name: u.name,
      age: u.age ?? null,
    }));
  }

  // GET user by ID
  async getUserById(id: string): Promise<UserResponseDto> {
    const user = await this.userRepository.getUserById(id);
    if (!user) throw new Error("User not found");

    return {
      id: user.id,
      username: user.username,
      email: user.email,
      name: user.name,
      age: user.age ?? null,
    };
  }

  // UPDATE user
  async updateUser(id: string, data: UpdateUserDto): Promise<UserResponseDto> {
    const existingUser = await this.userRepository.getUserById(id);
    if (!existingUser) throw new Error("User not found");

    if (data.email) {
      const emailUser = await this.userRepository.findByEmail(data.email);
      if (emailUser && emailUser.id !== id)
        throw new Error("Email already exists");
    }

    if (data.username) {
      const usernameUser = await this.userRepository.findByUsername(
        data.username
      );
      if (usernameUser && usernameUser.id !== id)
        throw new Error("Username already exists");
    }

    const updatedUser = await this.userRepository.updateUser(id, data);
    if (!updatedUser) throw new Error("Update failed");

    return {
      id: updatedUser.id,
      username: updatedUser.username,
      email: updatedUser.email,
      name: updatedUser.name,
      age: updatedUser.age ?? null,
    };
  }

  // DELETE user
  async deleteUser(id: string): Promise<boolean> {
    const deleted = await this.userRepository.deleteUser(id);
    if (!deleted) throw new Error("User not found");
    return true;
  }
}
