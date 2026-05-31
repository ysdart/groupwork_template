import { z } from "zod";

export const TodoSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(1).max(120),
  done: z.boolean(),
  createdAt: z.string().datetime(),
});

export type Todo = z.infer<typeof TodoSchema>;

export const CreateTodoInputSchema = TodoSchema.pick({ title: true });
export type CreateTodoInput = z.infer<typeof CreateTodoInputSchema>;
