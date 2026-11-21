"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";

type FamilyPerson = {
  number: number;
  title: string;
  steps: string[];
};

type FamilyPhase = {
  title: string;
  people: FamilyPerson[];
  combine: string;
};

const cuisines = ["Korean", "Italian"] as const;
type Cuisine = (typeof cuisines)[number];

type Recipe = {
  id: string;
  title: string;
  cuisine: Cuisine;
  category: string;
  image: string;
  imageAlt: string;
  description: string;
  time: string;
  servings: number;
  rating: string;
  ingredients: string[];
  familyPlan: FamilyPhase[];
};

type FamilyMemory = {
  id: string;
  title: string;
  cuisine: Cuisine;
  relative: string;
  relationship: string;
  story: string;
  ingredients: string[];
  directions: string[];
};

const familyMemoryStorageKey = "table-stories-family-book";
const familyMemoryUnavailable = "gathered-storage-unavailable";
const familyMemoryUpdatedEvent = "gathered-family-book-updated";

function subscribeToFamilyBook(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(familyMemoryUpdatedEvent, onChange);

  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(familyMemoryUpdatedEvent, onChange);
  };
}

function getFamilyBookSnapshot() {
  try {
    return window.localStorage.getItem(familyMemoryStorageKey) ?? "";
  } catch {
    return familyMemoryUnavailable;
  }
}

function getServerFamilyBookSnapshot() {
  return "";
}

