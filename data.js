// =============================================================
//  HIDDEN OCEAN — données des créatures
//  Pour modifier un texte : changez-le ici, c'est tout.
//  Pour ajouter un animal : ajoutez un objet + son image dans
//  assets/animals/<id>.png
//
//  motion = type d'animation :
//    swim  : poisson qui nage        glide : nage ample (raie, tortue)
//    pulse : méduse                  float : céphalopode qui flotte
//    hover : hippocampe              eel   : anguille qui ondule
//    crawl : marche sur le fond
//  glow = true -> ajoute une lumière (bioluminescence)
// =============================================================

window.ZONES = {
  sunlight: { name: "Sunlight zone", depth: "0 – 200 m",        min: 0,    max: 200 },
  twilight: { name: "Twilight zone", depth: "200 – 1 000 m",    min: 200,  max: 1000 },
  midnight: { name: "Midnight zone", depth: "1 000 – 4 000 m",  min: 1000, max: 4000 },
  abyssal:  { name: "Abyssal zone",  depth: "4 000 – 6 000 m",  min: 4000, max: 6000 },
  hadal:    { name: "Hadal zone",    depth: "6 000 – 11 000 m", min: 6000, max: 11000 }
};

window.ANIMALS = [
  // ---------- SUNLIGHT ----------
  { id: "clownfish", name: "Clownfish", zone: "sunlight", motion: "swim",
    diet: "Algae, small invertebrates",
    fact: "It lives safely among the stinging tentacles of sea anemones.",
    text: "A small, bright orange fish of the coral reefs. A layer of mucus protects it from the sting of its anemone home." },
  { id: "green-turtle", name: "Green Turtle", zone: "sunlight", motion: "glide",
    diet: "Seagrass, algae",
    fact: "They can live over 100 years.",
    text: "A large sea turtle that glides through warm coastal waters. Females return to the beach where they hatched to lay their eggs." },
  { id: "seahorse", name: "Seahorse", zone: "sunlight", motion: "hover",
    diet: "Tiny crustaceans",
    fact: "Males carry the babies!",
    text: "A tiny fish that swims upright. It wraps its tail around seagrass to rest when the current gets strong." },
  { id: "manta-ray", name: "Manta Ray", zone: "sunlight", motion: "glide",
    diet: "Plankton",
    fact: "They can jump out of the water.",
    text: "One of the biggest fish in the ocean, with \"wings\" up to 7 m wide. It filters plankton with its wide open mouth." },
  { id: "moon-jellyfish", name: "Moon Jellyfish", zone: "sunlight", motion: "pulse",
    diet: "Plankton",
    fact: "They are almost 95% water!",
    text: "A see-through jellyfish with no brain, no heart and no bones. It drifts with the currents by pulsing its bell." },

  // ---------- TWILIGHT ----------
  { id: "lanternfish", name: "Lanternfish", zone: "twilight", motion: "swim", glow: true,
    diet: "Zooplankton",
    fact: "They produce their own light.",
    text: "Small fish covered with tiny light spots. Every night, millions of them swim up toward the surface to feed." },
  { id: "hatchetfish", name: "Hatchetfish", zone: "twilight", motion: "swim", glow: true,
    diet: "Small crustaceans, plankton",
    fact: "Its body is ultra thin!",
    text: "A silvery fish shaped like an axe blade. Lights on its belly erase its shadow so predators below can't see it." },
  { id: "giant-squid", name: "Giant Squid", zone: "twilight", motion: "float",
    diet: "Fish, cephalopods",
    fact: "It has the largest eyes in the animal kingdom.",
    text: "A huge squid that can reach 12 m long. Its eyes are as big as dinner plates to catch the faintest light." },

  // ---------- MIDNIGHT ----------
  { id: "anglerfish", name: "Anglerfish", zone: "midnight", motion: "swim", glow: true,
    diet: "Fish",
    fact: "It has a glowing lure.",
    text: "A deep-sea hunter with a light on the tip of its head. Curious fish come close to the glow… and get swallowed!" },
  { id: "vampire-squid", name: "Vampire Squid", zone: "midnight", motion: "float",
    diet: "Organic particles",
    fact: "It can turn itself inside out!",
    text: "Despite its scary name, it only eats drifting particles. When threatened, it pulls its webbed cape over its body." },
  { id: "dumbo-octopus", name: "Dumbo Octopus", zone: "midnight", motion: "float",
    diet: "Marine snow, small animals",
    fact: "It has ear-like fins!",
    text: "It flaps two fins that look like big ears to hover gently above the seafloor." },
  { id: "giant-isopod", name: "Giant Isopod", zone: "midnight", motion: "crawl",
    diet: "Detritus",
    fact: "It can survive for years without food.",
    text: "A giant cousin of the woodlouse, up to 50 cm long. It eats whatever falls to the bottom of the ocean." },

  // ---------- ABYSSAL ----------
  { id: "gulper-eel", name: "Gulper Eel", zone: "abyssal", motion: "eel",
    diet: "Small organisms",
    fact: "Its stomach can expand like a balloon.",
    text: "Also called pelican eel. Its enormous mouth opens like a net to swallow prey almost as big as itself." },
  { id: "tripod-fish", name: "Tripod Fish", zone: "abyssal", motion: "hover",
    diet: "Small invertebrates",
    fact: "It stands on its fins like on stilts.",
    text: "It rests on three long fin rays, like a camera tripod, facing the current to catch tiny passing prey." },
  { id: "sea-cucumber", name: "Sea Cucumber", zone: "abyssal", motion: "crawl",
    diet: "Organic matter",
    fact: "It can eject its organs!",
    text: "A soft animal that crawls slowly across the abyssal plain, vacuuming the mud to find food." },
  { id: "cusk-eel", name: "Cusk Eel", zone: "abyssal", motion: "eel",
    diet: "Small fish",
    fact: "It has a unique slimy skin.",
    text: "A long, eel-shaped fish. One of its relatives holds the record for the deepest fish ever caught: 8 370 m!" },

  // ---------- HADAL ----------
  { id: "hadal-snailfish", name: "Hadal Snailfish", zone: "hadal", motion: "swim",
    diet: "Amphipods, small crustaceans",
    fact: "It can survive extreme pressure.",
    text: "A pale, soft-bodied fish that lives deeper than almost any other fish, around 8 000 m down." },
  { id: "amphipod", name: "Amphipod", zone: "hadal", motion: "crawl",
    diet: "Organic matter",
    fact: "It's one of the most common deep-sea crustaceans.",
    text: "Small shrimp-like scavengers. In the deepest trenches, some grow up to 30 cm long: real supergiants!" },
  { id: "hadal-sea-cucumber", name: "Hadal Sea Cucumber", zone: "hadal", motion: "crawl",
    diet: "Organic matter",
    fact: "It thrives in the deepest trenches.",
    text: "At the very bottom of the trenches, sea cucumbers make up most of the life on the seafloor." },
  { id: "deep-sea-crustacean", name: "Deep Sea Crustacean", zone: "hadal", motion: "crawl", glow: true,
    diet: "Small organisms",
    fact: "It can glow in the dark.",
    text: "Many deep-sea shrimps are red: red light never reaches these depths, so red makes them invisible." }
];
