// lib/mock-trips.ts
export type Trip = {
    id: string
    client: string
    destination: string
    start: string // YYYY-MM-DD
    end: string
    guests: number
    pickup: string
    status: "confirmed" | "pending" | "inquiry"
    guide: string
    vehicle: string
    notes: string
}

export const trips: Trip[] = [
    { id: "t1", client: "Thompson Carter", destination: "Maasai Mara", start: "2026-11-28", end: "2026-12-02", guests: 4, pickup: "07:00 · Wilson Airport", status: "confirmed", guide: "Joseph K.", vehicle: "Land Cruiser KDB 214X", notes: "Vegetarian meals. Celebrating an anniversary." },
    { id: "t2", client: "Harris Reynolds", destination: "Amboseli", start: "2026-12-01", end: "2026-12-04", guests: 2, pickup: "06:30 · Nairobi CBD", status: "confirmed", guide: "Peter M.", vehicle: "Land Cruiser KCY 880L", notes: "Photography focus, early game drives." },
    { id: "t3", client: "Laura Mitchell", destination: "Tsavo East & West", start: "2026-12-05", end: "2026-12-08", guests: 6, pickup: "08:00 · Westlands", status: "pending", guide: "Unassigned", vehicle: "Unassigned", notes: "Awaiting deposit." },
    { id: "t4", client: "David Ortiz", destination: "Lake Nakuru", start: "2026-12-06", end: "2026-12-07", guests: 3, pickup: "07:30 · Karen", status: "confirmed", guide: "Joseph K.", vehicle: "Land Cruiser KDB 214X", notes: "Family with two kids." },
    { id: "t5", client: "Maria Mayfield", destination: "Diani Beach", start: "2026-12-12", end: "2026-12-16", guests: 2, pickup: "JKIA arrivals", status: "inquiry", guide: "Unassigned", vehicle: "Unassigned", notes: "Wants a quote with flights." },
]



export type Blog = {
    id: string;
    title: string;
    slug: string;
    description: string;
    date: string;
    author: string;
    category: string;
    readTime: string;
    image: string;
    featured: boolean;
    destinations: string[];
    content: {
        heading: string;
        body: string;
    }[];
    funFacts: string[];
    travelTips: string[];
};

