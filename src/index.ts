import { Elysia } from "elysia";
import { auth } from "./lib/auth";
import { RestaurantController } from "./modules/restaurant";

const app = new Elysia()
  .mount(auth.handler)
  .use(RestaurantController)
  .get("/", () => "Hello Elysia")
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`
);