const recipes: Recipe[] = [
  {
    id: "budae-jjigae",
    title: "Budae Jjigae (Korean Army Stew)",
    cuisine: "Korean",
    category: "Comfort food",
    image: "/food/Korean-Army-Stew-01.jpg",
    imageAlt: "A bubbling Korean army stew with tofu, kimchi, sausage, and noodles",
    description:
      "A hearty, spicy one-pot stew packed with kimchi, tofu, sausage, and ramen for sharing around the table.",
    time: "40 min",
    servings: 4,
    rating: "5.0",
    ingredients: [
      "4 cups anchovy or chicken broth",
      "1 cup well-fermented kimchi, roughly chopped",
      "1 tbsp gochugaru (Korean chili flakes)",
      "2 tbsp gochujang (Korean chili paste)",
      "1 tbsp soy sauce",
      "½ can luncheon meat, sliced",
      "2 hot dogs, sliced",
      "½ block firm tofu, sliced",
      "½ pack instant ramen noodles",
      "2 scallions, sliced",
      "1 slice American cheese",
    ],
    familyPlan: [
      {
        title: "Prep in parallel",
        people: [
          {
            number: 1,
            title: "Slice the toppings",
            steps: [
              "Cut the luncheon meat and hot dogs into ¼-inch slices.",
              "Cut the tofu into ½-inch pieces and slice the scallions; keep the green tops separate.",
            ],
          },
          {
            number: 2,
            title: "Mix the chili base",
            steps: [
              "Measure the gochujang, gochugaru, and soy sauce into a small bowl.",
              "Whisk in 3 tablespoons of broth until the paste is smooth with no lumps.",
            ],
          },
          {
            number: 3,
            title: "Set up the pot",
            steps: [
              "Measure 4 cups of broth and set it beside a wide, shallow pot.",
              "Ask an adult to handle the stove and the hot pot.",
            ],
          },
        ],
        combine:
          "Person 1 places the kimchi, tofu, luncheon meat, and hot dogs into separate sections of the pot. Person 2 spoons the chili base into the center. Person 3 pours the broth around the edges.",
      },
      {
        title: "Simmer, then finish the stew",
        people: [
          {
            number: 1,
            title: "Add the ramen",
            steps: [
              "Wait until Person 3 says the stew has simmered for 12–15 minutes and the broth is deep red.",
              "Add the ramen and gently press it into the broth; turn it once as it softens.",
            ],
          },
          {
            number: 2,
            title: "Get the finishing toppings ready",
            steps: [
              "Place the cheese and sliced scallion greens beside the pot.",
              "Set out bowls and spoons while the ramen cooks for 3–4 minutes.",
            ],
          },
          {
            number: 3,
            title: "Watch the pot",
            steps: [
              "With an adult, bring the stew to a boil over medium-high heat.",
              "Lower the heat to medium-low and simmer uncovered for 12–15 minutes. Keep it gently bubbling, not rapidly boiling.",
            ],
          },
        ],
        combine:
          "Person 1 checks that the ramen is just tender. Person 2 adds scallions and cheese; Person 3 turns off the heat. Let the cheese melt for 30 seconds, then ladle the stew into bowls together.",
      },
    ],
  },
  {
    id: "yangnyeom-chicken",
    title: "Yangnyeom Korean Fried Chicken",
    cuisine: "Korean",
    category: "Comfort food",
    image: "/food/Korean-fried-chicken-619593a.webp",
    imageAlt: "Korean fried chicken coated in a glossy red sauce and sesame seeds",
    description:
      "Extra-crispy chicken tossed in a sweet, spicy, sticky gochujang glaze and finished with sesame.",
    time: "50 min",
    servings: 4,
    rating: "4.9",
    ingredients: [
      "2 lb chicken wings or drumettes",
      "½ cup potato starch",
      "½ tsp salt",
      "Neutral oil, for frying",
      "2 tbsp gochujang",
      "2 tbsp honey",
      "1 tbsp soy sauce",
      "1 tbsp rice vinegar",
      "1 garlic clove, finely grated",
      "1 tsp toasted sesame seeds",
      "1 scallion, thinly sliced",
    ],
    familyPlan: [
      {
        title: "Prepare chicken, glaze, and garnish",
        people: [
          {
            number: 1,
            title: "Prepare the coating",
            steps: [
              "Mix the potato starch and salt in a wide, shallow dish.",
              "An adult pats the raw chicken dry. Coat each piece in starch and shake off the extra.",
            ],
          },
          {
            number: 2,
            title: "Make the glaze",
            steps: [
              "Whisk gochujang, honey, soy sauce, rice vinegar, and grated garlic in a small saucepan.",
              "Warm over low heat for 1–2 minutes, stirring until glossy. Turn off the heat so it does not scorch.",
            ],
          },
          {
            number: 3,
            title: "Set up the frying station",
            steps: [
              "An adult measures 2 inches of oil into a heavy pot and sets out a thermometer.",
              "Place a wire rack over a tray for draining the cooked chicken.",
            ],
          },
          {
            number: 4,
            title: "Prepare the garnish",
            steps: [
              "Slice the scallion thinly and measure the sesame seeds.",
              "Set a large, clean bowl beside the rack for tossing the cooked chicken.",
            ],
          },
        ],
        combine:
          "Person 1 places the coated chicken beside the stove. Person 2 keeps the glaze ready, Person 4 sets out the clean bowl and garnish, and Person 3—the adult—checks that the oil is at 325°F (165°C) before frying.",
      },
      {
        title: "Fry in batches and glaze together",
        people: [
          {
            number: 1,
            title: "Stage the batches",
            steps: [
              "Keep uncooked chicken on its own tray, away from the clean bowl and cooked-food rack.",
              "Pass a small batch to Person 3 only when the oil is at temperature.",
            ],
          },
          {
            number: 2,
            title: "Keep the glaze ready",
            steps: [
              "Check that the glaze is smooth and pourable; warm it briefly over low heat if it has thickened.",
              "Pour the warm glaze into the large clean bowl after the final fry.",
            ],
          },
          {
            number: 3,
            title: "Fry safely",
            steps: [
              "An adult fries a few pieces at a time for 8–10 minutes at 325°F (165°C), turning once.",
              "Check the thickest piece reaches 165°F (74°C). Drain for 5 minutes, raise the oil to 375°F (190°C), then fry again for 2–3 minutes until crisp and deep golden.",
            ],
          },
          {
            number: 4,
            title: "Finish the platter",
            steps: [
              "Keep the scallion and sesame ready beside the clean serving plate.",
              "Add the garnish only after the glazed chicken is on the platter.",
            ],
          },
        ],
        combine:
          "Person 3 drains the final batch. Person 1 transfers the cooked chicken to the clean bowl, Person 2 pours over the glaze, and Person 1 tosses with clean tongs. Person 4 sprinkles on sesame and scallion. Serve right away while crisp.",
      },
    ],
  },
  {
    id: "tteokbokki",
    title: "Spicy Tteokbokki",
    cuisine: "Korean",
    category: "Street food",
    image: "/food/Tteokbokki-Korean-spicy-rice-cakes-1200.jpg",
    imageAlt: "Korean rice cakes simmered in a glossy, spicy red sauce",
    description:
      "Chewy rice cakes simmered in a bold gochujang sauce—the cozy Korean street-food classic.",
    time: "25 min",
    servings: 3,
    rating: "4.9",
    ingredients: [
      "1 lb Korean rice cakes (tteok), separated",
      "3 cups anchovy or vegetable broth",
      "2 tbsp gochujang",
      "1 tbsp gochugaru (Korean chili flakes)",
      "1 tbsp soy sauce",
      "1 tbsp sugar",
      "2 scallions, cut into short lengths",
      "1 sheet fish cake, sliced (optional)",
      "1 tsp toasted sesame seeds",
    ],
    familyPlan: [
      {
        title: "Prepare the sauce and toppings",
        people: [
          {
            number: 1,
            title: "Mix the sauce",
            steps: [
              "Measure the broth, gochujang, gochugaru, soy sauce, and sugar into a bowl.",
              "Whisk until the chili paste dissolves and the sauce has no lumps.",
            ],
          },
          {
            number: 2,
            title: "Prepare the rice cakes",
            steps: [
              "Separate the rice cakes. If firm or frozen, soak in warm water for 10 minutes, then drain.",
              "Slice the fish cake into bite-size pieces and cut the scallions into short lengths.",
            ],
          },
        ],
        combine:
          "Person 1 pours the sauce into a wide skillet. Person 2 adds the rice cakes and fish cake. Ask an adult to bring the pan to a gentle boil over medium-high heat.",
      },
      {
        title: "Simmer until chewy",
        people: [
          {
            number: 1,
            title: "Check the sauce",
            steps: [
              "Watch for the sauce to thicken until it coats the back of a spoon.",
              "If it gets too thick before the rice cakes are tender, ask the stove cook to add broth 2 tablespoons at a time.",
            ],
          },
          {
            number: 2,
            title: "Stir and finish",
            steps: [
              "An adult lowers the heat to medium. Stir every minute for 8–12 minutes so the rice cakes do not stick.",
              "Check that a rice cake is soft and chewy all the way through, then turn off the heat.",
            ],
          },
        ],
        combine:
          "When Person 2 says the rice cakes are tender, Person 1 adds the scallions and sesame seeds. Person 2 gives the pan one final gentle stir, then serve warm.",
      },
    ],
  },
  {
    id: "bibimbap",
    title: "Colorful Vegetable Bibimbap",
    cuisine: "Korean",
    category: "Quick & easy",
    image: "/food/bibimbap-074.webp",
    imageAlt: "Korean bibimbap with colorful vegetables, rice, and a fried egg",
    description:
      "A beautiful bowl of warm rice, colorful vegetables, a sunny egg, and spicy gochujang sauce.",
    time: "35 min",
    servings: 2,
    rating: "4.9",
    ingredients: [
      "2 cups cooked short-grain rice",
      "1 carrot, cut into thin matchsticks",
      "1 small zucchini, cut into matchsticks",
      "2 cups baby spinach",
      "1 cup bean sprouts",
      "4 oz mushrooms, sliced",
      "2 eggs",
      "2 tbsp gochujang",
      "1 tbsp neutral oil, divided",
      "2 tsp sesame oil, divided, plus extra to serve",
      "1 tsp sesame seeds",
    ],
    familyPlan: [
      {
        title: "Prepare the rice, sauce, and vegetables",
        people: [
          {
            number: 1,
            title: "Warm the rice and mix the sauce",
            steps: [
              "Warm the 2 cups of cooked rice and set it aside.",
              "Stir the gochujang with 1 teaspoon of sesame oil in a small bowl.",
            ],
          },
          {
            number: 2,
            title: "Wash and cut the vegetables",
            steps: [
              "Cut the carrot and zucchini into thin matchsticks and slice the mushrooms.",
              "Rinse the spinach and bean sprouts. Keep every vegetable in a separate pile.",
            ],
          },
          {
            number: 3,
            title: "Set up the stove",
            steps: [
              "Place a skillet, neutral oil, and a plate for cooked vegetables beside the stove.",
              "An adult handles the skillet and hot oil.",
            ],
          },
          {
            number: 4,
            title: "Set up the bowls",
            steps: [
              "Place two serving bowls on the counter.",
              "Set out the sesame seeds and a spoon for the sauce.",
            ],
          },
        ],
        combine:
          "Person 2 hands the cut vegetables to Person 3 one batch at a time. Person 3 cooks each batch and passes it to Person 4, who keeps the cooked vegetables in separate piles.",
      },
      {
        title: "Cook the toppings and build the bowls",
        people: [
          {
            number: 1,
            title: "Portion the rice",
            steps: [
              "Divide the warm rice evenly between the two bowls.",
              "Keep the gochujang sauce nearby so everyone can choose how much to add.",
            ],
          },
          {
            number: 2,
            title: "Pass the toppings",
            steps: [
              "Hand Person 4 the cooked carrot, zucchini, mushrooms, spinach, and bean sprouts.",
              "Keep the sauce and sesame oil ready for the table.",
            ],
          },
          {
            number: 3,
            title: "Cook the eggs",
            steps: [
              "An adult cooks the eggs in ½ teaspoon of neutral oil over medium heat.",
              "Cover the skillet for 2–3 minutes, until the whites are set and the yolks are still soft.",
            ],
          },
          {
            number: 4,
            title: "Arrange the toppings",
            steps: [
              "Arrange the vegetables in separate colorful sections over the rice.",
              "Leave a space in the middle for one egg in each bowl.",
            ],
          },
        ],
        combine:
          "Person 3 places an egg in each bowl. Person 2 passes the sauce, and everyone adds gochujang to taste, a drizzle of sesame oil, and sesame seeds. Mix the rice and toppings together at the table.",
      },
    ],
  },
  {
    id: "gimbap",
    title: "Classic Vegetable Gimbap",
    cuisine: "Korean",
    category: "Quick & easy",
    image: "/food/gimbap-4.webp",
    imageAlt: "Sliced Korean gimbap rolls filled with colorful vegetables and egg",
    description:
      "A satisfying roll of sesame rice, crisp vegetables, egg, and pickled radish—perfect for lunch or a picnic.",
    time: "50 min",
    servings: 4,
    rating: "4.8",
    ingredients: [
      "4 sheets roasted seaweed (gim)",
      "3 cups cooked short-grain rice, cooled slightly",
      "1 tbsp sesame oil, plus extra for brushing",
      "½ tsp salt",
      "2 eggs, beaten",
      "1 carrot, cut into thin strips",
      "1 cucumber, cut into thin strips",
      "4 strips yellow pickled radish (danmuji)",
      "4 imitation crab sticks or cooked spinach (optional)",
    ],
    familyPlan: [
      {
        title: "Prepare the rice, fillings, and rolling station",
        people: [
          {
            number: 1,
            title: "Season and cool the rice",
            steps: [
              "Gently fold sesame oil and salt into the warm rice so the grains stay whole.",
              "Spread the rice on a tray and cool for 10–15 minutes, until warm but not steaming.",
            ],
          },
          {
            number: 2,
            title: "Prepare the fillings",
            steps: [
              "Cook the beaten eggs in a lightly oiled skillet over medium-low heat for 1–2 minutes per side; cool and slice into ½-inch strips.",
              "Sauté the carrot for 2–3 minutes. Cut the cucumber and pickled radish into long strips, and pat wet ingredients dry.",
            ],
          },
          {
            number: 3,
            title: "Set up the rolling station",
            steps: [
              "Place a bamboo mat on the counter and set a small bowl of water beside it.",
              "Lay out the seaweed sheets, sesame oil, and a serving platter.",
            ],
          },
        ],
        combine:
          "Person 1 brings the cooled rice to the rolling station. Person 2 groups the fillings on a plate. Person 3 places one seaweed sheet shiny-side down on the bamboo mat.",
      },
      {
        title: "Fill, roll, and seal each gimbap",
        people: [
          {
            number: 1,
            title: "Spread the rice",
            steps: [
              "With slightly damp fingers, spread about ¾ cup of rice over one seaweed sheet.",
              "Leave a 1-inch strip bare along the far edge so the roll can seal.",
            ],
          },
          {
            number: 2,
            title: "Add the fillings",
            steps: [
              "Lay a little egg, carrot, cucumber, and pickled radish in a line across the lower third of the rice.",
              "Keep the filling line even and do not overfill, or the roll will be difficult to close.",
            ],
          },
          {
            number: 3,
            title: "Roll the gimbap",
            steps: [
              "Lift the near edge of the bamboo mat and roll it over the fillings.",
              "Pull the mat snug as you continue rolling, then dab water on the bare seaweed edge to seal.",
            ],
          },
        ],
        combine:
          "Person 1 spreads the rice, Person 2 lines up the fillings, and Person 3 rolls immediately so the rice and fillings stay in place. Repeat together for the other three sheets, switching jobs so everyone gets a turn.",
      },
      {
        title: "Slice and share",
        people: [
          {
            number: 1,
            title: "Brush the rolls",
            steps: [
              "Brush each sealed roll lightly with sesame oil.",
              "Place the rolls seam-side down for 1 minute so they hold their shape.",
            ],
          },
          {
            number: 2,
            title: "Set the platter",
            steps: [
              "Arrange the serving platter and clear space for the sliced pieces.",
              "Wipe the knife between rolls if rice starts sticking.",
            ],
          },
          {
            number: 3,
            title: "Slice the gimbap",
            steps: [
              "An adult uses a sharp, damp knife to cut each roll into 8 pieces.",
              "Wipe and dampen the blade between cuts for neat slices.",
            ],
          },
        ],
        combine:
          "Person 3 passes each sliced roll to Person 2 for the platter. Person 1 arranges the pieces cut-side up, and everyone shares the finished gimbap.",
      },
    ],
  },
  {
    id: "cacio-e-pepe",
    title: "Cacio e Pepe",
    cuisine: "Italian",
    category: "Quick & easy",
    image: "/food/cacio-e-pepe-FT-RECIPE0222-62c59a54c2c94fe2b3e6eeb650d638fd.webp",
    imageAlt: "Spaghetti tossed with Pecorino Romano and black pepper",
    description:
      "A Roman favorite of spaghetti, Pecorino Romano, and black pepper tossed into a silky, simple sauce.",
    time: "25 min",
    servings: 4,
    rating: "4.9",
    ingredients: [
      "12 oz spaghetti",
      "1½ cups finely grated Pecorino Romano, plus extra to serve",
      "1½ tsp freshly cracked black pepper",
      "Salt, for the pasta water",
      "Reserved pasta water, as needed",
    ],
    familyPlan: [
      {
        title: "Grate, measure, and set up",
        people: [
          {
            number: 1,
            title: "Grate the cheese",
            steps: [
              "Finely grate the Pecorino Romano into a bowl so it melts smoothly.",
              "Set aside a little extra cheese for the table.",
            ],
          },
          {
            number: 2,
            title: "Prepare the pepper",
            steps: [
              "Crack the black pepper coarsely; avoid using pre-ground pepper for this dish.",
              "Measure the spaghetti and set a large skillet beside the stove.",
            ],
          },
          {
            number: 3,
            title: "Get the pasta water ready",
            steps: [
              "With an adult, bring a large pot of water to a boil and salt it lightly.",
              "Set a heat-safe measuring cup near the pot for saving pasta water.",
            ],
          },
        ],
        combine:
          "Person 3 adds the spaghetti to the boiling water with an adult nearby. Person 2 warms the pepper in the dry skillet over low heat for about 1 minute, then turns off the heat. Person 1 keeps the grated cheese ready beside the stove.",
      },
      {
        title: "Cook the pasta and make the silky sauce",
        people: [
          {
            number: 1,
            title: "Loosen the cheese",
            steps: [
              "When the pasta is nearly done, whisk a few spoonfuls of warm pasta water into the cheese until it forms a thick paste.",
              "Add water a little at a time; stop when the paste is smooth and spoonable.",
            ],
          },
          {
            number: 2,
            title: "Toss with pepper",
            steps: [
              "Keep the skillet with the toasted pepper off the heat while the pasta finishes.",
              "Get tongs ready to toss the pasta as soon as it reaches al dente.",
            ],
          },
          {
            number: 3,
            title: "Cook and reserve pasta water",
            steps: [
              "Cook the spaghetti until just al dente, following the package timing.",
              "Before draining, carefully reserve 1 cup of pasta water with an adult’s help.",
            ],
          },
        ],
        combine:
          "With an adult handling the hot pot, Person 3 moves the spaghetti into the pepper skillet and adds ½ cup pasta water. Take the pan off the heat. Person 1 adds the cheese paste while Person 2 tosses quickly; add more pasta water a splash at a time until glossy. Serve right away.",
      },
    ],
  },
  {
    id: "lasagna",
    title: "Grandma's Lasagna",
    cuisine: "Italian",
    category: "Comfort food",
    image: "/food/grandmas-lasagna-hero-02-FT-RECIPE1222-e0117c061ce74af8b2dfae19d08c91a5.webp",
    imageAlt: "A layered beef and cheese lasagna served with fresh basil",
    description:
      "Cozy layers of tomato-beef sauce, tender pasta, ricotta, and mozzarella baked until bubbling.",
    time: "1 hr 15 min",
    servings: 6,
    rating: "4.9",
    ingredients: [
      "1 tbsp olive oil",
      "1 small onion, finely chopped",
      "2 garlic cloves, minced",
      "1 lb ground beef",
      "24 oz marinara sauce",
      "15 oz ricotta cheese",
      "1 egg",
      "½ cup grated Parmesan",
      "9 oven-ready lasagna sheets",
      "2 cups shredded mozzarella",
      "½ tsp salt and ¼ tsp black pepper",
      "Fresh basil leaves, to serve",
    ],
    familyPlan: [
      {
        title: "Make the sauce and cheese filling",
        people: [
          {
            number: 1,
            title: "Cook the beef sauce",
            steps: [
              "Warm the olive oil in a large pan over medium heat with an adult.",
              "Add the onion and cook for 4 minutes; stir in garlic for 30 seconds.",
              "Add the ground beef and cook until no pink remains, breaking it into small pieces. Stir in marinara and simmer for 10 minutes.",
            ],
          },
          {
            number: 2,
            title: "Mix the ricotta filling",
            steps: [
              "Stir the ricotta, egg, Parmesan, salt, and pepper together in a bowl.",
              "Mix until smooth, then set the bowl aside for layering.",
            ],
          },
          {
            number: 3,
            title: "Prepare the baking dish",
            steps: [
              "Ask an adult to preheat the oven to 375°F (190°C).",
              "Set a 9-by-13-inch baking dish on a sturdy tray.",
            ],
          },
          {
            number: 4,
            title: "Set out pasta and cheese",
            steps: [
              "Measure the oven-ready lasagna sheets and shredded mozzarella.",
              "Keep the sheets flat and separate so they are easy to layer.",
            ],
          },
        ],
        combine:
          "Person 1 checks that the sauce has simmered and turns off the burner with an adult. Person 2 brings the ricotta mixture; Person 3 sets the baking dish beside the sauce; Person 4 places pasta sheets and mozzarella within reach.",
      },
      {
        title: "Layer the lasagna together",
        people: [
          {
            number: 1,
            title: "Start with sauce",
            steps: [
              "Spread a thin layer of meat sauce across the bottom of the baking dish.",
              "Keep enough sauce for the top so every pasta sheet is covered.",
            ],
          },
          {
            number: 2,
            title: "Add the pasta sheets",
            steps: [
              "Lay 3 oven-ready sheets over the sauce without overlapping them much.",
              "Break a sheet into smaller pieces if needed to fill a gap.",
            ],
          },
          {
            number: 3,
            title: "Spread the ricotta",
            steps: [
              "Dollop about one-third of the ricotta mixture over the pasta.",
              "Gently spread it toward the edges without moving the sheets.",
            ],
          },
          {
            number: 4,
            title: "Add mozzarella",
            steps: [
              "Scatter a handful of mozzarella evenly over the ricotta.",
              "Repeat the sauce, pasta, ricotta, and mozzarella layers.",
            ],
          },
        ],
        combine:
          "Build 3 pasta layers. Finish with all the remaining sauce and mozzarella on top, making sure the pasta edges are covered. Person 3 checks the layers are even; Person 4 covers the dish loosely with foil.",
      },
      {
        title: "Bake, rest, and serve",
        people: [
          {
            number: 1,
            title: "Bake covered",
            steps: [
              "With an adult, place the foil-covered dish in the oven.",
              "Bake for 25 minutes at 375°F (190°C).",
            ],
          },
          {
            number: 2,
            title: "Brown the top",
            steps: [
              "After 25 minutes, ask an adult to carefully remove the hot foil.",
              "Bake uncovered for another 10–15 minutes, until bubbling and golden.",
            ],
          },
          {
            number: 3,
            title: "Get ready to serve",
            steps: [
              "Set out plates and serving utensils while the lasagna finishes.",
              "Keep everyone back while an adult moves the hot dish from the oven.",
            ],
          },
          {
            number: 4,
            title: "Let the layers settle",
            steps: [
              "Wait 10–15 minutes before cutting so the pieces hold together.",
              "Pick a few basil leaves for the finished dish.",
            ],
          },
        ],
        combine:
          "After the lasagna rests, Person 4 scatters basil on top. An adult cuts it into squares; Person 3 serves each piece, and everyone can add extra Parmesan.",
      },
    ],
  },
  {
    id: "tagliatelle-bolognese",
    title: "Tagliatelle Bolognese",
    cuisine: "Italian",
    category: "Comfort food",
    image: "/food/marcella-hazan-bolognese-meat-sauce-FT-RECIPE0420-06b71bb3fdb64dcba93654c98eaa353d.webp",
    imageAlt: "Tagliatelle pasta coated in rich Bolognese sauce with Parmesan",
    description:
      "A slow-simmered tomato and beef sauce tossed with ribbons of pasta and finished with Parmesan.",
    time: "1 hr",
    servings: 4,
    rating: "4.9",
    ingredients: [
      "12 oz tagliatelle or fettuccine",
      "1 tbsp olive oil",
      "1 small onion, finely chopped",
      "1 carrot, finely chopped",
      "1 celery stalk, finely chopped",
      "1 lb ground beef",
      "2 tbsp tomato paste",
      "14 oz crushed tomatoes",
      "½ cup broth or water",
      "¼ cup milk",
      "Salt and black pepper",
      "½ cup grated Parmesan, plus extra to serve",
    ],
    familyPlan: [
      {
        title: "Prepare the vegetables and start the sauce",
        people: [
          {
            number: 1,
            title: "Chop the vegetables",
            steps: [
              "Finely chop the onion, carrot, and celery into small, even pieces.",
              "Keep the vegetables together in one bowl; ask an adult for help with the knife.",
            ],
          },
          {
            number: 2,
            title: "Brown the beef",
            steps: [
              "With an adult, warm the olive oil in a heavy pot over medium heat.",
              "Add the ground beef and cook for 6–8 minutes, breaking it up until browned.",
            ],
          },
          {
            number: 3,
            title: "Measure sauce ingredients",
            steps: [
              "Measure the tomato paste, crushed tomatoes, broth, and milk into separate cups.",
              "Grate the Parmesan and set out a large pot for the pasta.",
            ],
          },
        ],
        combine:
          "Person 1 adds the chopped vegetables to the browned beef. Person 2 stirs with an adult, cooking until the vegetables soften, about 6 minutes. Person 3 adds tomato paste, crushed tomatoes, and broth. Lower the heat and simmer gently for 30 minutes, stirring now and then.",
      },
      {
        title: "Cook the pasta and finish the sauce",
        people: [
          {
            number: 1,
            title: "Stir and season the sauce",
            steps: [
              "Check the sauce while it simmers and stir from the bottom so it does not stick.",
              "After 30 minutes, stir in the milk and season with salt and pepper.",
            ],
          },
          {
            number: 2,
            title: "Cook the tagliatelle",
            steps: [
              "When the sauce is nearly ready, bring a large pot of salted water to a boil with an adult.",
              "Cook the pasta until just al dente, following the package timing.",
            ],
          },
          {
            number: 3,
            title: "Save water and prepare to serve",
            steps: [
              "Set out a heat-safe measuring cup before the pasta is done.",
              "Before draining, carefully save ½ cup of pasta water with an adult’s help.",
            ],
          },
        ],
        combine:
          "With an adult handling the hot pot, drain the pasta and add it to the sauce. Person 1 tosses it gently while Person 3 adds a splash of pasta water if needed. Person 2 brings the Parmesan; sprinkle it over the pasta and serve together.",
      },
    ],
  },
];