export const blogs: Blog[] = [
    {
        id: "1",
        title: "The Great Migration: Witnessing One of Africa's Greatest Wildlife Spectacles",
        slug: "east-africa-great-migration",
        description:
            "Discover the breathtaking journey of wildebeest across the legendary plains of the Maasai Mara and Serengeti, and experience one of Africa's most extraordinary wildlife spectacles.",
        date: "2026-12-03",
        author: "Fruitfulness Travel Team",
        category: "Wildlife & Safari",
        readTime: "7 min read",
        image:
            "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&auto=format&fit=crop&q=85",
        featured: true,
        destinations: [
            "Maasai Mara, Kenya",
            "Serengeti National Park, Tanzania",
            "Ngorongoro Conservation Area, Tanzania",
            "Amboseli National Park, Kenya",
        ],
        content: [
            {
                heading: "An extraordinary wildlife experience",
                body:
                    "East Africa is home to one of the world's most remarkable wildlife spectacles: the Great Migration. Every year, enormous herds of wildebeest and zebras move across the Serengeti ecosystem in search of fresh grazing and water. Their journey takes them between Tanzania's Serengeti National Park and Kenya's Maasai Mara National Reserve."
            },
            {
                heading: "Explore the Maasai Mara",
                body:
                    "Kenya's Maasai Mara offers breathtaking open grasslands, diverse wildlife and unforgettable safari experiences. Visitors can encounter lions, elephants, cheetahs, giraffes and numerous other species while exploring the reserve with experienced guides."
            },
            {
                heading: "Discover Tanzania's Serengeti",
                body:
                    "Across the border, Tanzania's Serengeti provides vast landscapes and remarkable wildlife viewing opportunities. Its diverse ecosystems support large populations of grazing animals and predators, making it an incredible destination throughout the year."
            },
            {
                heading: "Beyond the migration",
                body:
                    "Extend your safari by visiting the Ngorongoro Conservation Area or Amboseli National Park. These destinations offer unique landscapes, extraordinary biodiversity and opportunities to experience East Africa's natural beauty."
            },
        ],
        funFacts: [
            "The Great Migration involves approximately 1.5 million wildebeest, alongside hundreds of thousands of other grazing animals.",
            "Mount Kilimanjaro is Africa's highest mountain, rising approximately 5,895 metres above sea level.",
            "The Big Five refers to lions, leopards, elephants, buffaloes and rhinoceroses.",
        ],
        travelTips: [
            "Plan approximately 4–7 days for a safari experience.",
            "July to October is generally a popular period for migration viewing in the Maasai Mara.",
            "Book accommodation and guided game drives in advance during peak seasons.",
            "Migration movements depend on rainfall, so wildlife sightings cannot be guaranteed.",
        ],
    },
    {
        id: "2",
        title: "Paradise Found: Discovering the Beautiful Beaches of Kenya and Zanzibar",
        slug: "east-africa-coastal-paradise",
        description:
            "From the white sandy beaches of Diani to the historic streets of Zanzibar, discover the magic of East Africa's Indian Ocean coastline, tropical islands and rich Swahili heritage.",
        date: "2026-12-03",
        author: "Fruitfulness Travel Team",
        category: "Beach & Leisure",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=1200&auto=format&fit=crop&q=85",
        featured: true,
        destinations: [
            "Diani Beach, Kenya",
            "Watamu, Kenya",
            "Lamu Island, Kenya",
            "Stone Town, Zanzibar",
            "Nungwi, Zanzibar",
        ],
        content: [
            {
                heading: "Discover East Africa's coastline",
                body:
                    "East Africa's Indian Ocean coastline is a destination filled with beautiful beaches, tropical islands, traditional fishing communities and fascinating coastal history. Its warm waters and diverse coastal landscapes make it an excellent choice for travellers seeking relaxation and adventure."
            },
            {
                heading: "Experience Kenya's coastal beauty",
                body:
                    "Diani Beach attracts visitors with its white sands, palm trees and clear ocean waters. Further north, Watamu offers marine biodiversity, beautiful coral reefs and opportunities to discover Kenya's coastal ecosystems."
            },
            {
                heading: "Explore the historic island of Zanzibar",
                body:
                    "Zanzibar introduces travellers to a fascinating blend of Swahili, Arab and other cultural influences. Stone Town features historic buildings, traditional architecture, narrow streets and colourful local markets."
            },
            {
                heading: "Experience the magic of Lamu",
                body:
                    "Lamu Island offers a slower pace of life, traditional dhow sailing heritage and beautiful Swahili architecture. Its historic old town provides a fascinating glimpse into East Africa's coastal history."
            },
        ],
        funFacts: [
            "Zanzibar is internationally associated with cloves, cinnamon, nutmeg and other spices.",
            "Lamu Old Town is a UNESCO World Heritage Site.",
            "Watamu Marine National Park protects important coral reef and marine ecosystems.",
        ],
        travelTips: [
            "Allow approximately 4–7 days for a coastal holiday.",
            "Visit Diani, Watamu or Lamu for different coastal experiences.",
            "Combine a Kenyan coastal holiday with Zanzibar if your schedule allows.",
            "Check local marine conditions before arranging ocean activities.",
        ],
    },
    {
        id: "3",
        title: "Into the Heart of the Rainforest: Exploring Uganda's Natural Wonders",
        slug: "exploring-ugandas-natural-wonders",
        description:
            "Discover Uganda's breathtaking rainforests, mountain landscapes, beautiful lakes and remarkable wildlife, from the gorilla habitats of Bwindi to the spectacular Murchison Falls.",
        date: "2026-12-03",
        author: "Fruitfulness Travel Team",
        category: "Nature & Adventure",
        readTime: "7 min read",
        image:
            "https://images.unsplash.com/photo-1511497584788-876760111969?w=1200&auto=format&fit=crop&q=85",
        featured: false,
        destinations: [
            "Bwindi Impenetrable National Park, Uganda",
            "Lake Bunyonyi, Uganda",
            "Murchison Falls National Park, Uganda",
            "Queen Elizabeth National Park, Uganda",
            "Kibale National Park, Uganda",
        ],
        content: [
            {
                heading: "Welcome to the Pearl of Africa",
                body:
                    "Often called the Pearl of Africa, Uganda is a destination filled with extraordinary natural beauty. From mist-covered mountains to spectacular waterfalls, the country offers a remarkable variety of landscapes and wildlife experiences."
            },
            {
                heading: "Discover Bwindi Impenetrable Forest",
                body:
                    "Bwindi Impenetrable National Park protects a significant population of endangered mountain gorillas. Visitors can participate in carefully regulated gorilla trekking experiences led by trained guides while learning about the importance of wildlife conservation."
            },
            {
                heading: "Experience the beauty of Lake Bunyonyi",
                body:
                    "Surrounded by rolling green hills, Lake Bunyonyi is famous for its beautiful islands and peaceful scenery. It is an excellent destination for travellers seeking relaxation and opportunities to explore Uganda's countryside."
            },
            {
                heading: "Witness the power of Murchison Falls",
                body:
                    "Murchison Falls National Park is home to the spectacular Murchison Falls, where the Nile passes through a narrow rocky gorge. The surrounding park offers wildlife viewing, birdwatching and beautiful river landscapes."
            },
        ],
        funFacts: [
            "Uganda is home to a significant proportion of the world's remaining mountain gorillas.",
            "Murchison Falls is formed where the Nile passes through a narrow rocky gorge.",
            "Lake Bunyonyi is famous for its numerous islands and surrounding terraced hills.",
        ],
        travelTips: [
            "Allow approximately 5–8 days to explore Uganda's major natural attractions.",
            "Arrange gorilla trekking permits well in advance.",
            "Combine Bwindi with Lake Bunyonyi and Queen Elizabeth National Park.",
            "Follow your guides' instructions and all wildlife conservation guidelines.",
        ],
    },
    {
        id: "4",
        title: "The Land of a Thousand Hills: Discovering Rwanda's Beautiful Landscapes and Culture",
        slug: "discovering-rwanda-land-of-a-thousand-hills",
        description:
            "Explore Rwanda's breathtaking green hills, remarkable wildlife, vibrant cities and inspiring cultural heritage, from Volcanoes National Park to the beautiful shores of Lake Kivu.",
        date: "2026-12-03",
        author: "Fruitfulness Travel Team",
        category: "Culture & Exploration",
        readTime: "6 min read",
        image:
            "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1200&auto=format&fit=crop&q=85",
        featured: false,
        destinations: [
            "Volcanoes National Park, Rwanda",
            "Lake Kivu, Rwanda",
            "Kigali, Rwanda",
            "Akagera National Park, Rwanda",
            "Nyungwe National Park, Rwanda",
        ],
        content: [
            {
                heading: "Welcome to the Land of a Thousand Hills",
                body:
                    "Rwanda is one of East Africa's most fascinating travel destinations. Known as the Land of a Thousand Hills, the country is characterised by rolling green landscapes, picturesque countryside and beautiful volcanic mountains."
            },
            {
                heading: "Explore Kigali",
                body:
                    "Kigali offers a combination of modern urban development, cultural attractions, local markets and historical landmarks. Visitors can discover Rwanda's heritage, experience local cuisine and explore the city's vibrant atmosphere."
            },
            {
                heading: "Discover Volcanoes National Park",
                body:
                    "Volcanoes National Park is one of Rwanda's most remarkable natural attractions. Located within the Virunga mountain range, it is famous for mountain gorilla conservation and spectacular volcanic landscapes."
            },
            {
                heading: "Relax along Lake Kivu",
                body:
                    "Lake Kivu is a beautiful freshwater destination surrounded by green hills and lakeside communities. Its scenic shoreline offers opportunities for relaxation, sightseeing and discovering local culture."
            },
            {
                heading: "Experience Rwanda's wildlife conservation",
                body:
                    "Akagera National Park and Nyungwe National Park offer contrasting ecosystems, from savannah plains and wetlands to lush tropical rainforests. Both provide excellent opportunities to discover Rwanda's natural heritage."
            },
        ],
        funFacts: [
            "Rwanda's nickname, the Land of a Thousand Hills, reflects its rolling green landscapes.",
            "Nyungwe National Park is home to diverse primates, birds and plant species.",
            "Akagera National Park has experienced major wildlife restoration efforts, including the return of lions and rhinos.",
        ],
        travelTips: [
            "Allow approximately 4–6 days to explore Rwanda's major destinations.",
            "Combine Kigali, Volcanoes National Park and Lake Kivu.",
            "Arrange gorilla trekking permits before travelling.",
            "Allow sufficient time for road journeys between destinations.",
        ],
    },
];
