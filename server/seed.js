/**
 * Database Seed Script
 * Populates MongoDB with 25+ real animals across all 5 categories,
 * and creates a default admin user.
 *
 * Usage: node seed.js
 */

const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Animal = require('./models/Animal');
const User = require('./models/User');

dotenv.config();

// Sample animal data with real facts and Unsplash images
const animals = [
  // ==================== MAMMALS ====================
  {
    name: 'African Elephant',
    scientificName: 'Loxodonta africana',
    category: 'Mammals',
    habitat: 'Sub-Saharan Africa — savannas, forests, deserts, and marshes',
    diet: 'Herbivore — grasses, roots, fruit, bark (up to 300 lbs/day)',
    lifespan: '60–70 years',
    description: 'The African elephant is the largest living land animal. Known for their intelligence, complex social structures, and remarkable memory. They live in matriarchal family groups led by the oldest female.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?w=800',
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=800',
      'https://images.unsplash.com/photo-1551316679-9c6ae9dec224?w=800',
    ],
    funFacts: [
      'Elephants are the only animals that cannot jump.',
      'They can recognize themselves in a mirror — a sign of self-awareness.',
      'An elephant can smell water up to 12 miles away.',
      'Their trunks contain over 40,000 muscles.',
      'Elephants mourn their dead and have burial rituals.',
    ],
  },
  {
    name: 'Snow Leopard',
    scientificName: 'Panthera uncia',
    category: 'Mammals',
    habitat: 'Central Asia — high mountain ranges of the Himalayas, Altai, and Hindu Kush',
    diet: 'Carnivore — blue sheep, ibex, marmots, hares',
    lifespan: '15–18 years',
    description: 'The snow leopard, often called the "Ghost of the Mountains," is a solitary and elusive big cat adapted to cold, arid, and rocky mountainous terrain above 9,800 feet.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1607274134639-043e15796137?w=800',
      'https://images.unsplash.com/photo-1456926631375-92c8ce872def?w=800',
    ],
    funFacts: [
      'Snow leopards cannot roar — they purr, hiss, and make a unique "chuffing" sound.',
      'Their thick tails are almost as long as their bodies and are used as a blanket.',
      'They can leap up to 50 feet in a single bound.',
      'Only about 4,000–6,500 remain in the wild.',
    ],
  },
  {
    name: 'Red Panda',
    scientificName: 'Ailurus fulgens',
    category: 'Mammals',
    habitat: 'Eastern Himalayas — temperate forests of Nepal, India, Bhutan, Myanmar, and China',
    diet: 'Omnivore — primarily bamboo, but also berries, mushrooms, and insects',
    lifespan: '8–12 years',
    description: 'The red panda is a small, arboreal mammal with reddish-brown fur and a long bushy tail. Despite its name, it is not closely related to the giant panda. It was actually the first animal to be called "panda."',
    conservationStatus: 'Endangered',
    images: [
      'https://images.unsplash.com/photo-1591382386627-349b692688ff?w=800',
      'https://images.unsplash.com/photo-1590692464430-d tried?w=800',
    ],
    funFacts: [
      'Red pandas were named "panda" nearly 50 years before the giant panda.',
      'They have a false thumb — an extended wrist bone — to help grip bamboo.',
      'Red pandas spend most of their lives in trees and even sleep there.',
      'Their red fur provides camouflage in the moss-covered trees of their habitat.',
    ],
  },
  {
    name: 'Gray Wolf',
    scientificName: 'Canis lupus',
    category: 'Mammals',
    habitat: 'North America, Europe, Asia — forests, tundra, grasslands, deserts',
    diet: 'Carnivore — deer, elk, moose, bison, and smaller mammals',
    lifespan: '6–8 years in the wild',
    description: 'The gray wolf is the largest wild member of the Canidae family. They are highly social animals that live in packs with complex hierarchies and cooperative hunting strategies.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=800',
      'https://images.unsplash.com/photo-1574870111867-089730e5a72b?w=800',
    ],
    funFacts: [
      'Wolf packs can include up to 36 members but typically average 5–10.',
      'Wolves can run at speeds up to 40 mph in short bursts.',
      'A wolf\'s howl can be heard up to 10 miles away in open terrain.',
      'They have about 200 million scent cells — humans have only 5 million.',
    ],
  },
  {
    name: 'Giant Panda',
    scientificName: 'Ailuropoda melanoleuca',
    category: 'Mammals',
    habitat: 'Central China — mountainous bamboo forests of Sichuan, Shaanxi, and Gansu',
    diet: 'Herbivore — 99% bamboo (up to 84 lbs per day)',
    lifespan: '20–30 years',
    description: 'The giant panda is a beloved bear species native to China, recognized worldwide for its distinctive black and white coloring. Once on the brink of extinction, conservation efforts have improved their numbers.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=800',
      'https://images.unsplash.com/photo-1527118732049-c88155f2107c?w=800',
    ],
    funFacts: [
      'Pandas spend 10–16 hours a day eating bamboo.',
      'A newborn panda is about the size of a stick of butter.',
      'They have a special bone in their wrists that works like a thumb for gripping bamboo.',
      'There are about 1,864 giant pandas left in the wild.',
    ],
  },

  // ==================== BIRDS ====================
  {
    name: 'Bald Eagle',
    scientificName: 'Haliaeetus leucocephalus',
    category: 'Birds',
    habitat: 'North America — near large bodies of open water with old-growth trees',
    diet: 'Carnivore — fish (primary), waterfowl, small mammals',
    lifespan: '20–30 years in the wild',
    description: 'The bald eagle is the national bird of the United States. These magnificent raptors have wingspans reaching over 7 feet and are known for their incredible eyesight and powerful talons.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=800',
      'https://images.unsplash.com/photo-1591608971362-f08b2a75731a?w=800',
    ],
    funFacts: [
      'Bald eagles can see fish from a mile away.',
      'Their nests can weigh up to 2 tons and span 10 feet across.',
      'They can fly at speeds up to 100 mph when diving.',
      'Bald eagles mate for life.',
    ],
  },
  {
    name: 'Peacock',
    scientificName: 'Pavo cristatus',
    category: 'Birds',
    habitat: 'South Asia — forests and farmland in India, Sri Lanka, and Pakistan',
    diet: 'Omnivore — seeds, insects, fruits, small reptiles',
    lifespan: '15–20 years',
    description: 'The Indian peacock is one of the most spectacular birds in the world, famous for the male\'s extravagant tail feathers. The iridescent "eye" patterns on their feathers are used in courtship displays.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1524678714210-9917a6c619c2?w=800',
      'https://images.unsplash.com/photo-1513125370-3460ebe3401c?w=800',
    ],
    funFacts: [
      'Only the males are called "peacocks" — females are called "peahens."',
      'A peacock\'s tail can make up 60% of its body length.',
      'Their feathers contain microscopic crystal-like structures that reflect light.',
      'Peacocks are the national bird of India.',
    ],
  },
  {
    name: 'Atlantic Puffin',
    scientificName: 'Fratercula arctica',
    category: 'Birds',
    habitat: 'North Atlantic — coastal cliffs of Iceland, Norway, UK, and eastern Canada',
    diet: 'Carnivore — small fish (herring, sand eels, capelin)',
    lifespan: '20–25 years',
    description: 'Nicknamed the "Clown of the Sea" for their colorful beaks, Atlantic puffins are small seabirds that spend most of their lives on open ocean and return to coastal cliffs to breed.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1553964767-65ab0f4db3c0?w=800',
      'https://images.unsplash.com/photo-1591703610498-3d77fe0279ef?w=800',
    ],
    funFacts: [
      'Puffins can carry 10 or more fish in their beaks at once.',
      'They flap their wings up to 400 times per minute.',
      'Puffins mate for life and return to the same burrow each year.',
      'They can dive to depths of 200 feet to catch fish.',
    ],
  },
  {
    name: 'Harpy Eagle',
    scientificName: 'Harpia harpyja',
    category: 'Birds',
    habitat: 'Central and South America — tropical lowland rainforests',
    diet: 'Carnivore — sloths, monkeys, opossums, and large birds',
    lifespan: '25–35 years',
    description: 'The harpy eagle is one of the largest and most powerful eagles in the world. Named after the harpies of Greek mythology, these apex predators have talons the size of grizzly bear claws.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1597030169673-4addbbcab12c?w=800',
    ],
    funFacts: [
      'Harpy eagle talons are 5 inches long — bigger than a grizzly bear\'s claws.',
      'They can snatch monkeys weighing up to 17 lbs from treetops.',
      'Their wingspan reaches up to 7.5 feet.',
      'Harpy eagles can turn their head 180 degrees.',
    ],
  },
  {
    name: 'Emperor Penguin',
    scientificName: 'Aptenodytes forsteri',
    category: 'Birds',
    habitat: 'Antarctica — sea ice and surrounding cold waters',
    diet: 'Carnivore — fish, krill, squid',
    lifespan: '15–20 years',
    description: 'The emperor penguin is the tallest and heaviest of all living penguin species, standing nearly 4 feet tall. They breed during the Antarctic winter, enduring temperatures of -60°C.',
    conservationStatus: 'Near Threatened',
    images: [
      'https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?w=800',
      'https://images.unsplash.com/photo-1598439210625-5067c578f3f6?w=800',
    ],
    funFacts: [
      'Male emperor penguins incubate eggs on their feet for 65 days without eating.',
      'They can dive to depths of over 1,800 feet.',
      'Emperor penguins huddle together in groups of thousands to stay warm.',
      'They can hold their breath for over 20 minutes.',
    ],
  },

  // ==================== REPTILES ====================
  {
    name: 'Komodo Dragon',
    scientificName: 'Varanus komodoensis',
    category: 'Reptiles',
    habitat: 'Indonesia — islands of Komodo, Rinca, Flores, and Gili Motang',
    diet: 'Carnivore — deer, pigs, water buffalo, and other large prey',
    lifespan: '30 years',
    description: 'The Komodo dragon is the world\'s largest living lizard, growing up to 10 feet long and weighing up to 150 lbs. They are ambush predators with venomous bites.',
    conservationStatus: 'Endangered',
    images: [
      'https://images.unsplash.com/photo-1577971132993-3e5c5b0bfb43?w=800',
      'https://images.unsplash.com/photo-1504450874802-0ba2bcd659e0?w=800',
    ],
    funFacts: [
      'Komodo dragons have venom glands that lower blood pressure and prevent clotting.',
      'They can eat up to 80% of their body weight in a single meal.',
      'Young Komodo dragons live in trees to avoid being eaten by adults.',
      'They can detect carrion from up to 6 miles away.',
    ],
  },
  {
    name: 'Green Sea Turtle',
    scientificName: 'Chelonia mydas',
    category: 'Reptiles',
    habitat: 'Tropical and subtropical oceans worldwide — coral reefs, bays, and coastal waters',
    diet: 'Herbivore (as adults) — seagrass and algae',
    lifespan: '80+ years',
    description: 'The green sea turtle is one of the largest sea turtles, named for the green color of its body fat. They migrate incredible distances between feeding and nesting grounds.',
    conservationStatus: 'Endangered',
    images: [
      'https://images.unsplash.com/photo-1591025207163-942350e47db2?w=800',
      'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?w=800',
    ],
    funFacts: [
      'Green sea turtles can hold their breath for up to 5 hours while sleeping.',
      'They migrate over 1,400 miles between feeding and nesting grounds.',
      'Temperature determines the sex of hatchlings — warmer nests produce females.',
      'They have been on Earth for over 100 million years — since the age of dinosaurs.',
    ],
  },
  {
    name: 'King Cobra',
    scientificName: 'Ophiophagus hannah',
    category: 'Reptiles',
    habitat: 'Southeast Asia — forests, bamboo thickets, and mangrove swamps of India, China, and Indonesia',
    diet: 'Carnivore — primarily other snakes (including venomous species)',
    lifespan: '20 years',
    description: 'The king cobra is the world\'s longest venomous snake, reaching lengths of up to 18 feet. Despite its fearsome reputation, it is generally shy and avoids confrontation with humans.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1531386151447-fd76ad50012f?w=800',
    ],
    funFacts: [
      'The king cobra\'s scientific name means "snake eater" — they primarily eat other snakes.',
      'They can raise up to one-third of their body off the ground when threatened.',
      'King cobras are the only snakes that build nests for their eggs.',
      'A single bite delivers enough venom to kill an elephant.',
    ],
  },
  {
    name: 'Chameleon',
    scientificName: 'Chamaeleonidae',
    category: 'Reptiles',
    habitat: 'Africa, Madagascar, southern Europe, and South Asia — rainforests, savannas, and deserts',
    diet: 'Insectivore — crickets, flies, grasshoppers, and other insects',
    lifespan: '5–10 years',
    description: 'Chameleons are famous for their ability to change color, their independently mobile eyes, and their extremely long, projecting tongues for catching prey. There are over 200 species.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1515439371519-3e839e653032?w=800',
      'https://images.unsplash.com/photo-1585095595205-e68428a9e205?w=800',
    ],
    funFacts: [
      'Chameleons don\'t change color to blend in — they do it to communicate and regulate temperature.',
      'Their tongues can be twice their body length and strike prey in 0.07 seconds.',
      'Each eye can move independently, giving them 360-degree vision.',
      'They can see ultraviolet light.',
    ],
  },
  {
    name: 'Saltwater Crocodile',
    scientificName: 'Crocodylus porosus',
    category: 'Reptiles',
    habitat: 'Southeast Asia, Australia — coastal waters, rivers, estuaries, and mangrove swamps',
    diet: 'Carnivore — fish, birds, mammals, and other reptiles',
    lifespan: '70+ years',
    description: 'The saltwater crocodile is the largest living reptile, with males reaching up to 23 feet long and weighing over 2,200 lbs. They are apex predators with the strongest bite force of any animal.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1585498876927-1e12f1500e17?w=800',
    ],
    funFacts: [
      'Their bite force is 3,700 psi — the strongest of any living animal.',
      'Saltwater crocs can swim at speeds of 15–18 mph.',
      'They can go months without eating.',
      'Saltwater crocodiles have been spotted 600 miles out at sea.',
    ],
  },

  // ==================== AQUATIC ====================
  {
    name: 'Blue Whale',
    scientificName: 'Balaenoptera musculus',
    category: 'Aquatic',
    habitat: 'All major oceans — from Arctic to Antarctic waters',
    diet: 'Carnivore — krill (up to 6 tons per day)',
    lifespan: '80–90 years',
    description: 'The blue whale is the largest animal ever known to have existed on Earth. At up to 100 feet long and 200 tons, they are larger than any dinosaur. Their hearts are the size of a small car.',
    conservationStatus: 'Endangered',
    images: [
      'https://images.unsplash.com/photo-1568430462989-44163eb1752f?w=800',
    ],
    funFacts: [
      'A blue whale\'s heart is the size of a Volkswagen Beetle.',
      'Their tongue alone can weigh as much as an elephant.',
      'Blue whale calves gain about 200 lbs per day in their first year.',
      'Their calls can be heard by other whales up to 1,000 miles away.',
    ],
  },
  {
    name: 'Great White Shark',
    scientificName: 'Carcharodon carcharias',
    category: 'Aquatic',
    habitat: 'Coastal and offshore waters worldwide — temperate and tropical oceans',
    diet: 'Carnivore — seals, sea lions, fish, dolphins, sea turtles',
    lifespan: '70+ years',
    description: 'The great white shark is one of the ocean\'s most formidable predators. Growing up to 20 feet long, they have over 300 serrated teeth arranged in rows and can detect a drop of blood from 3 miles away.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1560275619-4662e36fa65c?w=800',
      'https://images.unsplash.com/photo-1564731071754-001b53a902fb?w=800',
    ],
    funFacts: [
      'Great whites can detect one drop of blood in 25 gallons of water.',
      'They can breach completely out of the water when attacking prey.',
      'Sharks don\'t have bones — their skeletons are made of cartilage.',
      'They may go through over 20,000 teeth in their lifetime.',
    ],
  },
  {
    name: 'Octopus',
    scientificName: 'Octopoda',
    category: 'Aquatic',
    habitat: 'All oceans — coral reefs, pelagic waters, and the deep sea floor',
    diet: 'Carnivore — crabs, clams, mussels, small fish',
    lifespan: '1–5 years (varies by species)',
    description: 'Octopuses are among the most intelligent invertebrates. They have three hearts, blue blood, eight arms lined with suckers, and the ability to change color, texture, and shape in milliseconds.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1545671913-b89ac1b4ac10?w=800',
    ],
    funFacts: [
      'Octopuses have three hearts and blue blood.',
      'They can squeeze through any opening larger than their beak — their only hard part.',
      'Some octopuses use coconut shells as portable shelters — tool use!',
      'They can change color and texture in just 0.3 seconds.',
    ],
  },
  {
    name: 'Seahorse',
    scientificName: 'Hippocampus',
    category: 'Aquatic',
    habitat: 'Tropical and temperate shallow waters worldwide — seagrass beds, coral reefs, mangroves',
    diet: 'Carnivore — tiny crustaceans and plankton (up to 3,000 per day)',
    lifespan: '1–5 years',
    description: 'Seahorses are unique fish with horse-like heads, prehensile tails, and upright swimming. They are one of the only animals where the males carry and give birth to young.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1597176421044-e2bfb4d44e27?w=800',
    ],
    funFacts: [
      'Male seahorses carry the babies in a brood pouch and give birth.',
      'They have no stomach — food passes through their digestive system very quickly.',
      'Seahorses mate for life and greet each other every morning with a dance.',
      'They can independently move each eye in different directions.',
    ],
  },
  {
    name: 'Manta Ray',
    scientificName: 'Mobula birostris',
    category: 'Aquatic',
    habitat: 'Tropical and subtropical oceans worldwide — coral reefs, coastal waters, open ocean',
    diet: 'Filter feeder — plankton and small fish',
    lifespan: '40–50 years',
    description: 'Manta rays are the largest rays in the world, with wingspans reaching up to 29 feet. They are gentle giants that glide through the ocean filtering plankton from the water.',
    conservationStatus: 'Vulnerable',
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    ],
    funFacts: [
      'Manta rays have the largest brain of all fish, relative to body size.',
      'They can recognize themselves in mirrors — a sign of self-awareness.',
      'Each manta ray has a unique pattern on its belly, like a fingerprint.',
      'They can leap up to 7 feet out of the water.',
    ],
  },

  // ==================== INSECTS ====================
  {
    name: 'Monarch Butterfly',
    scientificName: 'Danaus plexippus',
    category: 'Insects',
    habitat: 'North America — milkweed fields; winters in central Mexico and coastal California',
    diet: 'Herbivore (larva) — milkweed; Nectarivore (adult) — flower nectar',
    lifespan: '2–6 weeks (up to 8 months for migratory generation)',
    description: 'Monarch butterflies are famous for their epic multi-generational migration of up to 3,000 miles from North America to Mexico. Their iconic orange and black patterns warn predators of their toxicity.',
    conservationStatus: 'Endangered',
    images: [
      'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=800',
      'https://images.unsplash.com/photo-1597220869819-9247f12c8d17?w=800',
    ],
    funFacts: [
      'Monarchs migrate up to 3,000 miles — and it takes 4 generations to complete.',
      'They are poisonous to predators due to toxins from milkweed.',
      'A monarch\'s wings beat about 5–12 times per second.',
      'They navigate using the sun and Earth\'s magnetic field.',
    ],
  },
  {
    name: 'Atlas Moth',
    scientificName: 'Attacus atlas',
    category: 'Insects',
    habitat: 'Southeast Asia — tropical and subtropical forests of China, India, Malaysia, and Indonesia',
    diet: 'Herbivore (larva) — citrus, guava, and cinnamon leaves; Adults do not eat',
    lifespan: '1–2 weeks (adult stage)',
    description: 'The Atlas moth is the largest moth species in the world, with a wingspan of up to 12 inches. Adults have no mouths and live only to mate — they survive on energy stored as caterpillars.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1600694538090-52049b028f29?w=800',
    ],
    funFacts: [
      'Atlas moths have no mouths — they cannot eat and survive only 1–2 weeks as adults.',
      'Their wingspan can reach 12 inches, the largest of any moth.',
      'The tips of their wings resemble snake heads to scare off predators.',
      'In Taiwan, their cocoons are used as small purses.',
    ],
  },
  {
    name: 'Hercules Beetle',
    scientificName: 'Dynastes hercules',
    category: 'Insects',
    habitat: 'Central and South America — tropical rainforests from Mexico to Bolivia',
    diet: 'Herbivore — rotting fruit and tree sap',
    lifespan: '1–3 years (including larval stage)',
    description: 'The Hercules beetle is one of the largest flying insects in the world and the longest of all beetles. Males sport enormous horn-like pincers used in fights with rival males.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1568805553-dbb7cfb22989?w=800',
    ],
    funFacts: [
      'Hercules beetles can lift up to 850 times their own body weight.',
      'Males can reach 7 inches long, including their horns.',
      'Their wing cases change color with humidity — from green to black.',
      'Larvae spend up to 2 years underground before becoming adults.',
    ],
  },
  {
    name: 'Praying Mantis',
    scientificName: 'Mantis religiosa',
    category: 'Insects',
    habitat: 'Worldwide (temperate and tropical) — gardens, forests, grasslands, and deserts',
    diet: 'Carnivore — insects, spiders, and even small frogs and lizards',
    lifespan: '6–12 months',
    description: 'Praying mantises are formidable predators with triangular heads, bulging eyes, and lightning-fast raptorial forelegs. They are the only insects that can turn their heads 180 degrees.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1585155770913-5b1e9e885821?w=800',
    ],
    funFacts: [
      'Females sometimes eat the male during or after mating.',
      'They are the only insects that can look over their own shoulders (180° head rotation).',
      'Mantises have five eyes — two large compound eyes and three small simple eyes.',
      'They can strike their prey in just 50–70 milliseconds.',
    ],
  },
  {
    name: 'Firefly',
    scientificName: 'Lampyridae',
    category: 'Insects',
    habitat: 'Worldwide (temperate and tropical) — marshes, forests, meadows, and fields near water',
    diet: 'Omnivore (larva) — snails, worms; Nectarivore or non-feeding (adult)',
    lifespan: '2 months (adult stage)',
    description: 'Fireflies, also known as lightning bugs, are beetles that produce bioluminescent light from their abdomens. Their light is the most efficient in the world — producing almost no heat.',
    conservationStatus: 'Least Concern',
    images: [
      'https://images.unsplash.com/photo-1566228015668-4c45dbc4e2f5?w=800',
    ],
    funFacts: [
      'Firefly light is nearly 100% efficient — almost no energy is lost as heat.',
      'There are over 2,000 species of fireflies worldwide.',
      'Each species has a unique flash pattern used to attract mates.',
      'Some firefly species synchronize their flashes with nearby fireflies.',
    ],
  },
];

const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding...');

    // Clear existing data
    await Animal.deleteMany({});
    await User.deleteMany({});
    console.log('🗑️  Cleared existing data...');

    // Insert animals
    const insertedAnimals = await Animal.insertMany(animals);
    console.log(`🐾 Inserted ${insertedAnimals.length} animals`);

    // Create default admin user
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@animaldex.com',
      password: 'admin123',
      role: 'admin',
    });
    console.log(`👤 Created admin user: ${adminUser.email}`);

    // Print summary
    console.log('\n📊 Seed Summary:');
    const categories = ['Mammals', 'Birds', 'Reptiles', 'Aquatic', 'Insects'];
    for (const cat of categories) {
      const count = animals.filter((a) => a.category === cat).length;
      console.log(`   ${cat}: ${count} animals`);
    }
    console.log(`\n🔑 Admin Login Credentials:`);
    console.log(`   Email: admin@animaldex.com`);
    console.log(`   Password: admin123`);

    console.log('\n✅ Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDB();