const categories = ["Quick & easy", "Comfort food", "Street food"];

function getFamilyTeamSize(recipe: Recipe) {
  return Math.max(
    ...recipe.familyPlan.flatMap((phase) =>
      phase.people.map((person) => person.number),
    ),
  );
}

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <circle cx="10.8" cy="10.8" r="6.8" />
      <path d="m16 16 4.3 4.3" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path d="M4.5 12h14m-5.5-5.5L18.5 12 13 17.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.2 2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function isFamilyMemory(value: unknown): value is FamilyMemory {
  if (typeof value !== "object" || value === null) return false;

  const memory = value as Record<string, unknown>;

  return (
    typeof memory.id === "string" &&
    typeof memory.title === "string" &&
    (memory.cuisine === "Korean" || memory.cuisine === "Italian") &&
    typeof memory.relative === "string" &&
    typeof memory.relationship === "string" &&
    typeof memory.story === "string" &&
    Array.isArray(memory.ingredients) &&
    memory.ingredients.every((item) => typeof item === "string") &&
    Array.isArray(memory.directions) &&
    memory.directions.every((item) => typeof item === "string")
  );
}

export default function Home() {
  const [cuisine, setCuisine] = useState<Cuisine>("Korean");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All recipes");
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [temporaryMemories, setTemporaryMemories] = useState<FamilyMemory[]>([]);
  const [bookMessage, setBookMessage] = useState("");
  const [storageMessage, setStorageMessage] = useState("");
  const familyBookSnapshot = useSyncExternalStore(
    subscribeToFamilyBook,
    getFamilyBookSnapshot,
    getServerFamilyBookSnapshot,
  );
  const familyBookData = useMemo(() => {
    if (familyBookSnapshot === familyMemoryUnavailable) {
      return {
        memories: [] as FamilyMemory[],
        error:
          "We couldn't open the saved family book on this device. You can still add recipes for this visit.",
      };
    }
    if (!familyBookSnapshot) return { memories: [] as FamilyMemory[], error: "" };

    try {
      const parsed: unknown = JSON.parse(familyBookSnapshot);
      if (!Array.isArray(parsed) || !parsed.every(isFamilyMemory)) {
        return {
          memories: [] as FamilyMemory[],
          error:
            "We couldn't read the saved family book on this device. You can still add recipes for this visit.",
        };
      }

      return { memories: parsed, error: "" };
    } catch {
      return {
        memories: [] as FamilyMemory[],
        error:
          "We couldn't read the saved family book on this device. You can still add recipes for this visit.",
      };
    }
  }, [familyBookSnapshot]);
  const familyMemories = [...familyBookData.memories, ...temporaryMemories];
  const visibleStorageMessage = storageMessage || familyBookData.error;

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.getElementById("recipe-search")?.focus();
      }
    }

    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  const cuisineCategories = categories.filter((item) =>
    recipes.some((recipe) => recipe.cuisine === cuisine && recipe.category === item),
  );
  const categoryOptions = ["All recipes", ...cuisineCategories];

  const visibleRecipes = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return recipes.filter((recipe) => {
      const matchesCuisine = recipe.cuisine === cuisine;
      const matchesCategory =
        category === "All recipes" || recipe.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 ||
        `${recipe.title} ${recipe.cuisine} ${recipe.category} ${recipe.description}`
          .toLowerCase()
          .includes(normalizedQuery);

      return matchesCuisine && matchesCategory && matchesQuery;
    });
  }, [category, cuisine, query]);

  useEffect(() => {
    if (!selectedRecipe) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSelectedRecipe(null);
    }

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [selectedRecipe]);

  function addFamilyMemory(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const submittedCuisine = formData.get("cuisine");
    const memory: FamilyMemory = {
      id: `${Date.now()}`,
      title: String(formData.get("recipe-title")).trim(),
      cuisine: submittedCuisine === "Italian" ? "Italian" : "Korean",
      relative: String(formData.get("relative")).trim(),
      relationship: String(formData.get("relationship")).trim(),
      story: String(formData.get("story")).trim(),
      ingredients: String(formData.get("ingredients"))
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
      directions: String(formData.get("directions"))
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean),
    };
    const nextMemories = [...familyMemories, memory];

    setBookMessage(`${memory.title} has been added to your family book.`);
    setStorageMessage("");
    event.currentTarget.reset();

    try {
      window.localStorage.setItem(
        familyMemoryStorageKey,
        JSON.stringify(nextMemories),
      );
      window.dispatchEvent(new Event(familyMemoryUpdatedEvent));
    } catch {
      setTemporaryMemories((current) => [...current, memory]);
      setStorageMessage(
        "This recipe is in your book for now, but this browser couldn't save it on this device.",
      );
    }

    document.getElementById("family-book")?.scrollIntoView({ behavior: "smooth" });
  }

  async function shareFamilyBook() {
    if (familyMemories.length === 0) return;

    const bookText = [
      "Our family recipe book",
      "",
      ...familyMemories.flatMap((memory) => [
        `${memory.title} — ${memory.relative}, ${memory.relationship}`,
        memory.story,
        "Ingredients:",
        ...memory.ingredients.map((item) => `• ${item}`),
        "Directions:",
        ...memory.directions.map((step, index) => `${index + 1}. ${step}`),
        "",
      ]),
    ].join("\n");

    if (navigator.share) {
      try {
        await navigator.share({
          title: "Our family recipe book",
          text: bookText,
        });
        setBookMessage("Your family book was shared.");
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setBookMessage("We couldn't share the book. Try printing it instead.");
      }
      return;
    }

    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(bookText);
        setBookMessage("Your family book was copied so you can share it.");
      } catch {
        setBookMessage("We couldn't copy the book. Try printing it instead.");
      }
      return;
    }

    setBookMessage(
      "Sharing isn't available in this browser. You can print your book instead.",
    );
  }

  function removeFamilyMemory(id: string) {
    const remainingMemories = familyBookData.memories.filter(
      (memory) => memory.id !== id,
    );

    try {
      window.localStorage.setItem(
        familyMemoryStorageKey,
        JSON.stringify(remainingMemories),
      );
      setTemporaryMemories((current) =>
        current.filter((memory) => memory.id !== id),
      );
      window.dispatchEvent(new Event(familyMemoryUpdatedEvent));
      setBookMessage("The recipe was removed from your family book.");
    } catch {
      setBookMessage(
        "We couldn't update the saved book on this device. The recipe is still there.",
      );
    }
  }

  return (
    <main className="memories-home min-h-screen">
      <header className="memory-header">
        <div className="memory-header-inner">
          <a aria-label="Gathered home" className="memory-brand" href="#">
            <span aria-hidden="true" className="memory-brand-mark">g.</span>
            <span>gathered<span className="memory-brand-period">.</span></span>
          </a>
          <nav aria-label="Main navigation" className="memory-nav">
            <a href="#family-book">The family book</a>
            <a href="#recipes">Cook together</a>
            <a href="#our-story">Our story</a>
          </nav>
          <a className="memory-header-cta" href="#share-recipe">
            Add a recipe <span aria-hidden="true">↗</span>
          </a>
        </div>
      </header>

      <section aria-labelledby="hero-title" className="story-hero">
        <div className="story-hero-copy">
          <p className="memory-eyebrow"><span /> FOOD, FAMILY &amp; THE STORIES WE KEEP</p>
          <h1 id="hero-title">
            A little bit of them,
            <br />
            in <em>every recipe.</em>
          </h1>
          <p className="story-hero-description">
            Gather the recipes you grew up with, the people who made them, and
            the stories you never want to forget.
          </p>
          <div className="story-hero-actions">
            <a className="memory-primary-button" href="#share-recipe">
              Add a family recipe <ArrowIcon />
            </a>
            <a className="memory-text-link" href="#family-book">
              Visit the family book <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="story-hero-footnote">
            <span aria-hidden="true">✳</span>
            Made for the recipes—and the people—worth remembering.
          </p>
        </div>
        <div className="story-hero-art">
          <div className="story-photo-frame">
            <Image
              alt="A plate of Korean gimbap, ready to share around the table"
              className="story-photo"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 50vw"
              src="/food/gimbap-4.webp"
            />
          </div>
          <div className="story-photo-note">
            <span className="story-note-kicker">AROUND OUR TABLE</span>
            <strong>Recipes keep a place for everyone.</strong>
            <span>One dish. A thousand little memories.</span>
          </div>
          <span aria-hidden="true" className="story-photo-stamp">MADE<br />WITH<br />LOVE</span>
          <span aria-hidden="true" className="story-doodle">✳</span>
        </div>
      </section>

      <section aria-label="Why family recipes matter" className="memory-intro" id="our-story">
        <p className="memory-eyebrow">MORE THAN SOMETHING TO MAKE</p>
        <h2>
          The handwritten note.
          <br />
          The familiar smell. <em>The stories that come back.</em>
        </h2>
        <p>
          A family recipe is a way of keeping someone close. Save the little
          details alongside the ingredients, then pass that page around your
          table for years to come.
        </p>
      </section>

      <section aria-labelledby="family-book-title" className="family-book-section" id="family-book">
        <div className="family-book-heading">
          <div>
            <p className="memory-eyebrow">A BOOK THAT GROWS WITH YOU</p>
            <h2 id="family-book-title">Your family recipe book</h2>
            <p className="section-description">
              Every dish has a story. Keep yours together in one place.
            </p>
          </div>
          <div className="family-book-actions">
            <button
              className="book-action-button"
              disabled={familyMemories.length === 0}
              onClick={() => window.print()}
              type="button"
            >
              Print your book
            </button>
            <button
              className="book-action-button book-action-primary"
              disabled={familyMemories.length === 0}
              onClick={shareFamilyBook}
              type="button"
            >
              Share your book <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>

        {visibleStorageMessage && (
          <p className="book-status book-status-warning" role="status">
            {visibleStorageMessage}
          </p>
        )}
        {bookMessage && (
          <p className="book-status" role="status">{bookMessage}</p>
        )}

        {familyMemories.length > 0 ? (
          <div className="family-memory-grid">
            {familyMemories.map((memory, index) => (
              <article className="family-memory-card" key={memory.id}>
                <div className="family-memory-card-top">
                  <span>{memory.cuisine} · FAMILY RECIPE {String(index + 1).padStart(2, "0")}</span>
                  <span aria-hidden="true" className="family-memory-flower">✳</span>
                </div>
                <button
                  aria-label={`Remove ${memory.title} from your family book`}
                  className="family-memory-remove"
                  onClick={() => removeFamilyMemory(memory.id)}
                  type="button"
                >
                  Remove recipe
                </button>
                <h3>{memory.title}</h3>
                <p className="family-memory-dedication">
                  From {memory.relative}, your {memory.relationship.toLowerCase()}
                </p>
                <p className="family-memory-story">{memory.story}</p>
                <div className="family-memory-recipe">
                  <div>
                    <h4>What goes in</h4>
                    <ul>
                      {memory.ingredients.map((ingredient, ingredientIndex) => (
                        <li key={`${ingredient}-${ingredientIndex}`}>{ingredient}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4>How to make it</h4>
                    <ol>
                      {memory.directions.map((direction, directionIndex) => (
                        <li key={`${direction}-${directionIndex}`}>{direction}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="family-book-empty">
            <div aria-hidden="true" className="empty-book-icon">g.</div>
            <div>
              <h3>Your first family recipe belongs here.</h3>
              <p>
                Start with one dish, one person, and the story you want to keep.
              </p>
            </div>
            <a className="memory-text-link" href="#share-recipe">
              Write the first page <span aria-hidden="true">↓</span>
            </a>
          </div>
        )}
        <p className="book-privacy-note">
          Your book is saved in this browser on this device. Print a keepsake
          copy or share the recipe text with your family.
        </p>
      </section>

      <section aria-labelledby="share-recipe-title" className="share-recipe-section" id="share-recipe">
        <div className="share-recipe-copy">
          <p className="memory-eyebrow">THE BEST RECIPES COME WITH A STORY</p>
          <h2 id="share-recipe-title">
            Who taught you
            <br />
            <em>how to make it?</em>
          </h2>
          <p>
            Write down the recipe in your own words. Add the memory, the
            nickname, or the tiny detail that makes it theirs.
          </p>
          <div className="share-recipe-promise">
            <span aria-hidden="true">✳</span>
            <span>A recipe can be shared. A memory makes it yours.</span>
          </div>
        </div>
        <form className="family-recipe-form" onSubmit={addFamilyMemory}>
          <div className="form-heading">
            <span>ADD A PAGE TO YOUR BOOK</span>
            <h3>Tell us about the recipe</h3>
          </div>
          <div className="memory-form-grid">
            <label>
              Recipe name
              <input autoComplete="off" name="recipe-title" placeholder="Sunday sauce, dumplings..." required />
            </label>
            <label>
              Cuisine
              <select defaultValue="Korean" name="cuisine">
                <option value="Korean">Korean</option>
                <option value="Italian">Italian</option>
              </select>
            </label>
            <label>
              Who made it?
              <input autoComplete="name" name="relative" placeholder="Their name" required />
            </label>
            <label>
              They are my...
              <select defaultValue="" name="relationship" required>
                <option disabled value="">Choose one</option>
                <option>Grandparent</option>
                <option>Parent</option>
                <option>Aunt or uncle</option>
                <option>Sibling or cousin</option>
                <option>Friend</option>
                <option>Other loved one</option>
              </select>
            </label>
            <label className="form-field-wide">
              The story behind this dish
              <textarea
                name="story"
                placeholder="When did they make it? What do you remember most?"
                required
                rows={3}
              />
            </label>
            <label className="form-field-wide">
              Ingredients <span>one per line</span>
              <textarea
                name="ingredients"
                placeholder={"2 cups of rice\nA little sesame oil\nA pinch of salt"}
                required
                rows={4}
              />
            </label>
            <label className="form-field-wide">
              How to make it <span>one step per line</span>
              <textarea
                name="directions"
                placeholder={"Wash and cook the rice.\nLet it cool just enough to handle.\nGather everyone to help fill and roll."}
                required
                rows={4}
              />
            </label>
          </div>
          <button className="memory-primary-button form-submit" type="submit">
            Save to our family book <ArrowIcon />
          </button>
          <p className="form-storage-note">
            This demo keeps your recipes on this device only. Nothing is
            uploaded or shared unless you choose to print or share your book.
          </p>
        </form>
      </section>

      <section aria-labelledby="recipes-title" className="recipes-section" id="recipes">
        <div className="recipe-library-intro">
          <div>
            <p className="memory-eyebrow">A RECIPE TO MAKE TOGETHER</p>
            <h2 id="recipes-title">Find something for the table.</h2>
            <p className="section-description">
              Try a new favorite together, then add your own family stories to
              the book.
            </p>
          </div>
          <a className="memory-text-link" href="#share-recipe">
            Add your recipe <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div aria-label="Choose a cuisine" className="cuisine-tabs" role="group">
          {cuisines.map((item) => {
            const isActive = cuisine === item;
            const recipeCount = recipes.filter(
              (recipe) => recipe.cuisine === item,
            ).length;

            return (
              <button
                aria-pressed={isActive}
                className={`cuisine-tab${isActive ? " cuisine-tab-active" : ""}`}
                key={item}
                onClick={() => {
                  setCuisine(item);
                  setCategory("All recipes");
                  setQuery("");
                }}
                type="button"
              >
                {item}
                <span className="cuisine-tab-count">{recipeCount}</span>
              </button>
            );
          })}
        </div>
        <div className="recipe-library-tools">
          <div aria-label="Filter recipes by category" className="category-list">
            {categoryOptions.map((item) => (
              <button
                aria-pressed={category === item}
                className={`category-chip${category === item ? " category-chip-active" : ""}`}
                key={item}
                onClick={() => setCategory(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>
          <label className="search-wrap">
            <SearchIcon />
            <span className="sr-only">Search recipes</span>
            <input
              autoComplete="off"
              id="recipe-search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`Search ${cuisine} recipes...`}
              type="search"
              value={query}
            />
            <kbd>⌘ K</kbd>
          </label>
        </div>
        <p aria-live="polite" className="recipe-count">
          {visibleRecipes.length} {visibleRecipes.length === 1 ? "recipe" : "recipes"}
        </p>
        {visibleRecipes.length > 0 ? (
          <div className="recipe-grid">
            {visibleRecipes.map((recipe, index) => (
              <article className="recipe-card" key={recipe.id}>
                <div className="recipe-image-wrap">
                  <Image
                    alt={recipe.imageAlt}
                    className="recipe-image"
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
                    src={recipe.image}
                  />
                  <span className="recipe-category">{recipe.category}</span>
                </div>
                <div className="recipe-card-copy">
                  <div className="recipe-meta">
                    <span className="recipe-time"><ClockIcon /> {recipe.time}</span>
                    <span className="recipe-team-size">
                      {getFamilyTeamSize(recipe)} family cooks
                    </span>
                  </div>
                  <h3>{recipe.title}</h3>
                  <p>{recipe.description}</p>
                  <button
                    className="recipe-link"
                    onClick={() => setSelectedRecipe(recipe)}
                    type="button"
                  >
                    Cook this together <ArrowIcon />
                  </button>
                </div>
                <span aria-hidden="true" className="recipe-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span aria-hidden="true">✳</span>
            <h3>No recipes found just yet.</h3>
            <p>Try another search or choose a different category.</p>
          </div>
        )}
      </section>

      <footer className="memory-footer">
        <a aria-label="Gathered home" className="memory-brand" href="#">
          <span aria-hidden="true" className="memory-brand-mark">g.</span>
          <span>gathered<span className="memory-brand-period">.</span></span>
        </a>
        <p>For the recipes we keep, and the people we keep them for.</p>
        <a href="#share-recipe">Write a recipe into your book ↑</a>
      </footer>

      {selectedRecipe && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedRecipe(null);
          }}
        >
          <section
            aria-labelledby="dialog-title"
            aria-modal="true"
            className="recipe-dialog"
            role="dialog"
          >
            <button
              aria-label="Close recipe"
              className="dialog-close"
              onClick={() => setSelectedRecipe(null)}
              type="button"
            >
              ×
            </button>
            <div className="dialog-image-wrap">
              <Image
                alt={selectedRecipe.imageAlt}
                className="dialog-image"
                fill
                priority
                sizes="(max-width: 700px) 100vw, 40vw"
                src={selectedRecipe.image}
              />
            </div>
            <div className="dialog-content">
              <p className="eyebrow">{selectedRecipe.category}</p>
              <h2 id="dialog-title">{selectedRecipe.title}</h2>
              <p className="dialog-description">{selectedRecipe.description}</p>
              <div className="dialog-facts">
                <span><ClockIcon /> {selectedRecipe.time}</span>
                <span>{selectedRecipe.servings} servings</span>
                <span>Best with {getFamilyTeamSize(selectedRecipe)} cooks</span>
                <span><span aria-hidden="true">★</span> {selectedRecipe.rating}</span>
              </div>
              <div className="ingredient-panel">
                <h3>Gather your ingredients</h3>
                <p className="recipe-section-note">
                  Everything you need for {selectedRecipe.servings} servings.
                </p>
                <ul className="ingredient-list">
                  {selectedRecipe.ingredients.map((ingredient) => (
                    <li key={ingredient}>{ingredient}</li>
                  ))}
                </ul>
              </div>
              <section
                aria-labelledby="family-plan-title"
                className="family-plan-panel"
              >
                <div className="family-plan-heading">
                  <h3 id="family-plan-title">Cook as a team</h3>
                  <span>{getFamilyTeamSize(selectedRecipe)} people</span>
                </div>
                <p className="recipe-section-note">
                  Follow your own person-numbered steps. When it&apos;s time to
                  share your work, look for the <strong>COMBINE NOW</strong>
                  note.
                </p>
                <ol className="family-phase-list">
                  {selectedRecipe.familyPlan.map((phase, phaseIndex) => (
                    <li className="family-phase" key={phase.title}>
                      <div className="family-phase-heading">
                        <span>
                          ROUND {String(phaseIndex + 1).padStart(2, "0")}
                        </span>
                        <h4>{phase.title}</h4>
                      </div>
                      <div className="family-people-grid">
                        {phase.people.map((person) => (
                          <article
                            className="family-person-card"
                            key={person.number}
                          >
                            <span className="family-person-label">
                              Person {person.number}
                            </span>
                            <h5>{person.title}</h5>
                            <ol>
                              {person.steps.map((step) => (
                                <li key={step}>{step}</li>
                              ))}
                            </ol>
                          </article>
                        ))}
                      </div>
                      <div className="combine-callout">
                        <span>COMBINE NOW</span>
                        <p>{phase.combine}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
