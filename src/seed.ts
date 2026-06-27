import { db } from "./lib/db";
import { restaurants, reviews } from "./lib/schema";

const restaurantsData = [
  {
    "id": "1",
    "name": "Very Long Name Restaurants Number 1 In Line",
    "photos": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Italian"
    ],
    "rating": 4,
    "priceRange": "$$$$",
    "isOpen": true,
    "address": "123 Main Street, Jakarta",
    "description": "An elegant Italian restaurant offering handmade pasta, wood-fired pizza, and an extensive wine collection in a warm, rustic ambiance."
  },
  {
    "id": "2",
    "name": "Restaurants 2",
    "photos": [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop"
    ],
    "categories": [
      "American"
    ],
    "rating": 4.5,
    "priceRange": "$",
    "isOpen": false,
    "address": "456 Oak Avenue, Jakarta",
    "description": "A classic American diner serving juicy burgers, crispy fries, and thick milkshakes in a retro-themed setting."
  },
  {
    "id": "3",
    "name": "Restaurants 3",
    "photos": [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Japanese"
    ],
    "rating": 4.5,
    "priceRange": "$",
    "isOpen": true,
    "address": "789 Sakura Lane, Jakarta",
    "description": "Authentic Japanese cuisine featuring fresh sushi, ramen, and seasonal kaiseki dishes prepared by master chefs."
  },
  {
    "id": "4",
    "name": "Restaurants 4",
    "photos": [
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Mexican"
    ],
    "rating": 3.5,
    "priceRange": "$$",
    "isOpen": true,
    "address": "321 Fiesta Road, Jakarta",
    "description": "Vibrant Mexican eatery with hand-pressed tortillas, sizzling fajitas, and margaritas made from fresh citrus."
  },
  {
    "id": "5",
    "name": "Restaurants 5",
    "photos": [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop"
    ],
    "categories": [
      "American"
    ],
    "rating": 3.5,
    "priceRange": "$",
    "isOpen": false,
    "address": "654 Liberty Blvd, Jakarta",
    "description": "Laid-back American grill specializing in smoked ribs, craft beers, and live music on weekend nights."
  },
  {
    "id": "6",
    "name": "Restaurants 6",
    "photos": [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Mexican"
    ],
    "rating": 4.5,
    "priceRange": "$$$",
    "isOpen": true,
    "address": "987 Pueblo Street, Jakarta",
    "description": "Upscale Mexican dining with mole sauces, ceviche, and mezcal cocktails in an artfully decorated space."
  },
  {
    "id": "7",
    "name": "Restaurants 7",
    "photos": [
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Italian"
    ],
    "rating": 4,
    "priceRange": "$$",
    "isOpen": true,
    "address": "147 Tuscany Drive, Jakarta",
    "description": "Cozy trattoria with stone-oven pizzas, fresh bruschetta, and homemade tiramisu in a candlelit setting."
  },
  {
    "id": "8",
    "name": "Restaurants 8",
    "photos": [
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Chinese"
    ],
    "rating": 3,
    "priceRange": "$$$$",
    "isOpen": true,
    "address": "258 Dragon Gate, Jakarta",
    "description": "Traditional Cantonese restaurant known for dim sum, Peking duck, and hand-pulled noodles."
  },
  {
    "id": "9",
    "name": "Very Long Name Restaurants Number 1 In Line (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Italian"
    ],
    "rating": 4,
    "priceRange": "$$$$",
    "isOpen": true,
    "address": "123 Main Street, Jakarta",
    "description": "An elegant Italian restaurant offering handmade pasta, wood-fired pizza, and an extensive wine collection in a warm, rustic ambiance."
  },
  {
    "id": "10",
    "name": "Restaurants 2 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop"
    ],
    "categories": [
      "American"
    ],
    "rating": 4.5,
    "priceRange": "$",
    "isOpen": false,
    "address": "456 Oak Avenue, Jakarta",
    "description": "A classic American diner serving juicy burgers, crispy fries, and thick milkshakes in a retro-themed setting."
  },
  {
    "id": "11",
    "name": "Restaurants 3 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Japanese"
    ],
    "rating": 4.5,
    "priceRange": "$",
    "isOpen": true,
    "address": "789 Sakura Lane, Jakarta",
    "description": "Authentic Japanese cuisine featuring fresh sushi, ramen, and seasonal kaiseki dishes prepared by master chefs."
  },
  {
    "id": "12",
    "name": "Restaurants 4 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Mexican"
    ],
    "rating": 3.5,
    "priceRange": "$$",
    "isOpen": true,
    "address": "321 Fiesta Road, Jakarta",
    "description": "Vibrant Mexican eatery with hand-pressed tortillas, sizzling fajitas, and margaritas made from fresh citrus."
  },
  {
    "id": "13",
    "name": "Restaurants 5 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop"
    ],
    "categories": [
      "American"
    ],
    "rating": 3.5,
    "priceRange": "$",
    "isOpen": false,
    "address": "654 Liberty Blvd, Jakarta",
    "description": "Laid-back American grill specializing in smoked ribs, craft beers, and live music on weekend nights."
  },
  {
    "id": "14",
    "name": "Restaurants 6 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Mexican"
    ],
    "rating": 4.5,
    "priceRange": "$$$",
    "isOpen": true,
    "address": "987 Pueblo Street, Jakarta",
    "description": "Upscale Mexican dining with mole sauces, ceviche, and mezcal cocktails in an artfully decorated space."
  },
  {
    "id": "15",
    "name": "Restaurants 7 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Italian"
    ],
    "rating": 4,
    "priceRange": "$$",
    "isOpen": true,
    "address": "147 Tuscany Drive, Jakarta",
    "description": "Cozy trattoria with stone-oven pizzas, fresh bruschetta, and homemade tiramisu in a candlelit setting."
  },
  {
    "id": "16",
    "name": "Restaurants 8 (Branch 2)",
    "photos": [
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Chinese"
    ],
    "rating": 3,
    "priceRange": "$$$$",
    "isOpen": true,
    "address": "258 Dragon Gate, Jakarta",
    "description": "Traditional Cantonese restaurant known for dim sum, Peking duck, and hand-pulled noodles."
  },
  {
    "id": "17",
    "name": "Very Long Name Restaurants Number 1 In Line (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Italian"
    ],
    "rating": 4,
    "priceRange": "$$$$",
    "isOpen": true,
    "address": "123 Main Street, Jakarta",
    "description": "An elegant Italian restaurant offering handmade pasta, wood-fired pizza, and an extensive wine collection in a warm, rustic ambiance."
  },
  {
    "id": "18",
    "name": "Restaurants 2 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&h=400&fit=crop"
    ],
    "categories": [
      "American"
    ],
    "rating": 4.5,
    "priceRange": "$",
    "isOpen": false,
    "address": "456 Oak Avenue, Jakarta",
    "description": "A classic American diner serving juicy burgers, crispy fries, and thick milkshakes in a retro-themed setting."
  },
  {
    "id": "19",
    "name": "Restaurants 3 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Japanese"
    ],
    "rating": 4.5,
    "priceRange": "$",
    "isOpen": true,
    "address": "789 Sakura Lane, Jakarta",
    "description": "Authentic Japanese cuisine featuring fresh sushi, ramen, and seasonal kaiseki dishes prepared by master chefs."
  },
  {
    "id": "20",
    "name": "Restaurants 4 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Mexican"
    ],
    "rating": 3.5,
    "priceRange": "$$",
    "isOpen": true,
    "address": "321 Fiesta Road, Jakarta",
    "description": "Vibrant Mexican eatery with hand-pressed tortillas, sizzling fajitas, and margaritas made from fresh citrus."
  },
  {
    "id": "21",
    "name": "Restaurants 5 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop"
    ],
    "categories": [
      "American"
    ],
    "rating": 3.5,
    "priceRange": "$",
    "isOpen": false,
    "address": "654 Liberty Blvd, Jakarta",
    "description": "Laid-back American grill specializing in smoked ribs, craft beers, and live music on weekend nights."
  },
  {
    "id": "22",
    "name": "Restaurants 6 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Mexican"
    ],
    "rating": 4.5,
    "priceRange": "$$$",
    "isOpen": true,
    "address": "987 Pueblo Street, Jakarta",
    "description": "Upscale Mexican dining with mole sauces, ceviche, and mezcal cocktails in an artfully decorated space."
  },
  {
    "id": "23",
    "name": "Restaurants 7 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Italian"
    ],
    "rating": 4,
    "priceRange": "$$",
    "isOpen": true,
    "address": "147 Tuscany Drive, Jakarta",
    "description": "Cozy trattoria with stone-oven pizzas, fresh bruschetta, and homemade tiramisu in a candlelit setting."
  },
  {
    "id": "24",
    "name": "Restaurants 8 (Branch 3)",
    "photos": [
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&h=400&fit=crop"
    ],
    "categories": [
      "Chinese"
    ],
    "rating": 3,
    "priceRange": "$$$$",
    "isOpen": true,
    "address": "258 Dragon Gate, Jakarta",
    "description": "Traditional Cantonese restaurant known for dim sum, Peking duck, and hand-pulled noodles."
  }
];

