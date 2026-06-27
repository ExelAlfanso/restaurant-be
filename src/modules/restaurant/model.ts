import { Elysia, t } from "elysia";

export const restaurantBody = t.Object({
  id: t.String(),
  name: t.String(),
  photos: t.Array(t.String()),
  categories: t.Array(t.String()),
  rating: t.Number(),
  priceRange: t.String(),
  isOpen: t.Boolean(),
  address: t.String(),
  description: t.String(),
});

export const updateRestaurantBody = t.Object({
  name: t.Optional(t.String()),
  photos: t.Optional(t.Array(t.String())),
  categories: t.Optional(t.Array(t.String())),
  rating: t.Optional(t.Number()),
  priceRange: t.Optional(t.String()),
  isOpen: t.Optional(t.Boolean()),
  address: t.Optional(t.String()),
  description: t.Optional(t.String()),
});

export type RestaurantBody = typeof restaurantBody.static;
export type UpdateRestaurantBody = typeof updateRestaurantBody.static;

export const RestaurantModel = new Elysia({ name: "Model.Restaurant" }).model({
  "restaurant.create": restaurantBody,
  "restaurant.update": updateRestaurantBody,
});
