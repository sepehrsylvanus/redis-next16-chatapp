import { treaty } from "@elysia/eden";
import type { App } from "../app/api/[[...slugs]]/route";

export const client = treaty<App>(
  "https://redis-next16-chatapp.vercel.app/",
).api;
