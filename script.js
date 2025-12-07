const recipes = [
    {
        name: "Vegetable Curry",
        description: "Hearty vegetarian curry with coconut milk",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Asian",
        rating: 4.6,
        reviews: 289,
        prepTime: 20,
        cookTime: 30,
        servings: "4 people",
        ingredients: [
            "2 potatoes, cubed",
            "1 cauliflower, florets",
            "2 carrots, sliced",
            "1 can chickpeas",
            "400ml coconut milk",
            "3 tablespoons curry powder",
            "1 onion, diced",
            "3 cloves garlic, minced",
            "Fresh spinach"
        ],
        instructions: [
            "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
            "Add potatoes and carrots, cook for 5 minutes.",
            "Pour in coconut milk and 1 cup water. Bring to simmer.",
            "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
            "Stir in fresh spinach and cook until wilted."
        ],
        nutrition: {
            calories: { value: "380 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "14g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "48g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "16g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "12g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "480mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Add vegetables in order of cooking time needed",
            "Adjust curry powder amount to taste",
            "Use full-fat coconut milk for creamier curry",
            "Add protein like tofu or paneer if desired"
        ]
    },
    {
        name: "Mediterranean Pasta",
        description: "Fresh pasta with tomatoes, olives, and feta cheese",
        image: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Italian",
        rating: 4.8,
        reviews: 421,
        prepTime: 15,
        cookTime: 20,
        servings: "3 people",
        ingredients: [
            "300g pasta",
            "2 cups cherry tomatoes",
            "1 cup olives",
            "200g feta cheese",
            "3 cloves garlic",
            "Fresh basil",
            "Olive oil",
            "Salt and pepper"
        ],
        instructions: [
            "Cook pasta according to package instructions. Reserve 1 cup pasta water.",
            "In a large pan, heat olive oil and sauté garlic until fragrant.",
            "Add cherry tomatoes and cook until they start to burst, about 5 minutes.",
            "Add olives and cooked pasta. Toss with reserved pasta water.",
            "Top with crumbled feta cheese and fresh basil. Serve immediately."
        ],
        nutrition: {
            calories: { value: "520 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "18g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "65g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "22g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "5g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "680mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Use high-quality olive oil for best flavor",
            "Don't overcook the tomatoes",
            "Add pasta water gradually for perfect consistency",
            "Fresh basil is essential for authentic taste"
        ]
    },
    {
        name: "Thai Green Curry",
        description: "Spicy and aromatic Thai curry with vegetables",
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Thai",
        rating: 4.7,
        reviews: 356,
        prepTime: 25,
        cookTime: 25,
        servings: "4 people",
        ingredients: [
            "3 tbsp green curry paste",
            "400ml coconut milk",
            "2 bell peppers, sliced",
            "200g bamboo shoots",
            "1 eggplant, cubed",
            "Thai basil leaves",
            "2 tbsp fish sauce",
            "1 tbsp palm sugar"
        ],
        instructions: [
            "Heat 2 tablespoons of coconut cream in a wok. Add curry paste and fry for 2 minutes.",
            "Pour in remaining coconut milk and bring to a simmer.",
            "Add eggplant and bamboo shoots, cook for 10 minutes.",
            "Add bell peppers, fish sauce, and palm sugar. Cook for 5 minutes.",
            "Stir in Thai basil leaves just before serving."
        ],
        nutrition: {
            calories: { value: "310 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "8g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "28g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "20g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "7g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "890mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Adjust spice level with curry paste amount",
            "Thai basil is different from regular basil",
            "Serve with jasmine rice",
            "Can add chicken or shrimp for protein"
        ]
    },
    {
        name: "Mushroom Risotto",
        description: "Creamy Italian rice with mixed mushrooms",
        image: "https://images.unsplash.com/photo-1476124369491-f117873fa8e4?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Italian",
        rating: 4.9,
        reviews: 512,
        prepTime: 15,
        cookTime: 35,
        servings: "4 people",
        ingredients: [
            "300g arborio rice",
            "400g mixed mushrooms",
            "1 liter vegetable stock",
            "100ml white wine",
            "1 onion, finely diced",
            "50g parmesan cheese",
            "2 tbsp butter",
            "Fresh parsley"
        ],
        instructions: [
            "Heat stock in a pot and keep warm. Sauté mushrooms separately and set aside.",
            "In a large pan, sauté onion until soft. Add rice and toast for 2 minutes.",
            "Add white wine and stir until absorbed.",
            "Add stock one ladle at a time, stirring constantly, until rice is creamy and cooked (about 20 minutes).",
            "Stir in mushrooms, butter, and parmesan. Garnish with parsley."
        ],
        nutrition: {
            calories: { value: "420 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "12g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "68g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "11g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "3g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "720mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Stir constantly for creamiest texture",
            "Use warm stock for even cooking",
            "Don't rush - proper risotto takes time",
            "Finish with cold butter for glossy texture"
        ]
    },
    {
        name: "Beef Tacos",
        description: "Seasoned beef tacos with fresh toppings",
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Mexican",
        rating: 4.5,
        reviews: 678,
        prepTime: 15,
        cookTime: 15,
        servings: "6 people",
        ingredients: [
            "500g ground beef",
            "12 taco shells",
            "2 tbsp taco seasoning",
            "1 lettuce, shredded",
            "2 tomatoes, diced",
            "200g cheddar cheese",
            "Sour cream",
            "Salsa"
        ],
        instructions: [
            "Cook ground beef in a pan until browned, breaking it up as it cooks.",
            "Add taco seasoning and a splash of water. Simmer for 5 minutes.",
            "Warm taco shells according to package instructions.",
            "Fill shells with seasoned beef.",
            "Top with lettuce, tomatoes, cheese, sour cream, and salsa."
        ],
        nutrition: {
            calories: { value: "450 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "28g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "32g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "24g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "4g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "820mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Season beef generously",
            "Warm shells for better texture",
            "Prep all toppings before cooking",
            "Add jalapeños for extra heat"
        ]
    },
    {
        name: "Chicken Stir Fry",
        description: "Quick Asian-style chicken with crispy vegetables",
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Asian",
        rating: 4.4,
        reviews: 234,
        prepTime: 20,
        cookTime: 15,
        servings: "4 people",
        ingredients: [
            "500g chicken breast, sliced",
            "2 bell peppers, sliced",
            "1 broccoli, florets",
            "2 carrots, julienned",
            "3 tbsp soy sauce",
            "2 tbsp oyster sauce",
            "1 tbsp sesame oil",
            "2 cloves garlic, minced",
            "Ginger, grated"
        ],
        instructions: [
            "Heat oil in a wok over high heat. Stir-fry chicken until cooked through. Remove and set aside.",
            "Add more oil if needed. Stir-fry garlic and ginger for 30 seconds.",
            "Add carrots and broccoli, stir-fry for 3 minutes.",
            "Add bell peppers and cook for 2 more minutes.",
            "Return chicken to wok, add sauces, and toss everything together. Serve immediately."
        ],
        nutrition: {
            calories: { value: "320 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "35g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "18g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "12g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "5g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "920mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "High heat is essential for stir-frying",
            "Cut all ingredients before starting",
            "Don't overcrowd the wok",
            "Work quickly to keep vegetables crisp"
        ]
    },
    {
        name: "Greek Salad",
        description: "Fresh Mediterranean salad with feta and olives",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Greek",
        rating: 4.3,
        reviews: 189,
        prepTime: 15,
        cookTime: 0,
        servings: "4 people",
        ingredients: [
            "4 tomatoes, cut in wedges",
            "1 cucumber, sliced",
            "1 red onion, sliced",
            "200g feta cheese",
            "1 cup Kalamata olives",
            "4 tbsp olive oil",
            "2 tbsp red wine vinegar",
            "Oregano"
        ],
        instructions: [
            "Cut tomatoes into wedges and cucumber into thick slices.",
            "Slice red onion thinly and add to a large bowl.",
            "Add olives and chunks of feta cheese.",
            "Drizzle with olive oil and red wine vinegar.",
            "Sprinkle with oregano, salt, and pepper. Toss gently and serve."
        ],
        nutrition: {
            calories: { value: "280 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "10g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "15g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "20g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "4g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "780mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Use ripe tomatoes for best flavor",
            "Quality olive oil makes a difference",
            "Let salad sit 10 minutes before serving",
            "Traditional Greek salad has no lettuce"
        ]
    },
    {
        name: "Pad Thai",
        description: "Classic Thai noodles with peanuts and lime",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Thai",
        rating: 4.8,
        reviews: 445,
        prepTime: 30,
        cookTime: 15,
        servings: "4 people",
        ingredients: [
            "200g rice noodles",
            "200g shrimp or tofu",
            "2 eggs",
            "3 tbsp tamarind paste",
            "2 tbsp fish sauce",
            "Bean sprouts",
            "Peanuts, crushed",
            "Lime wedges",
            "Green onions"
        ],
        instructions: [
            "Soak rice noodles in warm water for 20 minutes, then drain.",
            "Heat oil in a wok. Scramble eggs and set aside.",
            "Stir-fry shrimp or tofu until cooked. Add noodles.",
            "Add tamarind paste, fish sauce, and palm sugar. Toss well.",
            "Add bean sprouts, eggs, and half the peanuts. Serve with lime wedges and remaining peanuts."
        ],
        nutrition: {
            calories: { value: "480 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "24g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "58g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "18g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "3g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "1120mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Don't oversoak noodles",
            "Have all ingredients ready before cooking",
            "High heat is key for authentic flavor",
            "Adjust tamarind for desired sourness"
        ]
    },
    {
        name: "Margherita Pizza",
        description: "Classic Italian pizza with fresh mozzarella and basil",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Italian",
        rating: 4.9,
        reviews: 892,
        prepTime: 90,
        cookTime: 15,
        servings: "2 people",
        ingredients: [
            "Pizza dough",
            "200g tomato sauce",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "Olive oil",
            "Salt",
            "Garlic powder"
        ],
        instructions: [
            "Preheat oven to 250°C (480°F) with pizza stone if available.",
            "Roll out pizza dough on a floured surface to desired thickness.",
            "Spread tomato sauce evenly, leaving a border for crust.",
            "Tear mozzarella and distribute over sauce. Drizzle with olive oil.",
            "Bake for 12-15 minutes until crust is golden and cheese is bubbly. Top with fresh basil."
        ],
        nutrition: {
            calories: { value: "680 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "28g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "78g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "28g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "4g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "1240mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Very hot oven is crucial",
            "Use fresh mozzarella, not shredded",
            "Don't overload with toppings",
            "Add basil after baking for best flavor"
        ]
    },
    {
        name: "Salmon Teriyaki",
        description: "Glazed salmon with sweet teriyaki sauce",
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Japanese",
        rating: 4.7,
        reviews: 367,
        prepTime: 10,
        cookTime: 20,
        servings: "4 people",
        ingredients: [
            "4 salmon fillets",
            "4 tbsp soy sauce",
            "3 tbsp mirin",
            "2 tbsp honey",
            "1 tbsp rice vinegar",
            "Sesame seeds",
            "Green onions",
            "Ginger, grated"
        ],
        instructions: [
            "Mix soy sauce, mirin, honey, rice vinegar, and grated ginger to make teriyaki sauce.",
            "Heat oil in a pan over medium-high heat. Cook salmon skin-side down for 5 minutes.",
            "Flip salmon and cook for another 3 minutes.",
            "Pour teriyaki sauce over salmon and let it glaze for 2-3 minutes.",
            "Garnish with sesame seeds and sliced green onions. Serve with rice."
        ],
        nutrition: {
            calories: { value: "340 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "32g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "18g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "15g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "0g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "980mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Don't overcook salmon - it should be slightly pink inside",
            "Let sauce thicken naturally",
            "Quality salmon makes a big difference",
            "Serve immediately for best texture"
        ]
    },
    {
        name: "Chicken Parmesan",
        description: "Breaded chicken with marinara and melted cheese",
        image: "https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Italian",
        rating: 4.8,
        reviews: 523,
        prepTime: 25,
        cookTime: 30,
        servings: "4 people",
        ingredients: [
            "4 chicken breasts",
            "1 cup breadcrumbs",
            "2 cups marinara sauce",
            "200g mozzarella cheese",
            "50g parmesan cheese",
            "2 eggs, beaten",
            "Italian seasoning",
            "Fresh basil"
        ],
        instructions: [
            "Pound chicken to even thickness. Season with salt and pepper.",
            "Dip chicken in beaten eggs, then coat with breadcrumbs mixed with Italian seasoning.",
            "Pan-fry chicken in oil until golden on both sides, about 4 minutes per side.",
            "Place chicken in baking dish, top with marinara sauce and cheeses.",
            "Bake at 400°F (200°C) for 15-20 minutes until cheese is melted and bubbly. Garnish with basil."
        ],
        nutrition: {
            calories: { value: "520 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "45g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "32g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "22g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "3g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "1050mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Pound chicken for even cooking",
            "Use panko for extra crispy coating",
            "Don't skip the pan-frying step",
            "Serve over pasta for a complete meal"
        ]
    },
    {
        name: "Shrimp Scampi",
        description: "Garlic butter shrimp with white wine and lemon",
        image: "https://images.unsplash.com/photo-1633504581786-316c8002b1b9?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Italian",
        rating: 4.7,
        reviews: 412,
        prepTime: 10,
        cookTime: 15,
        servings: "4 people",
        ingredients: [
            "500g large shrimp, peeled",
            "6 cloves garlic, minced",
            "100ml white wine",
            "4 tbsp butter",
            "2 tbsp olive oil",
            "1 lemon, juiced",
            "Fresh parsley",
            "Red pepper flakes"
        ],
        instructions: [
            "Heat olive oil in a large pan over medium-high heat.",
            "Add shrimp and cook for 1-2 minutes per side until pink. Remove and set aside.",
            "Add butter and garlic to the pan. Sauté for 1 minute until fragrant.",
            "Pour in white wine and lemon juice. Simmer for 2-3 minutes.",
            "Return shrimp to pan, toss with sauce. Garnish with parsley and red pepper flakes."
        ],
        nutrition: {
            calories: { value: "280 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "28g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "6g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "16g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "0g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "680mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Don't overcook shrimp - they cook very quickly",
            "Use fresh garlic for best flavor",
            "Serve over pasta or with crusty bread",
            "Quality white wine makes a difference"
        ]
    },
    {
        name: "BBQ Pulled Pork",
        description: "Slow-cooked tender pork with smoky BBQ sauce",
        image: "https://images.unsplash.com/photo-1529042410759-befb1204b468?w=800&q=80",
        difficulty: "Medium",
        cuisine: "American",
        rating: 4.9,
        reviews: 678,
        prepTime: 30,
        cookTime: 240,
        servings: "8 people",
        ingredients: [
            "2kg pork shoulder",
            "2 cups BBQ sauce",
            "1 cup apple cider vinegar",
            "2 tbsp brown sugar",
            "2 tbsp paprika",
            "1 tbsp garlic powder",
            "1 tbsp onion powder",
            "Burger buns"
        ],
        instructions: [
            "Mix paprika, garlic powder, onion powder, brown sugar, salt, and pepper for dry rub.",
            "Rub mixture all over pork shoulder. Let sit for 30 minutes.",
            "Place pork in slow cooker with apple cider vinegar. Cook on low for 8 hours.",
            "Shred pork with two forks, discard excess fat.",
            "Mix shredded pork with BBQ sauce. Serve on burger buns with coleslaw."
        ],
        nutrition: {
            calories: { value: "480 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "42g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "38g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "18g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "2g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "1280mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Cook low and slow for best results",
            "Fat side up helps keep meat moist",
            "Make extra - freezes beautifully",
            "Try with different BBQ sauce styles"
        ]
    },
    {
        name: "Beef Stroganoff",
        description: "Creamy beef with mushrooms in sour cream sauce",
        image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Russian",
        rating: 4.6,
        reviews: 389,
        prepTime: 20,
        cookTime: 30,
        servings: "4 people",
        ingredients: [
            "500g beef strips",
            "300g mushrooms, sliced",
            "1 onion, diced",
            "200ml sour cream",
            "2 tbsp flour",
            "2 cups beef broth",
            "2 tbsp butter",
            "Egg noodles",
            "Fresh parsley"
        ],
        instructions: [
            "Cook egg noodles according to package. Drain and set aside.",
            "Season beef with salt and pepper. Brown in butter, then remove.",
            "Sauté onions and mushrooms in same pan until soft.",
            "Sprinkle flour, stir. Add beef broth gradually, stirring until thickened.",
            "Return beef to pan. Stir in sour cream. Serve over noodles with parsley."
        ],
        nutrition: {
            calories: { value: "520 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "38g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "42g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "22g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "3g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "920mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Use sirloin or tenderloin for best texture",
            "Don't boil after adding sour cream",
            "Fresh mushrooms make a big difference",
            "Great served with mashed potatoes too"
        ]
    },
    {
        name: "Caesar Salad",
        description: "Classic romaine salad with creamy Caesar dressing",
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800&q=80",
        difficulty: "Easy",
        cuisine: "American",
        rating: 4.5,
        reviews: 445,
        prepTime: 15,
        cookTime: 10,
        servings: "4 people",
        ingredients: [
            "2 romaine lettuce heads",
            "150g parmesan cheese, shaved",
            "2 cups croutons",
            "4 anchovy fillets",
            "2 garlic cloves",
            "1 egg yolk",
            "2 tbsp lemon juice",
            "150ml olive oil",
            "Dijon mustard"
        ],
        instructions: [
            "Chop romaine lettuce into bite-sized pieces. Wash and dry thoroughly.",
            "For dressing: blend anchovies, garlic, egg yolk, lemon juice, and mustard.",
            "Slowly drizzle in olive oil while blending until emulsified.",
            "Toss lettuce with dressing in a large bowl.",
            "Top with parmesan shavings and croutons. Serve immediately."
        ],
        nutrition: {
            calories: { value: "380 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "12g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "18g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "30g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "3g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "680mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Make dressing fresh for best flavor",
            "Use pasteurized eggs if concerned about raw egg",
            "Add grilled chicken for a complete meal",
            "Homemade croutons are worth the effort"
        ]
    },
    {
        name: "Chicken Tikka Masala",
        description: "Spiced chicken in creamy tomato curry sauce",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Indian",
        rating: 4.9,
        reviews: 823,
        prepTime: 30,
        cookTime: 30,
        servings: "6 people",
        ingredients: [
            "800g chicken breast, cubed",
            "200ml yogurt",
            "400ml coconut cream",
            "400g crushed tomatoes",
            "3 tbsp tikka masala spice",
            "2 onions, diced",
            "4 garlic cloves, minced",
            "Fresh ginger, grated",
            "Fresh cilantro"
        ],
        instructions: [
            "Marinate chicken in yogurt and half the tikka masala spice for 30 minutes.",
            "Grill or pan-fry chicken until charred. Set aside.",
            "Sauté onions, garlic, and ginger. Add remaining spices, cook 2 minutes.",
            "Add crushed tomatoes and coconut cream. Simmer for 15 minutes.",
            "Add chicken to sauce, simmer 10 minutes. Garnish with cilantro."
        ],
        nutrition: {
            calories: { value: "420 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "38g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "22g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "22g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "4g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "820mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Marinate overnight for deeper flavor",
            "Char the chicken for authentic taste",
            "Serve with basmati rice and naan",
            "Add cream at the end for richness"
        ]
    },
    {
        name: "Fish Tacos",
        description: "Crispy fish with slaw in soft tortillas",
        image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Mexican",
        rating: 4.6,
        reviews: 512,
        prepTime: 20,
        cookTime: 15,
        servings: "4 people",
        ingredients: [
            "600g white fish fillets",
            "8 soft tortillas",
            "2 cups cabbage, shredded",
            "1 cup flour",
            "1 tsp paprika",
            "Lime wedges",
            "Sour cream",
            "Fresh cilantro",
            "Hot sauce"
        ],
        instructions: [
            "Mix flour, paprika, salt, and pepper. Coat fish fillets.",
            "Fry fish in oil until golden and crispy, about 4 minutes per side.",
            "Make slaw: mix cabbage with lime juice, cilantro, and salt.",
            "Warm tortillas in a dry pan.",
            "Fill tortillas with fish, top with slaw, sour cream, and hot sauce."
        ],
        nutrition: {
            calories: { value: "380 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "32g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "38g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "12g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "4g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "620mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Use firm white fish like cod or mahi-mahi",
            "Don't skip the cabbage slaw",
            "Warm tortillas for better texture",
            "Add avocado for extra creaminess"
        ]
    },
    {
        name: "Ramen Bowl",
        description: "Japanese noodle soup with pork and soft-boiled egg",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Japanese",
        rating: 4.8,
        reviews: 634,
        prepTime: 25,
        cookTime: 45,
        servings: "4 people",
        ingredients: [
            "400g ramen noodles",
            "1.5L chicken broth",
            "400g pork belly, sliced",
            "4 soft-boiled eggs",
            "2 cups bok choy",
            "3 tbsp miso paste",
            "2 tbsp soy sauce",
            "Green onions, sliced",
            "Nori seaweed"
        ],
        instructions: [
            "Marinate pork in soy sauce for 20 minutes. Pan-fry until crispy.",
            "Heat broth, whisk in miso paste and soy sauce. Simmer 15 minutes.",
            "Cook ramen noodles according to package. Blanch bok choy.",
            "Soft-boil eggs for 6-7 minutes. Peel and halve.",
            "Divide noodles into bowls. Add broth, top with pork, egg, bok choy, green onions, and nori."
        ],
        nutrition: {
            calories: { value: "520 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "32g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "58g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "18g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "4g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "1420mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Use pork belly for authentic richness",
            "Don't overcook eggs - runny yolk is key",
            "Make extra broth and freeze",
            "Add chili oil for spice"
        ]
    },
    {
        name: "Lamb Chops",
        description: "Herb-crusted lamb chops with garlic",
        image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?w=800&q=80",
        difficulty: "Medium",
        cuisine: "Mediterranean",
        rating: 4.9,
        reviews: 421,
        prepTime: 15,
        cookTime: 20,
        servings: "4 people",
        ingredients: [
            "8 lamb chops",
            "4 garlic cloves, minced",
            "2 tbsp fresh rosemary",
            "2 tbsp fresh thyme",
            "3 tbsp olive oil",
            "2 tbsp Dijon mustard",
            "Lemon zest",
            "Salt and pepper"
        ],
        instructions: [
            "Mix olive oil, garlic, rosemary, thyme, lemon zest, salt, and pepper.",
            "Rub mixture all over lamb chops. Marinate for 15 minutes.",
            "Heat a cast-iron pan over high heat.",
            "Sear lamb chops 3-4 minutes per side for medium-rare.",
            "Let rest 5 minutes before serving. Brush with Dijon mustard."
        ],
        nutrition: {
            calories: { value: "380 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "36g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "2g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "24g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "0g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "420mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Bring lamb to room temperature before cooking",
            "Don't overcook - lamb is best medium-rare",
            "Let meat rest before cutting",
            "Serve with mint sauce or chimichurri"
        ]
    },
    {
        name: "Quinoa Buddha Bowl",
        description: "Healthy grain bowl with roasted vegetables",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
        difficulty: "Easy",
        cuisine: "Healthy",
        rating: 4.5,
        reviews: 378,
        prepTime: 20,
        cookTime: 25,
        servings: "4 people",
        ingredients: [
            "2 cups quinoa, cooked",
            "2 sweet potatoes, cubed",
            "2 cups chickpeas",
            "2 cups kale",
            "1 avocado, sliced",
            "4 tbsp tahini",
            "2 tbsp lemon juice",
            "Sesame seeds",
            "Olive oil"
        ],
        instructions: [
            "Roast sweet potatoes and chickpeas with olive oil at 400°F for 25 minutes.",
            "Massage kale with olive oil and lemon juice until softened.",
            "Cook quinoa according to package instructions.",
            "Make tahini dressing: mix tahini, lemon juice, water, and salt.",
            "Assemble bowls with quinoa, roasted vegetables, kale, avocado. Drizzle with tahini dressing."
        ],
        nutrition: {
            calories: { value: "480 kcal", icon: "fa-fire", bg: "#FFEDD4", color: "#FF6B35" },
            protein: { value: "16g", icon: "fa-dumbbell", bg: "#DBEAFE", color: "#2B7FFF" },
            carbs: { value: "62g", icon: "fa-wheat-awn", bg: "#FEF9C2", color: "#F59E0B" },
            fat: { value: "20g", icon: "fa-droplet", bg: "#FFE2E2", color: "#EF4444" },
            fiber: { value: "14g", icon: "fa-leaf", bg: "#DBFCE7", color: "#10B981" },
            sodium: { value: "380mg", icon: "fa-salt-shaker", bg: "#FCE7F3", color: "#EC4899" }
        },
        tips: [
            "Prep ingredients ahead for quick assembly",
            "Customize with your favorite vegetables",
            "Add protein like tofu or chicken",
            "Make extra tahini dressing for salads"
        ]
    }
];

let currentRecipeIndex = 0;

function loadRecipe(index) {
    const recipe = recipes[index];
    
    // Update basic info
    document.getElementById('recipeName').textContent = recipe.name;
    document.getElementById('recipeDescription').textContent = recipe.description;
    document.getElementById('recipeImage').src = recipe.image;
    document.getElementById('difficulty').textContent = recipe.difficulty;
    document.getElementById('cuisine').textContent = recipe.cuisine;
    document.getElementById('rating').textContent = recipe.rating;
    document.getElementById('reviews').textContent = `(${recipe.reviews} reviews)`;
    document.getElementById('prepTime').textContent = recipe.prepTime + ' min';
    document.getElementById('cookTime').textContent = recipe.cookTime + ' min';
    document.getElementById('servings').textContent = recipe.servings;
    
    // Show/hide alert box based on total time
    const totalTime = recipe.prepTime + recipe.cookTime;
    const alertBox = document.getElementById('alertBox');
    if (totalTime > 45) {
        alertBox.style.display = 'flex';
    } else {
        alertBox.style.display = 'none';
    }
    
    // Update ingredients
    const ingredientList = document.getElementById('ingredientList');
    ingredientList.innerHTML = recipe.ingredients.map((ingredient, i) => `
        <li>
            <div class="ingredient-number">${i + 1}</div>
            <span>${ingredient}</span>
        </li>
    `).join('');
    
    // Update instructions
    const instructionList = document.getElementById('instructionList');
    instructionList.innerHTML = recipe.instructions.map((instruction, i) => `
        <div class="instruction-item">
            <div class="instruction-number">${i + 1}</div>
            <p>${instruction}</p>
        </div>
    `).join('');
    
    // Update nutrition with FontAwesome icons
    const nutritionInfo = document.getElementById('nutritionInfo');
    nutritionInfo.innerHTML = Object.entries(recipe.nutrition).map(([key, value]) => `
        <div class="nutrition-card">
            <div class="nutrition-icon" style="background: ${value.bg}; color: ${value.color}">
                <i class="fas ${value.icon}"></i>
            </div>
            <div class="nutrition-content">
                <div class="nutrition-label">${key.charAt(0).toUpperCase() + key.slice(1)}</div>
                <div class="nutrition-value">${value.value}</div>
            </div>
        </div>
    `).join('');
    
    // Update tips
    const tipsList = document.getElementById('tipsList');
    tipsList.innerHTML = recipe.tips.map(tip => `
        <div class="tip-item">
            <div class="tip-icon">
                <i class="fas fa-check"></i>
            </div>
            <p>${tip}</p>
        </div>
    `).join('');
}

function changeRecipe() {
    // Get random recipe different from current one
    let newIndex;
    do {
        newIndex = Math.floor(Math.random() * recipes.length);
    } while (newIndex === currentRecipeIndex && recipes.length > 1);
    
    currentRecipeIndex = newIndex;
    loadRecipe(currentRecipeIndex);
    
    // Smooth scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Tab functionality
function setupTabs() {
    const tabLinks = document.querySelectorAll('.tab-link');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabLinks.forEach(link => {
        link.addEventListener('click', () => {
            const targetTab = link.getAttribute('data-tab');
            
            // Remove active class from all tabs and panes
            tabLinks.forEach(l => l.classList.remove('active'));
            tabPanes.forEach(p => p.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding pane
            link.classList.add('active');
            document.getElementById(`${targetTab}-tab`).classList.add('active');
        });
    });
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadRecipe(0);
    setupTabs();
});