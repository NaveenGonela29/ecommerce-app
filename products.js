/* ============================================
   PRODUCT CATALOG
   Images use free placeholder image service (picsum/placehold)
   so the app works out of the box without any local assets.
   ============================================ */

const PRODUCTS = [
  { id: 1, name: "Wireless Bluetooth Headphones", category: "Electronics", price: 79.99, oldPrice: 99.99, rating: 4.5, reviews: 231, image: "https://placehold.co/500x500/6C5CE7/ffffff?text=Headphones", description: "Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and crystal-clear sound.", badge: "Sale" },
  { id: 2, name: "Smart Fitness Watch", category: "Electronics", price: 149.99, oldPrice: null, rating: 4.7, reviews: 512, image: "https://placehold.co/500x500/00B894/ffffff?text=Smart+Watch", description: "Track your heart rate, sleep, and workouts with this sleek smart fitness watch. Water-resistant and long battery life.", badge: "New" },
  { id: 3, name: "Portable Bluetooth Speaker", category: "Electronics", price: 45.5, oldPrice: 59.99, rating: 4.3, reviews: 178, image: "https://placehold.co/500x500/0984E3/ffffff?text=Speaker", description: "Compact and powerful portable speaker with deep bass and 12-hour playtime. Perfect for outdoor adventures.", badge: "Sale" },
  { id: 4, name: "4K Action Camera", category: "Electronics", price: 129.0, oldPrice: null, rating: 4.2, reviews: 89, image: "https://placehold.co/500x500/2D3436/ffffff?text=Action+Cam", description: "Capture stunning 4K footage with this waterproof action camera. Includes mounting kit and case.", badge: null },
  { id: 5, name: "Mechanical Gaming Keyboard", category: "Electronics", price: 89.99, oldPrice: null, rating: 4.6, reviews: 342, image: "https://placehold.co/500x500/636E72/ffffff?text=Keyboard", description: "RGB backlit mechanical keyboard with tactile switches, built for gaming and typing comfort.", badge: null },

  { id: 6, name: "Classic Denim Jacket", category: "Fashion", price: 59.99, oldPrice: 79.99, rating: 4.4, reviews: 156, image: "https://placehold.co/500x500/74B9FF/ffffff?text=Denim+Jacket", description: "A timeless denim jacket that pairs well with any outfit. Durable stitching and comfortable fit.", badge: "Sale" },
  { id: 7, name: "Running Sneakers", category: "Fashion", price: 69.99, oldPrice: null, rating: 4.5, reviews: 421, image: "https://placehold.co/500x500/D63031/ffffff?text=Sneakers", description: "Lightweight breathable running sneakers with cushioned soles for all-day comfort.", badge: "New" },
  { id: 8, name: "Leather Crossbody Bag", category: "Fashion", price: 45.0, oldPrice: null, rating: 4.1, reviews: 92, image: "https://placehold.co/500x500/FD79A8/ffffff?text=Bag", description: "Handcrafted genuine leather crossbody bag with adjustable strap and multiple compartments.", badge: null },
  { id: 9, name: "Wool Blend Scarf", category: "Fashion", price: 24.99, oldPrice: 34.99, rating: 4.0, reviews: 67, image: "https://placehold.co/500x500/A29BFE/ffffff?text=Scarf", description: "Soft wool blend scarf to keep you warm and stylish through the colder months.", badge: "Sale" },
  { id: 10, name: "Aviator Sunglasses", category: "Fashion", price: 34.5, oldPrice: null, rating: 4.3, reviews: 203, image: "https://placehold.co/500x500/2D3436/ffffff?text=Sunglasses", description: "Classic aviator sunglasses with UV400 protection and a durable metal frame.", badge: null },

  { id: 11, name: "Ceramic Coffee Mug Set", category: "Home", price: 22.99, oldPrice: null, rating: 4.6, reviews: 138, image: "https://placehold.co/500x500/E17055/ffffff?text=Mug+Set", description: "Set of 4 handcrafted ceramic mugs, microwave and dishwasher safe.", badge: null },
  { id: 12, name: "Aromatherapy Diffuser", category: "Home", price: 32.0, oldPrice: 39.99, rating: 4.4, reviews: 245, image: "https://placehold.co/500x500/00CEC9/ffffff?text=Diffuser", description: "Ultrasonic essential oil diffuser with 7 LED color modes and auto shut-off.", badge: "Sale" },
  { id: 13, name: "Cozy Throw Blanket", category: "Home", price: 28.5, oldPrice: null, rating: 4.7, reviews: 310, image: "https://placehold.co/500x500/FAB1A0/ffffff?text=Blanket", description: "Ultra-soft fleece throw blanket, perfect for movie nights and chilly evenings.", badge: "New" },
  { id: 14, name: "Modern Table Lamp", category: "Home", price: 41.99, oldPrice: null, rating: 4.2, reviews: 76, image: "https://placehold.co/500x500/FDCB6E/ffffff?text=Lamp", description: "Minimalist table lamp with warm LED lighting, ideal for bedside or desk use.", badge: null },
  { id: 15, name: "Non-Stick Cookware Set", category: "Home", price: 89.0, oldPrice: 119.99, rating: 4.5, reviews: 198, image: "https://placehold.co/500x500/636E72/ffffff?text=Cookware", description: "10-piece non-stick cookware set with heat-resistant handles, oven safe up to 350°F.", badge: "Sale" },

  { id: 16, name: "Yoga Mat Premium", category: "Sports", price: 29.99, oldPrice: null, rating: 4.6, reviews: 289, image: "https://placehold.co/500x500/55EFC4/ffffff?text=Yoga+Mat", description: "Extra thick non-slip yoga mat with carrying strap, perfect for home workouts.", badge: null },
  { id: 17, name: "Adjustable Dumbbell Set", category: "Sports", price: 149.99, oldPrice: 189.99, rating: 4.7, reviews: 156, image: "https://placehold.co/500x500/2D3436/ffffff?text=Dumbbells", description: "Space-saving adjustable dumbbells, 5-25 lbs per hand with quick-change dial.", badge: "Sale" },
  { id: 18, name: "Insulated Water Bottle", category: "Sports", price: 19.99, oldPrice: null, rating: 4.8, reviews: 512, image: "https://placehold.co/500x500/0984E3/ffffff?text=Water+Bottle", description: "Double-wall insulated stainless steel bottle keeps drinks cold 24hrs or hot 12hrs.", badge: "New" },
  { id: 19, name: "Resistance Bands Set", category: "Sports", price: 15.99, oldPrice: null, rating: 4.3, reviews: 143, image: "https://placehold.co/500x500/E17055/ffffff?text=Bands", description: "Set of 5 resistance bands with varying tension levels for strength training.", badge: null },
  { id: 20, name: "Camping Tent 4-Person", category: "Sports", price: 119.0, oldPrice: 149.99, rating: 4.4, reviews: 98, image: "https://placehold.co/500x500/00B894/ffffff?text=Tent", description: "Waterproof 4-person camping tent, easy setup in under 10 minutes.", badge: "Sale" },
];

const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];