const reviewsData = [
  {
    "id": "r1-1",
    "restaurantId": "1",
    "name": "Sarah Johnson",
    "image": "https://i.pravatar.cc/150?u=sarah",
    "rating": 5,
    "text": "Absolutely stunning pasta! The carbonara was creamy and perfectly seasoned. The atmosphere transported me straight to Rome. Will definitely be coming back."
  },
  {
    "id": "r1-2",
    "restaurantId": "1",
    "name": "Michael Chen",
    "image": "https://i.pravatar.cc/150?u=michael",
    "rating": 4,
    "text": "Great Italian food with generous portions. The wine list is impressive. Service was a bit slow on a busy Friday night but the food made up for it."
  },
  {
    "id": "r1-3",
    "restaurantId": "1",
    "name": "Emily Davis",
    "image": "https://i.pravatar.cc/150?u=emily",
    "rating": 3,
    "text": "Good food but a bit pricey for what you get. The tiramisu was the highlight of the meal. Nice decor and ambiance though."
  },
  {
    "id": "r2-1",
    "restaurantId": "2",
    "name": "James Wilson",
    "image": "https://i.pravatar.cc/150?u=james",
    "rating": 5,
    "text": "Best burgers in town, hands down! The classic cheeseburger with their secret sauce is incredible. Great value for money too."
  },
  {
    "id": "r2-2",
    "restaurantId": "2",
    "name": "Lisa Park",
    "image": "https://i.pravatar.cc/150?u=lisa",
    "rating": 4,
    "text": "Love the retro vibe and the milkshakes are to die for. The onion rings are perfectly crispy. A fun place for a casual meal."
  },
  {
    "id": "r2-3",
    "restaurantId": "2",
    "name": "David Brown",
    "image": "https://i.pravatar.cc/150?u=david",
    "rating": 4,
    "text": "Solid diner food that never disappoints. The breakfast menu is fantastic. Love their all-day breakfast option."
  },
  {
    "id": "r3-1",
    "restaurantId": "3",
    "name": "Yuki Tanaka",
    "image": "https://i.pravatar.cc/150?u=yuki",
    "rating": 5,
    "text": "The freshest sushi I have had outside of Japan. The omakase experience is worth every penny. The chef really knows his craft."
  },
  {
    "id": "r3-2",
    "restaurantId": "3",
    "name": "Alex Rivera",
    "image": "https://i.pravatar.cc/150?u=alex",
    "rating": 4,
    "text": "Excellent ramen with rich, flavorful broth. The gyoza are crispy on the outside and juicy inside. Very authentic Japanese flavors."
  },
  {
    "id": "r3-3",
    "restaurantId": "3",
    "name": "Hannah Kim",
    "image": "https://i.pravatar.cc/150?u=hannah",
    "rating": 5,
    "text": "A hidden gem! The seasonal kaiseki menu is a work of art. Each dish is beautifully presented and tastes even better than it looks."
  },
  {
    "id": "r4-1",
    "restaurantId": "4",
    "name": "Carlos Martinez",
    "image": "https://i.pravatar.cc/150?u=carlos",
    "rating": 4,
    "text": "Authentic Mexican flavors that remind me of home. The mole sauce is complex and delicious. Great margaritas too."
  },
  {
    "id": "r4-2",
    "restaurantId": "4",
    "name": "Jessica Lee",
    "image": "https://i.pravatar.cc/150?u=jessica",
    "rating": 3,
    "text": "Good Mexican food but could use a bit more spice. The guacamole is freshly made and the chips are warm. Nice casual atmosphere."
  },
  {
    "id": "r4-3",
    "restaurantId": "4",
    "name": "Ryan Thompson",
    "image": "https://i.pravatar.cc/150?u=ryan",
    "rating": 4,
    "text": "The tacos al pastor are phenomenal. Love the vibrant decor and the friendly staff. Tuesday taco specials are a great deal."
  },
  {
    "id": "r5-1",
    "restaurantId": "5",
    "name": "Amanda Foster",
    "image": "https://i.pravatar.cc/150?u=amanda",
    "rating": 3,
    "text": "Decent BBQ with some standout items. The smoked brisket was tender and flavorful. The coleslaw could use some improvement."
  },
  {
    "id": "r5-2",
    "restaurantId": "5",
    "name": "Tom Garcia",
    "image": "https://i.pravatar.cc/150?u=tom",
    "rating": 4,
    "text": "Great place for a casual night out. The craft beer selection pairs perfectly with the ribs. Live music on Saturdays is a bonus."
  },
  {
    "id": "r5-3",
    "restaurantId": "5",
    "name": "Nicole Adams",
    "image": "https://i.pravatar.cc/150?u=nicole",
    "rating": 3,
    "text": "Food is good but nothing extraordinary. The portions are generous and prices are fair. Nice outdoor seating area."
  },
  {
    "id": "r6-1",
    "restaurantId": "6",
    "name": "Roberto Mendez",
    "image": "https://i.pravatar.cc/150?u=roberto",
    "rating": 5,
    "text": "Elevated Mexican cuisine at its finest. The mole negro took three days to prepare and you can taste the dedication. The mezcal cocktails are expertly crafted."
  },
  {
    "id": "r6-2",
    "restaurantId": "6",
    "name": "Sophia Wang",
    "image": "https://i.pravatar.cc/150?u=sophia",
    "rating": 4,
    "text": "Beautiful presentation and creative dishes. The ceviche was refreshing and perfectly balanced. A bit on the pricey side but worth it for special occasions."
  },
  {
    "id": "r6-3",
    "restaurantId": "6",
    "name": "Mark Taylor",
    "image": "https://i.pravatar.cc/150?u=mark",
    "rating": 5,
    "text": "The tasting menu was an incredible journey through Mexican regional cuisines. Every course was a surprise. The staff is knowledgeable and attentive."
  },
  {
    "id": "r7-1",
    "restaurantId": "7",
    "name": "Isabella Romano",
    "image": "https://i.pravatar.cc/150?u=isabella",
    "rating": 4,
    "text": "Charming little trattoria with authentic flavors. The margherita pizza with fresh mozzarella is simply perfect. Love the candlelit atmosphere."
  },
  {
    "id": "r7-2",
    "restaurantId": "7",
    "name": "Kevin Nguyen",
    "image": "https://i.pravatar.cc/150?u=kevin",
    "rating": 4,
    "text": "Solid Italian comfort food. The bruschetta is loaded with fresh tomatoes and basil. Homemade pasta is always the right choice here."
  },
  {
    "id": "r7-3",
    "restaurantId": "7",
    "name": "Rachel Hughes",
    "image": "https://i.pravatar.cc/150?u=rachel",
    "rating": 4,
    "text": "A wonderful neighborhood spot. The risotto is creamy and perfectly cooked. Great date night destination with reasonable prices."
  },
  {
    "id": "r8-1",
    "restaurantId": "8",
    "name": "William Chang",
    "image": "https://i.pravatar.cc/150?u=william",
    "rating": 3,
    "text": "Authentic Cantonese dim sum that is hit or miss. The har gow and siu mai are excellent, but some dishes felt underwhelming. Service could be more attentive."
  },
  {
    "id": "r8-2",
    "restaurantId": "8",
    "name": "Diana Patel",
    "image": "https://i.pravatar.cc/150?u=diana",
    "rating": 3,
    "text": "The Peking duck is the star of the menu. Other dishes are average for the price point. The restaurant could use a refresh on the decor."
  },
  {
    "id": "r8-3",
    "restaurantId": "8",
    "name": "Chris Anderson",
    "image": "https://i.pravatar.cc/150?u=chris",
    "rating": 3,
    "text": "Good traditional Chinese food but nothing that blows you away. The hand-pulled noodles are impressive to watch being made. Decent for a group dinner."
  }
];

async function seed() {
  console.log("Seeding started...");
  
  // Clear existing data (optional, but good for idempotency)
  await db.delete(reviews);
  await db.delete(restaurants);
  
  // Insert restaurants
  await db.insert(restaurants).values(restaurantsData);
  console.log(`Inserted ${restaurantsData.length} restaurants.`);
  
  // Insert reviews
  await db.insert(reviews).values(reviewsData);
  console.log(`Inserted ${reviewsData.length} reviews.`);
  
  console.log("Seeding completed!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Error seeding:", err);
  process.exit(1);
});
