import { z } from "zod";

// Source of truth for User
export const UserSchema = z.object({
  id: z.string(), // required
  username: z.string().min(3), // required
  email: z.email(), // required
  name: z.string().min(1), // required
  age: z.number().min(0).optional().nullable(), // optional
});

// Inferred TypeScript type
export type User = z.infer<typeof UserSchema>;

// Database-related type (if stored in DB)
export type UserDocument = User & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};
