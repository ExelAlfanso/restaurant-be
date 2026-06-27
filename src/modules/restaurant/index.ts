import { Elysia } from "elysia";
import { RestaurantModel } from "./model";
import { RestaurantService } from "./service";

export const RestaurantController = new Elysia({ prefix: "/restaurants" })
  .use(RestaurantModel)
  .get("/", async () => {
    return await RestaurantService.getAll();
  })
  .get("/:id", async ({ params: { id }, error }) => {
    const restaurant = await RestaurantService.getById(id);
    if (!restaurant) return error(404, "Restaurant not found");
    return restaurant;
  })
  .post("/", async ({ body }) => {
    return await RestaurantService.create(body);
  }, {
    body: "restaurant.create"
  })
  .put("/:id", async ({ params: { id }, body, error }) => {
    const updated = await RestaurantService.update(id, body);
    if (!updated) return error(404, "Restaurant not found");
    return updated;
  }, {
    body: "restaurant.update"
  })
  .delete("/:id", async ({ params: { id }, error }) => {
    const success = await RestaurantService.delete(id);
    if (!success) return error(404, "Restaurant not found");
    return { message: "Restaurant deleted successfully" };
  });
