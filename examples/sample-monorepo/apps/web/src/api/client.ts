import createClient from "openapi-fetch";
import type { paths } from "./schema.gen.js";

const baseUrl = import.meta.env.VITE_API_BASE ?? "/api";

export const api = createClient<paths>({ baseUrl });
