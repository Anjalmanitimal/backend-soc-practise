import { z } from "zod";

export const UserSchema = z.object({
  id: z.string(),
  username: z.string().min(3),
  email: z.email(),
  name: z.string().min(1),
  age: z.number().min(0).optional().nullable(),
});

export type User = z.infer<typeof UserSchema>;

export type UserDocument = User & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};
