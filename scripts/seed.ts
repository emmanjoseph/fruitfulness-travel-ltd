// scripts/seed.ts
import { Client, TablesDB, Query, ID } from "node-appwrite";

// ── set these two to match your table ─────────────────────────
const ACCOMMODATION_KEY = "accommodation";
const HAS_FLAGS = false;

const client = new Client()
    .setEndpoint(process.env.APPWRITE_ENDPOINT!)
    .setProject(process.env.APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const tablesDB = new TablesDB(client);
const databaseId = process.env.APPWRITE_DATABASE_ID!;
const tableId = process.env.APPWRITE_TABLE_ID!; // copy icon next to the table name in the console

type TourType = "beach" | "mountains" | "wildlife" | "cultural";
type Day = [title: string, location: string, description: string];
type Tour = {
    name: string; slug: string; type: TourType; price: number; duration: string;
    summary: string; overview: string; highlights: string[]; season: string[];
    tags: string[]; transport: string; accommodation: string;
    extra?: string[]; days: Day[];
};

const COVERS: Record<TourType, string> = {
    beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&auto=format&fit=crop&q=60",
    mountains: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200&auto=format&fit=crop&q=60",
    wildlife: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200&auto=format&fit=crop&q=60",
    cultural: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200&auto=format&fit=crop&q=60",
};

const BASE_INCLUSIONS = [
    "Accommodation as per itinerary",
    "Meals as per itinerary",
    "Professional English-speaking driver-guide",
    "Bottled drinking water during activities",
];
const BASE_EXCLUSIONS = [
    "International flights",
    "Travel and medical insurance",
    "Visa fees",
    "Tips and gratuities",
    "Personal expenses and optional activities",
];

const tours: Tour[] = [
    {
        name: "Maasai Mara Classic Safari", slug: "maasai-mara-classic", type: "wildlife",
        price: 780, duration: "3 days / 2 nights",
        summary: "Three days of big-cat country on the Mara plains, with Rift Valley views on the way.",
        overview: "A short, high-impact safari to Kenya's most famous reserve. Spend two full days on game drives in search of lions, elephants and herds of plains game, and see the Mara River in migration season.",
        highlights: ["Big Five game viewing", "Mara River crossings (July to October)", "Rift Valley viewpoint", "Sundowner on the savannah"],
        season: ["Jul–Oct", "Jan–Feb"], tags: ["safari", "big five", "migration"],
        transport: "4x4 safari vehicle with pop-up roof",
        accommodation: "Tented camp or lodge, full board",
        extra: ["Reserve entry fees", "Game drives"],
        days: [
            ["Nairobi to the Mara", "Maasai Mara", "Drive via the Great Rift Valley viewpoint, lunch at camp and an evening game drive."],
            ["Full-day Game Drives", "Maasai Mara", "Sunrise and afternoon drives across the plains. Optional hot-air balloon flight at extra cost."],
            ["Morning Drive and Return", "Nairobi", "A final game drive before the journey back to Nairobi."],
        ],
    },
    {
        name: "Diani Beach Escape", slug: "diani-beach-escape", type: "beach",
        price: 650, duration: "5 days / 4 nights",
        summary: "Five relaxed days on Kenya's south coast with snorkelling, dhow sailing and forest wildlife.",
        overview: "Unwind on the white sands of Diani, then explore the reef, the Shimba Hills and the colobus-filled coastal forest. A balanced mix of beach time and light adventure.",
        highlights: ["Snorkelling and dolphins at Kisite-Mpunguti Marine Park", "Sunset dhow cruise", "Colobus monkey forest walk", "Shimba Hills excursion"],
        season: ["Jan–Mar", "Jul–Oct"], tags: ["beach", "snorkelling", "relaxation"],
        transport: "Private vehicle transfers on the coast",
        accommodation: "Beachfront resort, bed and breakfast",
        extra: ["Marine park fees", "Dhow cruise"],
        days: [
            ["Arrival in Diani", "Diani", "Meet your guide, transfer to the resort and settle in. Evening free on the beach."],
            ["Kisite-Mpunguti Marine Park", "Shimoni", "Early boat trip to snorkel the reef and look for dolphins, with a seafood lunch on the water."],
            ["Shimba Hills Excursion", "Shimba Hills", "Game drive and forest walk for sable antelope, then a visit to Sheldrick Falls."],
            ["Colobus Forest and Dhow Sunset", "Diani", "Guided walk to see Angolan colobus monkeys, then a sunset dhow cruise."],
            ["Departure", "Diani", "Breakfast, a last swim and transfer to the airport or station."],
        ],
    },
    {
        name: "Kilimanjaro Machame Route", slug: "kilimanjaro-machame-7-days", type: "mountains",
        price: 2350, duration: "7 days / 6 nights",
        summary: "Climb Africa's highest peak on the scenic Machame route over seven days.",
        overview: "A seven-day trek through rainforest, moorland, alpine desert and glacier country to Uhuru Peak. The longer schedule helps with acclimatisation and improves your summit chances.",
        highlights: ["Summit Uhuru Peak (5,895 m)", "Barranco Wall scramble", "Five climate zones in one trek"],
        season: ["Jan–Mar", "Jun–Oct"], tags: ["trekking", "kilimanjaro", "summit"],
        transport: "Transfers from Arusha or Moshi, porters carry gear",
        accommodation: "Mountain camping (tents)",
        extra: ["Park and camping fees", "Porters and cook", "Mountain guides"],
        days: [
            ["Machame Gate to Machame Camp", "Machame", "Trek through montane rainforest to the first camp."],
            ["To Shira Camp", "Shira Plateau", "Climb out of the forest onto the heather and moorland plateau."],
            ["Lava Tower and Barranco", "Barranco", "Climb to Lava Tower to acclimatise, then descend to Barranco Camp."],
            ["Barranco Wall to Karanga", "Karanga", "Scramble up the Barranco Wall and traverse to Karanga Valley."],
            ["To Barafu Camp", "Barafu", "Short trek to base camp. Rest and prepare for the summit push."],
            ["Summit Day", "Uhuru Peak", "Midnight start to reach Uhuru Peak at sunrise, then descend to Mweka Camp."],
            ["Mweka Gate", "Moshi", "Final descent through rainforest and transfer to Moshi or Arusha."],
        ],
    },
    {
        name: "Maasai Cultural Immersion", slug: "maasai-cultural-immersion", type: "cultural",
        price: 480, duration: "3 days / 2 nights",
        summary: "Spend three days with a Maasai community, learning their way of life from the people themselves.",
        overview: "A community-hosted experience built on respect and exchange. Learn about daily life, craft, food and traditions, and walk the bush with Maasai guides.",
        highlights: ["Community-hosted homestead visit", "Beadwork and craft workshop", "Bush walk with Maasai guides", "Storytelling by the fire"],
        season: ["Year-round"], tags: ["culture", "community", "village"],
        transport: "Private vehicle from Nairobi",
        accommodation: "Community guesthouse or camp",
        extra: ["Community visit fees"],
        days: [
            ["Arrival and Welcome", "Maasai community land", "Meet your hosts for a traditional welcome and a tour of the homestead."],
            ["Daily Life and Crafts", "Maasai community land", "Join in everyday activities, try a beadwork workshop and share stories around the fire."],
            ["Bush Walk and Departure", "Maasai community land", "Morning walk with a Maasai guide to learn about plants and wildlife, then return."],
        ],
    },
    {
        name: "Serengeti and Ngorongoro Safari", slug: "serengeti-ngorongoro", type: "wildlife",
        price: 1950, duration: "6 days / 5 nights",
        summary: "Six days across northern Tanzania's finest parks, ending on the floor of Ngorongoro Crater.",
        overview: "From Lake Manyara to the endless Serengeti plains and down into the Ngorongoro Crater, this route covers some of Africa's richest wildlife areas in one trip.",
        highlights: ["Serengeti plains game drives", "Ngorongoro Crater floor", "Olduvai Gorge stop", "Lake Manyara birdlife"],
        season: ["Jun–Oct", "Jan–Mar"], tags: ["safari", "tanzania", "crater"],
        transport: "4x4 safari vehicle, pickup in Arusha",
        accommodation: "Lodges and tented camps, full board",
        extra: ["Park and crater fees", "Game drives"],
        days: [
            ["Arusha to Lake Manyara", "Lake Manyara", "Drive to Lake Manyara and enjoy an afternoon game drive."],
            ["To the Serengeti", "Serengeti", "Travel through the Ngorongoro highlands, stop at Olduvai Gorge and arrive in the Serengeti for an evening drive."],
            ["Full-day Serengeti", "Serengeti", "Dawn and afternoon game drives across the plains in search of big cats and herds."],
            ["Serengeti to Ngorongoro", "Ngorongoro rim", "Morning drive, then travel to the crater rim for sunset views."],
            ["Ngorongoro Crater", "Ngorongoro Crater", "Descend to the crater floor for a full morning of game viewing."],
            ["Return to Arusha", "Arusha", "Drive back to Arusha and onward transfer."],
        ],
    },
    {
        name: "Lamu Island Escape", slug: "lamu-island-escape", type: "beach",
        price: 780, duration: "4 days / 3 nights",
        summary: "Slow down in a car-free island town with dhow sails, Swahili food and quiet beaches.",
        overview: "Lamu's UNESCO-listed Old Town and Shela's long beach make for a relaxed coastal break. Explore on foot, sail by dhow and eat fresh seafood.",
        highlights: ["Lamu Old Town walking tour (UNESCO)", "Dhow sail with snorkelling", "Shela beach sunset", "Swahili cuisine"],
        season: ["Jan–Mar", "Jul–Oct"], tags: ["beach", "island", "swahili"],
        transport: "Domestic flight to Lamu and boat transfers",
        accommodation: "Swahili-style boutique hotel, bed and breakfast",
        extra: ["Dhow sail"],
        days: [
            ["Fly to Lamu", "Lamu", "Morning flight, boat transfer to town and an afternoon stroll through the car-free streets."],
            ["Lamu Old Town", "Lamu", "Guided walk through the Old Town: the fort, museum, carved doors and the donkey sanctuary."],
            ["Dhow Sail to Manda and Shela", "Shela", "Sail by traditional dhow, swim and snorkel, then watch the sunset at Shela beach."],
            ["Departure", "Lamu", "Breakfast and boat and flight back to the mainland."],
        ],
    },
    {
        name: "Mount Kenya Sirimon–Chogoria Trek", slug: "mount-kenya-sirimon-chogoria", type: "mountains",
        price: 1150, duration: "5 days / 4 nights",
        summary: "Trek up one side of Mount Kenya and down the other, summiting Point Lenana at sunrise.",
        overview: "Go up by the gentle Sirimon route and come down the dramatic Chogoria route past glacial lakes. A great high-altitude trek without technical climbing.",
        highlights: ["Sunrise at Point Lenana (4,985 m)", "Sirimon up, Chogoria down", "Alpine moorland and giant lobelias", "Lake Michaelson views"],
        season: ["Jan–Feb", "Jul–Oct"], tags: ["trekking", "hiking", "mountain"],
        transport: "Private 4x4 to the gate, porters carry gear",
        accommodation: "Mountain huts or camping",
        extra: ["Park fees", "Porters and cook"],
        days: [
            ["Nairobi to Sirimon Gate", "Old Moses Camp", "Drive to the gate and trek through forest and moorland to the first camp."],
            ["Acclimatisation Day", "Shipton's Camp", "Trek into the valley beneath the main peaks and rest to adjust to the altitude."],
            ["Summit Day", "Point Lenana", "Pre-dawn climb to Point Lenana for sunrise, then descend to the next camp."],
            ["Lake Michaelson Descent", "Chogoria", "Hike past the gorges and Lake Michaelson down the Chogoria route."],
            ["Exit and Return", "Nairobi", "Final walk to the gate and transfer back to Nairobi."],
        ],
    },
    {
        name: "Amboseli and Tsavo West", slug: "amboseli-tsavo-west", type: "wildlife",
        price: 920, duration: "4 days / 3 nights",
        summary: "Elephants with Kilimanjaro as a backdrop, then springs and lava fields in Tsavo West.",
        overview: "Two very different parks in four days: Amboseli's open plains and big elephant herds, followed by Tsavo West's springs, lava flows and rugged hills.",
        highlights: ["Elephant herds with Kilimanjaro views", "Mzima Springs hippos", "Shetani lava flows", "Observation Hill panorama"],
        season: ["Jun–Oct", "Jan–Feb"], tags: ["safari", "elephants", "tsavo"],
        transport: "4x4 safari vehicle with pop-up roof",
        accommodation: "Lodge or tented camp, full board",
        extra: ["Park fees", "Game drives"],
        days: [
            ["Nairobi to Amboseli", "Amboseli", "Drive south and enjoy an afternoon game drive among the elephants."],
            ["Amboseli Game Drives", "Amboseli", "Dawn drive for the best light on Kilimanjaro, plus a visit to Observation Hill."],
            ["Amboseli to Tsavo West", "Tsavo West", "Transfer to Tsavo West and visit Mzima Springs and the Shetani lava flows."],
            ["Return to Nairobi", "Nairobi", "Morning drive, then back to Nairobi."],
        ],
    },
    {
        name: "Mombasa Old Town and Swahili Heritage", slug: "mombasa-swahili-heritage", type: "cultural",
        price: 540, duration: "3 days / 2 nights",
        summary: "Fort Jesus, spice-scented alleys and a Swahili cooking class on Kenya's historic coast.",
        overview: "Discover Mombasa's layered history through its fort, Old Town and food. A relaxed cultural weekend with plenty of walking, tasting and stories.",
        highlights: ["Fort Jesus (UNESCO)", "Old Town walking tour", "Swahili cooking class", "Haller Park"],
        season: ["Year-round"], tags: ["culture", "history", "food"],
        transport: "Private vehicle and walking",
        accommodation: "Boutique hotel, bed and breakfast",
        extra: ["Fort Jesus entry", "Cooking class"],
        days: [
            ["Arrival and Fort Jesus", "Mombasa", "Check in, then tour the 16th-century Fort Jesus."],
            ["Old Town and Cooking Class", "Mombasa", "Walk the narrow lanes and spice shops, then learn to cook a Swahili meal."],
            ["Haller Park and Departure", "Bamburi", "Visit Haller Park wildlife sanctuary before your transfer."],
        ],
    },
    {
        name: "Samburu and Lake Nakuru", slug: "samburu-lake-nakuru", type: "wildlife",
        price: 980, duration: "5 days / 4 nights",
        summary: "Northern Kenya's rare species in Samburu, then rhinos and birdlife at Lake Nakuru.",
        overview: "Cross the equator into the dry north to see species you won't find in the Mara, then return south to Lake Nakuru's rhino sanctuary and lakeshore birdlife.",
        highlights: ["Samburu Special Five", "Equator crossing", "Rhinos at Lake Nakuru", "Baboon Cliff viewpoint"],
        season: ["Jun–Oct", "Jan–Feb"], tags: ["safari", "samburu", "birdlife"],
        transport: "4x4 safari vehicle with pop-up roof",
        accommodation: "Lodges and tented camps, full board",
        extra: ["Park fees", "Game drives"],
        days: [
            ["Nairobi to Samburu", "Samburu", "Drive north via Nanyuki, cross the equator and arrive for an evening game drive."],
            ["Samburu Game Drives", "Samburu", "Look for Grevy's zebra, reticulated giraffe, gerenuk and Beisa oryx along the river."],
            ["Samburu to Lake Nakuru", "Lake Nakuru", "Scenic drive south through the highlands to Lake Nakuru."],
            ["Lake Nakuru National Park", "Lake Nakuru", "Game drive for rhinos, buffalo and birds, with a stop at Baboon Cliff."],
            ["Return to Nairobi", "Nairobi", "Morning drive and return to Nairobi."],
        ],
    },
    {
        name: "Watamu Marine and Gedi Ruins", slug: "watamu-marine-gedi", type: "beach",
        price: 720, duration: "5 days / 4 nights",
        summary: "Coral gardens, mangroves, turtles and hidden Swahili ruins on the north coast.",
        overview: "Watamu combines clear water and reef snorkelling with forest and history. Explore the marine park, wander the Gedi ruins and meet the local turtle conservation team.",
        highlights: ["Watamu Marine National Park", "Gedi Ruins", "Arabuko Sokoke Forest birds", "Mida Creek mangroves"],
        season: ["Oct–Mar"], tags: ["beach", "marine", "history"],
        transport: "Private vehicle from Mombasa or Malindi",
        accommodation: "Beachfront hotel, bed and breakfast",
        extra: ["Marine park fees", "Gedi Ruins entry"],
        days: [
            ["Arrival in Watamu", "Watamu", "Transfer to your beach hotel. Afternoon free."],
            ["Watamu Marine National Park", "Watamu", "Glass-bottom boat and snorkelling over coral gardens."],
            ["Gedi Ruins and Arabuko Sokoke", "Gedi", "Explore the 13th-century ruins hidden in the forest and look for rare birds and the elephant shrew."],
            ["Mida Creek and Turtle Rescue", "Mida Creek", "Mangrove boardwalk or canoe trip, then visit a sea-turtle rescue centre."],
            ["Departure", "Watamu", "Breakfast and transfer to the airport or station."],
        ],
    },
    {
        name: "Aberdares Highlands Escape", slug: "aberdares-highlands", type: "mountains",
        price: 520, duration: "3 days / 2 nights",
        summary: "Waterfalls, forest and moorland in the cool Aberdare range, close to Nairobi.",
        overview: "A short highland getaway to Aberdare National Park, with high waterfalls, misty forest and a chance of elephants, buffalo and rarer forest animals.",
        highlights: ["Karuru and Gura waterfalls", "Forest and moorland drives", "Cool highland air", "Forest wildlife"],
        season: ["Jan–Mar", "Jun–Oct"], tags: ["highlands", "waterfalls", "nature"],
        transport: "4x4 vehicle from Nairobi",
        accommodation: "Highland lodge, full board",
        extra: ["Park fees"],
        days: [
            ["Nairobi to the Aberdares", "Aberdare National Park", "Drive through tea country into the park for an afternoon game drive."],
            ["Waterfalls and Moorland", "Aberdare National Park", "Visit Karuru and Gura Falls and drive up to the high moorland."],
            ["Forest Walk and Return", "Nairobi", "Morning forest walk, then return to Nairobi."],
        ],
    },
    {
        name: "Bwindi Gorilla Trek", slug: "bwindi-gorilla-trek", type: "wildlife",
        price: 2100, duration: "4 days / 3 nights",
        summary: "Trek into Uganda's Bwindi Impenetrable Forest to spend an hour with mountain gorillas.",
        overview: "A short, focused trip built around one unforgettable day: tracking a habituated gorilla family with expert trackers and rangers in Bwindi Impenetrable Forest.",
        highlights: ["Mountain gorilla trek", "Batwa cultural experience", "Bwindi Impenetrable Forest", "Expert trackers and rangers"],
        season: ["Jun–Sep", "Dec–Feb"], tags: ["gorillas", "uganda", "trekking"],
        transport: "4x4 transfers from Entebbe (domestic flight on request)",
        accommodation: "Forest lodge, full board",
        extra: ["Gorilla trekking permit", "Porter on trek day"],
        days: [
            ["Transfer to Bwindi", "Bwindi", "Long scenic transfer through southwestern Uganda to the forest."],
            ["Gorilla Trek", "Bwindi Impenetrable Forest", "Ranger briefing, then trek with trackers to find a gorilla family and spend an hour with them."],
            ["Community Walk", "Bwindi", "Visit the local community and take part in a Batwa cultural experience."],
            ["Return to Entebbe", "Entebbe", "Drive back to Entebbe for onward travel."],
        ],
    },
    {
        name: "Nairobi and Karen Heritage", slug: "nairobi-karen-heritage", type: "cultural",
        price: 180, duration: "2 days / 1 night",
        summary: "Giraffes, an elephant orphanage, a colonial-era museum and a cultural show in and around Nairobi.",
        overview: "A compact city break for new arrivals or stopovers. Feed giraffes, visit the Karen Blixen Museum, and learn about Kenya's cultures at the National Museum and Bomas.",
        highlights: ["Giraffe Centre", "Karen Blixen Museum", "Elephant orphanage visit (pre-booked)", "Bomas of Kenya cultural show"],
        season: ["Year-round"], tags: ["city", "culture", "nairobi"],
        transport: "Private vehicle with driver-guide",
        accommodation: "City hotel, bed and breakfast",
        extra: ["Entry fees to listed attractions"],
        days: [
            ["Giraffe Centre and Karen", "Karen", "Feed Rothschild's giraffes, visit the Karen Blixen Museum and the elephant orphanage during its public hour."],
            ["Museum and Culture", "Nairobi", "Nairobi National Museum, then a cultural performance at Bomas of Kenya before departure."],
        ],
    },
];

async function main() {
    for (const [i, t] of tours.entries()) {
        const data = {
            name: t.name,
            slug: t.slug,
            type: t.type,
            price: t.price,
            duration: t.duration,
            summary: t.summary,
            overview: t.overview,
            highlights: t.highlights,
            inclusions: [...BASE_INCLUSIONS, ...(t.extra ?? [])],
            exclusions: BASE_EXCLUSIONS,
            best_season: t.season,
            tags: t.tags,
            transport: t.transport,
            [ACCOMMODATION_KEY]: [t.accommodation],
            cover_image: COVERS[t.type],
            gallery: [COVERS[t.type]],
            daily_programs: JSON.stringify(
                t.days.map(([title, location, description], n) => ({ day: n + 1, title, location, description }))
            ),
            views: 0,
            ...(HAS_FLAGS ? { published: true, featured: i < 4 } : {}),
        };

        const existing = await tablesDB.listRows({
            databaseId,
            tableId,
            queries: [Query.equal("slug", t.slug), Query.limit(1)],
        });

        if (existing.rows[0]) {
            await tablesDB.updateRow({ databaseId, tableId, rowId: existing.rows[0].$id, data });
            console.log("updated", t.slug);
        } else {
            await tablesDB.createRow({ databaseId, tableId, rowId: ID.unique(), data });
            console.log("created", t.slug);
        }
    }
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
});