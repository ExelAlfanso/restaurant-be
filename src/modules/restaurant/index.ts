import { Elysia } from "elysia";
import { RestaurantModel } from "./model";
import { RestaurantService } from "./service";

export const RestaurantController = new Elysia({ prefix: "/restaurants" })
  .use(RestaurantModel)
  .get("/", async () => {
    return await RestaurantService.getAll();
  })
  .get("/:id", async ({ params: { id }, set }) => {
    const restaurant = await RestaurantService.getById(id);
    if (!restaurant) {
      set.status = 404;
      return "Restaurant not found";
    }
    return restaurant;
  })
  .post("/", async ({ body }) => {
    return await RestaurantService.create(body);
  }, {
    body: "restaurant.create"
  })
  .put("/:id", async ({ params: { id }, body, set }) => {
    const updated = await RestaurantService.update(id, body);
    if (!updated) {
      set.status = 404;
      return "Restaurant not found";
    }
    return updated;
  }, {
    body: "restaurant.update"
  })
  .delete("/:id", async ({ params: { id }, set }) => {
    const success = await RestaurantService.delete(id);
    if (!success) {
      set.status = 404;
      return "Restaurant not found";
    }
    return { message: "Restaurant deleted successfully" };
  });


