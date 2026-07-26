import { treaty } from "@elysia/eden";
import type { App } from "../app/api/[[...slugs]]/route";

export const client = treaty<App>(
  process.env.NODE_ENV === "production"
    ? process.env.PRODUCTION_URL!
    : "http://localhost:3000",
).api;
