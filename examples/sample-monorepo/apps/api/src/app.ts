import { OpenAPIHono, createRoute, z } from "@hono/zod-openapi";
import { CreateTodoInputSchema, TodoSchema } from "@repo/shared/schemas";

export const createApp = () => {
  const app = new OpenAPIHono();

  const todos = new Map<string, z.infer<typeof TodoSchema>>();

  const listTodos = createRoute({
    method: "get",
    path: "/todos",
    responses: {
      200: {
        description: "List todos",
        content: { "application/json": { schema: z.array(TodoSchema) } },
      },
    },
  });

  const createTodo = createRoute({
    method: "post",
    path: "/todos",
    request: {
      body: { content: { "application/json": { schema: CreateTodoInputSchema } } },
    },
    responses: {
      201: {
        description: "Created",
        content: { "application/json": { schema: TodoSchema } },
      },
    },
  });

  app.openapi(listTodos, (c) => c.json([...todos.values()], 200));

  app.openapi(createTodo, (c) => {
    const { title } = c.req.valid("json");
    const todo = {
      id: crypto.randomUUID(),
      title,
      done: false,
      createdAt: new Date().toISOString(),
    };
    todos.set(todo.id, todo);
    return c.json(todo, 201);
  });

  app.doc("/doc", {
    openapi: "3.1.0",
    info: { title: "Sample API", version: "1.0.0" },
  });

  return app;
};
