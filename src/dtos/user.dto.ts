import { z } from "zod";
import { UserSchema } from "../types/user.types";

export const CreateUserDto = UserSchema.extend({});

export type CreateUserDto = z.infer<typeof CreateUserDto>;

export const UpdateUserDto = UserSchema.partial().extend({
  id: z.string().optional(),
});

export type UpdateUserDto = z.infer<typeof UpdateUserDto>;

export const UserResponseDto = z.object({
  id: z.string(),
  username: z.string(),
  email: z.email(),
  name: z.string(),
  age: z.number().nullable().optional(),
});

export type UserResponseDto = z.infer<typeof UserResponseDto>;
