import { db } from "../../lib/db";
import { restaurants, reviews } from "../../lib/schema";
import { eq } from "drizzle-orm";
import type { RestaurantBody, UpdateRestaurantBody } from "./model";

export abstract class RestaurantService {
  static async getAll() {
    return await db.select().from(restaurants);
  }

  static async getById(id: string) {
    const restaurantList = await db
      .select()
      .from(restaurants)
      .where(eq(restaurants.id, id));
    
    if (restaurantList.length === 0) return null;

    const restaurantReviews = await db
      .select()
      .from(reviews)
      .where(eq(reviews.restaurantId, id));

    return { ...restaurantList[0], reviews: restaurantReviews };
  }

  static async create(data: RestaurantBody) {
    const result = await db.insert(restaurants).values(data).returning();
    return result[0];
  }

  static async update(id: string, data: UpdateRestaurantBody) {
    const result = await db
      .update(restaurants)
      .set(data)
      .where(eq(restaurants.id, id))
      .returning();
      
    if (result.length === 0) return null;
    return result[0];
  }

  static async delete(id: string) {
    // Need to delete reviews first due to FK constraint
    await db.delete(reviews).where(eq(reviews.restaurantId, id));
    const result = await db.delete(restaurants).where(eq(restaurants.id, id)).returning();
    
    if (result.length === 0) return false;
    return true;
  }
}
