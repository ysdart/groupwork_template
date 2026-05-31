import { useEffect, useState } from "react";
import type { Todo } from "@repo/shared/schemas";
import { api } from "./api/client.js";

export const App = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    void (async () => {
      const { data } = await api.GET("/todos", {});
      if (data) setTodos(data);
    })();
  }, []);

  const onAdd = async () => {
    if (!title) return;
    const { data } = await api.POST("/todos", { body: { title } });
    if (data) {
      setTodos((prev) => [...prev, data]);
      setTitle("");
    }
  };

  return (
    <main className="mx-auto max-w-xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Sample Todos</h1>
      <div className="mb-4 flex gap-2">
        <input
          className="flex-1 rounded border px-3 py-2"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="new todo"
        />
        <button type="button" className="rounded bg-blue-600 px-4 py-2 text-white" onClick={onAdd}>
          Add
        </button>
      </div>
      <ul className="space-y-2">
        {todos.map((t) => (
          <li key={t.id} className="rounded border px-3 py-2">
            {t.title}
          </li>
        ))}
      </ul>
    </main>
  );
};
