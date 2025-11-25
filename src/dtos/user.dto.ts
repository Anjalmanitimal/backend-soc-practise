import { z } from "zod";
import { UserSchema } from "../types/user.types";

// What client sends when creating a new user
export const CreateUserDto = UserSchema.extend({
  // if you want password later, add here
});

export type CreateUserDto = z.infer<typeof CreateUserDto>;

// What client sends when updating a user
export const UpdateUserDto = UserSchema.partial().extend({
  id: z.string().optional(), // id should not be changed by user
});

export type UpdateUserDto = z.infer<typeof UpdateUserDto>;

// What server responds with when sending user data
export const UserResponseDto = z.object({
  id: z.string(),
  username: z.string(),
  email: z.email(),
  name: z.string(),
  age: z.number().nullable().optional(),
});

export type UserResponseDto = z.infer<typeof UserResponseDto>;
