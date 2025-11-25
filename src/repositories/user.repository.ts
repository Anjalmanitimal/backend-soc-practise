import { User } from "../types/user.types";
import { CreateUserDto, UpdateUserDto } from "../dtos/user.dto";

export class UserRepository {
  // In-memory user storage (same as your original file)
  private users: User[] = [
    {
      id: "user1",
      username: "john_doe",
      email: "john@example.com",
      name: "John Doe",
      age: 30,
    },
    {
      id: "user2",
      username: "jane_smith",
      email: "jane@example.com",
      name: "Jane Smith",
      age: 25,
    },
  ];

  // CREATE user
  async createUser(data: CreateUserDto): Promise<User> {
    const newUser: User = {
      id: data.id,
      username: data.username,
      email: data.email,
      name: data.name,
      age: data.age || null,
    };

    this.users.push(newUser);
    return newUser;
  }

  // GET all users
  async getUsers(): Promise<User[]> {
    return this.users;
  }

  // GET one user
  async getUserById(id: string): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }

  // CHECK duplicate email/username/id
  async findByEmail(email: string): Promise<User | undefined> {
    return this.users.find((u) => u.email === email);
  }

  async findByUsername(username: string): Promise<User | undefined> {
    return this.users.find((u) => u.username === username);
  }

  async findById(id: string): Promise<User | undefined> {
    return this.users.find((u) => u.id === id);
  }

  // UPDATE user
  async updateUser(id: string, data: UpdateUserDto): Promise<User | undefined> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) return undefined;

    const updated: User = {
      ...this.users[index],
      ...data,
    };

    this.users[index] = updated;
    return updated;
  }

  // DELETE user
  async deleteUser(id: string): Promise<boolean> {
    const index = this.users.findIndex((u) => u.id === id);
    if (index === -1) return false;

    this.users.splice(index, 1);
    return true;
  }
}
