/**
 * SEO travel guides (/guides/[slug]). Keywords were picked from Google Autocomplete and checked in
 * Google Ads Keyword Planner for UK, US, Germany, Italy, India, South Africa, Canada, Denmark,
 * Sweden and Finland (Dec 2026).
 *
 * Text tokens, replaced when the page renders so prices never drift from the price lists:
 *   {{p:slug}}    → "from" price of a tour / safari / package, e.g. {{p:safari-blue}} → "$40"
 *   {{t:place}}   → airport pickup price to a place (per vehicle), e.g. {{t:Nungwi}} → "$50"
 *   [label](/path) → internal link
 *
 * Hero photos are from Unsplash (Unsplash License: free to use, no attribution required — we credit anyway).
 */

export type GuideSection = {
  heading: string
  body?: string[]
  bullets?: string[]
  table?: { head: string[]; rows: string[][] }
}

export type Guide = {
  slug: string
  /** Main keyword the page targets. */
  keyword: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  h1: string
  intro: string
  image: string
  imageAlt: string
  credit: { name: string; url: string }
  /** Short label for link lists. */
  linkLabel: string
  sections: GuideSection[]
  /** Slugs of tours, safaris or packages shown as cards. */
  related: string[]
  faqs: { q: string; a: string }[]
}

export const guidesUpdated = "2026-12-13"

export const guides: Guide[] = [
  {
    slug: "zanzibar-holidays",
    keyword: "zanzibar holidays",
    metaTitle: "Zanzibar Holidays 2027: Plan Your Trip with a Local",
    metaDescription:
      "Plan a Zanzibar holiday with a Stone Town local: when to go, where to stay, the best excursions, airport pickups and holiday packages from {{p:zanzibar-3-days}}.",
    eyebrow: "Plan your trip",
    h1: "Zanzibar holidays: how to plan the perfect island trip",
    intro:
      "White-sand beaches, turquoise lagoons, spice farms and the alleys of Stone Town — Zanzibar packs a lot into one island. I'm SMICK, a travel agent based in Stone Town, and this is how I help travellers from the UK, Europe, North America, India and South Africa plan their holiday.",
    image: "/img/guides/zanzibar-holidays.webp",
    imageAlt: "Hammock between palm trees on a white Zanzibar beach",
    credit: { name: "Danai Tsoutreli", url: "https://unsplash.com/photos/G4zORfstMW0" },
    linkLabel: "Zanzibar holidays",
    sections: [
      {
        heading: "Why choose Zanzibar for your holiday",
        body: [
          "Zanzibar is an archipelago in the Indian Ocean, about 35 km off the coast of Tanzania. Most visitors stay on the main island, Unguja, which is small enough that nowhere is more than about an hour and a half from the airport.",
          "It suits very different trips: a week of beach and snorkelling, a honeymoon, a family holiday, or the beach part of a Tanzania safari. Days are warm all year, the sea is warm enough to swim in every month, and the Swahili culture of Stone Town gives the island a character you won't find at a typical beach resort.",
        ],
      },
      {
        heading: "How many days do you need?",
        bullets: [
          "3–4 days: Stone Town, the spice farm and Prison Island, plus one sea trip such as Nakupenda Sandbank.",
          "5–7 days: add Safari Blue, Mnemba dolphins and snorkelling, Jozani Forest and a few lazy beach days.",
          "8–10 days: time for everything above, a sunset dhow cruise, the caves of the south and real rest.",
        ],
        body: [
          "If you are combining Zanzibar with a safari, I suggest at least four nights on the island after the bush. See my [Zanzibar itinerary guide](/guides/zanzibar-itinerary) for day-by-day plans.",
        ],
      },
      {
        heading: "Where to stay",
        body: [
          "The north (Nungwi and Kendwa) has swimmable beaches at most states of the tide and famous sunsets. The east coast (Paje, Jambiani, Bwejuu, Matemwe, Kiwengwa) has long, quiet beaches with a big tidal range — perfect for kitesurfing and walks on the sand flats. Stone Town is best for one or two nights of culture and food.",
          "Read my guide to the [best beaches in Zanzibar](/guides/best-beaches-in-zanzibar) to pick the right area for you.",
        ],
      },
      {
        heading: "Holiday packages or tours only",
        body: [
          "My [holiday packages](/packages) include your hotel, airport transfers and selected excursions. When you enquire I send three options — 5-star, 4-star and 3-star hotels — so you can choose your budget. Packages start from {{p:zanzibar-3-days}} per person for 3 days / 2 nights.",
          "Already booked your hotel? The [5-Day Zanzibar Tour Package](/packages/zanzibar-5-day-tours) bundles five excursions from {{p:zanzibar-5-day-tours}} per person, or you can book single [Zanzibar tours](/zanzibar-tours) and [airport pickups](/transfers) one by one.",
        ],
      },
      {
        heading: "Getting there",
        body: [
          "Abeid Amani Karume International Airport (ZNZ) is ten minutes from Stone Town. From the UK and most of Europe, travellers usually connect through the Gulf, Istanbul, Addis Ababa or Nairobi, and there are seasonal direct and charter flights from some European cities. From India, connections via the Gulf or East Africa are common; from South Africa there are direct flights from Johannesburg; from Canada and the USA you will usually connect in Europe, the Gulf or Africa.",
          "From the airport, a private pickup to Stone Town costs {{t:Stone Town}} per vehicle and to Nungwi or Kendwa {{t:Nungwi}} — see all [transfer prices](/transfers).",
        ],
      },
      {
        heading: "Before you fly",
        bullets: [
          "Check visa rules for Tanzania for your passport — Zanzibar is part of Tanzania.",
          "Zanzibar requires every visitor to have its own government travel insurance (about $44).",
          "Pack light clothes that cover shoulders and knees for Stone Town and villages.",
          "Ask a travel clinic about vaccinations and malaria prevention.",
        ],
        body: ["All the details are in my [Zanzibar visa and travel insurance guide](/guides/zanzibar-visa-and-travel-insurance)."],
      },
    ],
    related: ["zanzibar-5-days", "zanzibar-7-days", "safari-blue"],
    faqs: [
      {
        q: "What is the best month for a Zanzibar holiday?",
        a: "The driest months are June to October and December to February. March to May brings the long rains, and November can have short showers. Read the full Zanzibar weather guide for month-by-month details.",
      },
      {
        q: "Is Zanzibar good for families?",
        a: "Yes. Prison Island's giant tortoises, swimming with turtles, Jozani's monkeys and calm beaches like Kendwa are popular with children. I can arrange private transport and adjust the pace of every tour.",
      },
      {
        q: "Can I book a Zanzibar holiday without a big tour company?",
        a: "Yes. Book your flights yourself, then message me on WhatsApp for your hotel, transfers and excursions — everything is arranged locally in one chat.",
      },
    ],
  },
  {
    slug: "safari-and-zanzibar",
    keyword: "safari and zanzibar holiday",
    metaTitle: "Safari and Zanzibar Holidays: Bush & Beach in Tanzania",
    metaDescription:
      "Combine a Tanzania safari with a Zanzibar beach holiday. Fly-in Serengeti safaris from Zanzibar, Ngorongoro road trips, day safaris from {{p:mikumi-day-trip}} and sample itineraries.",
    eyebrow: "Bush & beach",
    h1: "Safari and Zanzibar: combining Tanzania's bush and beach",
    intro:
      "A safari followed by a few days on Zanzibar's beaches is one of the great African trips. Here is how to put the two together — from a one-day safari out of Zanzibar to a full week in the Serengeti and Ngorongoro, with the island as your reward at the end.",
    image: "/img/guides/safari-and-zanzibar.webp",
    imageAlt: "Wildebeest herd with safari vehicles on the Serengeti plains",
    credit: { name: "Dawn Westveld", url: "https://unsplash.com/photos/FmUx8z_Tz4A" },
    linkLabel: "Safari and Zanzibar",
    sections: [
      {
        heading: "Three ways to combine a safari with Zanzibar",
        bullets: [
          "Day safari from Zanzibar: fly out early to Mikumi or Nyerere (Selous) and you are back on the island for dinner.",
          "Short fly-in safari: 2–3 days in the Serengeti, flying directly from Zanzibar to the airstrip.",
          "Classic northern circuit: start at Kilimanjaro Airport, drive Tarangire, Serengeti and Ngorongoro, then fly to Zanzibar for the beach.",
        ],
      },
      {
        heading: "Safari first, beach second",
        body: [
          "Most travellers do the safari first. Game drives start early and days are dusty and full, so finishing on the beach lets you rest before the long flight home. Arusha and Kilimanjaro Airport have frequent domestic flights to Zanzibar, so the switch from bush to beach is easy.",
          "If you only have a week, a [2-day Tarangire & Ngorongoro safari](/safaris/tarangire-ngorongoro-2-days) or a [Serengeti fly-in](/safaris/serengeti-2-days) plus four or five nights in Zanzibar works well.",
        ],
      },
      {
        heading: "Sample safari and Zanzibar itineraries",
        table: {
          head: ["Trip length", "Safari", "Zanzibar"],
          rows: [
            ["7 days", "Day trip to Mikumi or Nyerere from Zanzibar", "6 nights with Stone Town, Safari Blue and Mnemba"],
            ["8–9 days", "Serengeti 2 or 3 days (fly-in from Zanzibar)", "5–6 nights on the beach"],
            ["10–12 days", "5 Days Tanzania Safari (Tarangire, Manyara, Ngorongoro)", "5–7 nights in Nungwi, Kendwa or Paje"],
            ["14+ days", "7–10 days including the Serengeti and Lake Eyasi", "5+ nights to relax"],
          ],
        },
      },
      {
        heading: "Safari prices from Zanzibar",
        bullets: [
          "Mikumi day trip with flights: from {{p:mikumi-day-trip}} per person.",
          "Nyerere (Selous) day trip with flights: from {{p:nyerere-selous-day-trip}} per person.",
          "Tarangire & Ngorongoro 2 days: from {{p:tarangire-ngorongoro-2-days}} per person.",
          "Serengeti 2 days / 1 night fly-in: from {{p:serengeti-2-days}} per person.",
          "5 Days Tanzania Safari: from {{p:tanzania-safari-5-days}} per person.",
        ],
        body: ["See every option on my [Tanzania safaris](/safaris) page, then add a [Zanzibar holiday package](/packages) for the beach part."],
      },
      {
        heading: "When to go",
        body: [
          "June to October is dry in both the national parks and on Zanzibar, which makes it the most popular time for a combined trip. January and February are also very good: it's calving season in the southern Serengeti and the island is hot and sunny. Long rains from March to May make some roads muddy and many beach hotels close or offer lower prices.",
        ],
      },
    ],
    related: ["serengeti-2-days", "tarangire-ngorongoro-2-days", "mikumi-day-trip"],
    faqs: [
      {
        q: "Can you do a safari from Zanzibar?",
        a: "Yes. Day safaris to Mikumi or Nyerere (Selous) fly out of Zanzibar in the morning and return the same evening, and fly-in Serengeti safaris leave directly from Zanzibar airport.",
      },
      {
        q: "Should I do the safari or Zanzibar first?",
        a: "Usually the safari first: early starts and long drives are tiring, and ending on the beach gives you time to relax before flying home.",
      },
      {
        q: "How many days do I need for a safari and Zanzibar?",
        a: "Seven days is enough for a day safari plus a beach week. For the Serengeti and Ngorongoro plus the beach, plan 10 to 14 days.",
      },
    ],
  },
  {
    slug: "zanzibar-weather",
    keyword: "zanzibar weather",
    metaTitle: "Zanzibar Weather by Month & Best Time to Visit",
    metaDescription:
      "Zanzibar weather month by month: dry seasons, rainy seasons, sea conditions and the best time to visit for beaches, snorkelling, kitesurfing and safaris.",
    eyebrow: "Weather & seasons",
    h1: "Zanzibar weather by month and the best time to visit",
    intro:
      "Zanzibar is warm all year, so the question isn't whether it will be hot — it's when it will be dry. Here is what to expect month by month, from someone who lives on the island.",
    image: "/img/guides/zanzibar-weather.webp",
    imageAlt: "Traditional dhow sailing at sunset off Zanzibar",
    credit: { name: "Camilla Frederiksen", url: "https://unsplash.com/photos/DDBQWBv-nmk" },
    linkLabel: "Zanzibar weather by month",
    sections: [
      {
        heading: "Zanzibar's seasons at a glance",
        bullets: [
          "June to October: dry, sunny and a little cooler, with fresh breezes. The most popular season.",
          "November: the short rains — usually brief showers rather than full days of rain.",
          "December to February: hot, humid and mostly dry. Calm, clear sea and great snorkelling.",
          "March to May: the long rains, wettest in April and May. Quieter, greener and cheaper.",
        ],
      },
      {
        heading: "Zanzibar weather month by month",
        table: {
          head: ["Month", "What to expect", "Good for"],
          rows: [
            ["January", "Hot, sunny, mostly dry", "Beach, snorkelling, diving"],
            ["February", "Hottest month, dry, calm sea", "Beach, snorkelling, honeymoons"],
            ["March", "Humid, rains start late in the month", "Lower prices"],
            ["April", "Long rains, heavy showers", "Quiet travel, deals"],
            ["May", "Rains easing, very green", "Quiet travel, deals"],
            ["June", "Dry, breezy, pleasant", "Beach, kitesurfing, safari combos"],
            ["July", "Dry and sunny, busy", "Families, safari combos"],
            ["August", "Dry and sunny, busy", "Families, safari combos"],
            ["September", "Dry, warm, clear", "Beach, diving"],
            ["October", "Dry and warming up", "Beach, snorkelling"],
            ["November", "Short rains, mostly brief", "Fewer crowds"],
            ["December", "Hot, mostly dry, festive", "Christmas and New Year holidays"],
          ],
        },
        body: [
          "Weather varies from year to year, so treat this as a guide rather than a promise. Even in the rainy months there are usually sunny spells every day.",
        ],
      },
      {
        heading: "Zanzibar in December, January and August",
        body: [
          "December and January are excellent: hot, mostly dry and with calm, clear water that's ideal for trips like [Mnemba Island](/zanzibar-tours/mnemba-island) and the [Blue Lagoon](/zanzibar-tours/blue-lagoon). Christmas and New Year are the busiest weeks of the year, so book hotels and excursions early.",
          "August is dry, sunny and a little cooler, with steady breezes. It's peak season for European families and for combined safari and beach holidays — the Great Migration is usually in the northern Serengeti at this time.",
        ],
      },
      {
        heading: "The tides matter as much as the weather",
        body: [
          "On the east coast (Paje, Jambiani, Bwejuu, Michamvi) the sea goes out a long way at low tide, sometimes more than a kilometre. Sandbank trips such as [Nakupenda](/zanzibar-tours/nakupenda-sandbank) and Safari Blue are also planned around the tides. When you book with me, I plan your days around the tide tables so you get the best of each trip.",
        ],
      },
      {
        heading: "Best time to visit for…",
        bullets: [
          "Beach and swimming: June to October and December to February.",
          "Snorkelling and diving: October to March, when the sea is usually calmest and clearest.",
          "Kitesurfing in Paje: June to September and December to February, when the trade winds blow.",
          "Combining with a safari: June to October, or January to February for the calving season.",
          "Lower prices: April, May and early November.",
        ],
      },
    ],
    related: ["mnemba-island", "nakupenda-sandbank", "sunset-cruise"],
    faqs: [
      {
        q: "What is the rainy season in Zanzibar?",
        a: "The long rains fall from around late March to May, with April usually the wettest month. The short rains come in November and are usually brief showers.",
      },
      {
        q: "Is Zanzibar hot in July?",
        a: "July is warm but one of the more comfortable months, with sunny days around the high 20s °C, cooler evenings and a fresh breeze.",
      },
      {
        q: "Can I visit Zanzibar in the rainy season?",
        a: "Yes. Rain usually comes in heavy showers with sunshine in between, hotels are cheaper and the island is green and quiet. Some beach hotels close for a few weeks in April and May.",
      },
    ],
  },
  {
    slug: "stone-town-zanzibar",
    keyword: "stone town zanzibar",
    metaTitle: "Stone Town Zanzibar: Top Sights, Tours & Local Tips",
    metaDescription:
      "Discover Stone Town, Zanzibar's UNESCO World Heritage old town: what to see, things to do, Forodhani food market, dress code and guided Stone Town tours from {{p:stone-town-tour}}.",
    eyebrow: "Old town guide",
    h1: "Stone Town, Zanzibar: what to see and how to visit",
    intro:
      "Stone Town is my home. Its narrow alleys, carved wooden doors and busy markets tell the story of the Swahili coast, the sultans of Oman and the spice and slave trades. Here's how to make the most of it.",
    image: "/img/guides/stone-town.webp",
    imageAlt: "Historic coral-stone building with balconies and palm trees in Zanzibar",
    credit: { name: "Alferio Njau", url: "https://unsplash.com/photos/HCE9yWYsieY" },
    linkLabel: "Stone Town guide",
    sections: [
      {
        heading: "Why Stone Town is special",
        body: [
          "Stone Town is the oldest part of Zanzibar City and was declared a UNESCO World Heritage Site in 2000. It's a living town, not a museum: families still live behind the carved doors, children play in the alleys and the call to prayer echoes over the rooftops.",
        ],
      },
      {
        heading: "Things to do in Stone Town",
        bullets: [
          "The Former Slave Market and Anglican Cathedral — a moving memorial to East Africa's slave trade.",
          "Darajani Market — spices, fruit, fish and everyday Zanzibar life.",
          "The Old Fort and the House of Wonders on the seafront.",
          "Freddie Mercury House, where the Queen singer spent his early childhood.",
          "Forodhani Gardens night food market for Zanzibar pizza, grilled seafood and sugarcane juice.",
          "Sunset from a rooftop bar or on a traditional dhow cruise.",
          "A short boat trip to Prison Island to meet the giant Aldabra tortoises.",
        ],
      },
      {
        heading: "Should you take a guided tour?",
        body: [
          "Stone Town is a maze, and the stories behind the buildings are the best part. A licensed guide shows you the main sights in about half a day and helps you find your way back later on your own. My [Stone Town Tour](/zanzibar-tours/stone-town-tour) starts from {{p:stone-town-tour}} per person and is available in English, French, German and Italian.",
          "Many travellers combine it with the [Spice Farm Tour](/zanzibar-tours/spice-farm-tour) and [Prison Island](/zanzibar-tours/prison-island) in one full day — see my [Day 1 tour](/zanzibar-tours/day-1-spice-farm-stone-town-prison-island).",
        ],
      },
      {
        heading: "Local tips",
        bullets: [
          "Dress modestly: cover shoulders and knees in town, especially near mosques.",
          "During Ramadan, avoid eating, drinking or smoking in public in the daytime.",
          "Ask before photographing people.",
          "Carry small notes in Tanzanian shillings for markets and tips.",
          "One or two nights in Stone Town is ideal before or after the beach.",
        ],
      },
      {
        heading: "Getting to Stone Town",
        body: [
          "The airport is about 10–15 minutes away. A private pickup from the airport or ferry port to Stone Town costs {{t:Stone Town}} per vehicle — book it on my [transfers](/transfers) page.",
        ],
      },
    ],
    related: ["stone-town-tour", "prison-island", "zanzibar-night"],
    faqs: [
      {
        q: "How much time do I need in Stone Town?",
        a: "Half a day covers the main sights with a guide. One or two nights lets you enjoy the sunset, Forodhani food market and the town at a slower pace.",
      },
      {
        q: "Is Stone Town worth visiting?",
        a: "Yes. It's the cultural heart of Zanzibar and a UNESCO World Heritage Site — even beach lovers should spend at least a day there.",
      },
      {
        q: "What should I wear in Stone Town?",
        a: "Light, loose clothes that cover your shoulders and knees. Swimwear is for the beach and hotel pool only.",
      },
    ],
  },
  {
    slug: "best-beaches-in-zanzibar",
    keyword: "best beaches in zanzibar",
    metaTitle: "Best Beaches in Zanzibar: Nungwi, Kendwa, Paje & More",
    metaDescription:
      "The best beaches in Zanzibar compared by a local: Nungwi, Kendwa, Paje, Jambiani, Matemwe, Michamvi and Mtende — tides, swimming, sunsets and where to stay.",
    eyebrow: "Beach guide",
    h1: "The best beaches in Zanzibar — and how to choose yours",
    intro:
      "Every Zanzibar beach has white sand and turquoise water, but they are not all the same. The biggest difference is the tide. Here's how the main beaches compare so you can choose where to stay.",
    image: "/img/guides/best-beaches.webp",
    imageAlt: "Aerial view of a white-sand beach and turquoise water in Zanzibar",
    credit: { name: "Mulberry Digital", url: "https://unsplash.com/photos/e6dRLBx6Kg8" },
    linkLabel: "Best beaches in Zanzibar",
    sections: [
      {
        heading: "North: Nungwi and Kendwa",
        body: [
          "Nungwi and Kendwa, at the northern tip of the island, have the smallest tidal range on Zanzibar, so you can swim at almost any time of day. They face west, which means beautiful sunsets over the ocean. Nungwi is lively with bars, dhow builders and dive centres; Kendwa is calmer with a wide, soft beach.",
          "This is the best area if swimming straight from the beach matters to you. It's also close to Mnemba Island for dolphins and snorkelling. Airport pickup: {{t:Nungwi}} per vehicle.",
        ],
      },
      {
        heading: "East coast: Paje, Jambiani and Bwejuu",
        body: [
          "The south-east coast has long, quiet beaches lined with palms. At low tide the sea pulls back a long way and the lagoon becomes a shallow playground of sand flats and seaweed farms; at high tide it's perfect for swimming. Paje is one of the world's best-known kitesurfing spots, while Jambiani and Bwejuu are more relaxed and village-like.",
          "From here you're close to [Jozani Forest](/zanzibar-tours/jozani-forest), [Maalum Cave](/zanzibar-tours/maalum-cave) and the dolphins of Kizimkazi. Airport pickup to Paje: {{t:Paje}} per vehicle.",
        ],
      },
      {
        heading: "North-east: Matemwe, Kiwengwa and Pwani Mchangani",
        body: [
          "These beaches face Mnemba Atoll and have many larger resorts. The tide goes out here too, but the water at high tide is beautiful and the reef offshore protects the lagoon.",
        ],
      },
      {
        heading: "South: Michamvi and Mtende",
        body: [
          "Michamvi, on a peninsula, is one of the few places on the east side with sunset views across Chwaka Bay. Further south, [Mtende Beach](/zanzibar-tours/mtende-beach) is a small, hidden cove with cliffs and very clear water — one of the most beautiful and least crowded beaches on the island.",
        ],
      },
      {
        heading: "Quick comparison",
        table: {
          head: ["Beach", "Swimming at low tide", "Sunset", "Vibe"],
          rows: [
            ["Nungwi", "Yes, mostly", "Yes", "Lively"],
            ["Kendwa", "Yes", "Yes", "Relaxed, wide beach"],
            ["Paje", "No — shallow flats", "No", "Kitesurfing, social"],
            ["Jambiani / Bwejuu", "No — shallow flats", "No", "Quiet, village"],
            ["Matemwe / Kiwengwa", "Limited", "No", "Resorts, calm"],
            ["Michamvi", "Limited", "Yes", "Secluded"],
          ],
        },
        body: [
          "Wherever you stay, I can pick you up for excursions from every beach area. Ask me for a [holiday package](/packages) and I'll suggest hotels on the beach that suits you.",
        ],
      },
    ],
    related: ["mtende-beach", "mnemba-island", "water-sports"],
    faqs: [
      {
        q: "Which Zanzibar beach is best for swimming?",
        a: "Nungwi and Kendwa in the north, because the tide changes least there. On the east coast you swim around high tide.",
      },
      {
        q: "Which side of Zanzibar is best?",
        a: "The north for swimming and sunsets, the east for long quiet beaches and kitesurfing. Many visitors split their stay between both.",
      },
      {
        q: "Is Kendwa or Nungwi better?",
        a: "Kendwa has a wider, calmer beach; Nungwi is livelier with more restaurants, bars and dive centres. They are a short walk apart at low tide.",
      },
    ],
  },
  {
    slug: "is-zanzibar-safe",
    keyword: "is zanzibar safe",
    metaTitle: "Is Zanzibar Safe for Tourists? Honest Local Advice",
    metaDescription:
      "Is Zanzibar safe? Practical safety advice from a Stone Town local: street smarts, beach and sea safety, health, local laws, dress code and choosing licensed tour operators.",
    eyebrow: "Travel safety",
    h1: "Is Zanzibar safe? Honest advice from a local",
    intro:
      "Most visits to Zanzibar are relaxed and trouble-free, and Zanzibaris are known for their warm welcome. Like anywhere, a little preparation goes a long way. Here's my practical advice.",
    image: "/img/guides/is-zanzibar-safe.webp",
    imageAlt: "Family walking on the sand flats of a Zanzibar beach at low tide",
    credit: { name: "Patrick Mueller", url: "https://unsplash.com/photos/sy5cv9ItoKw" },
    linkLabel: "Is Zanzibar safe?",
    sections: [
      {
        heading: "Check your government's travel advice",
        body: [
          "Before you travel, read the official advice for Tanzania from your own government — for example the UK FCDO, the US State Department, Global Affairs Canada, or the foreign ministries of Germany, Italy, Denmark, Sweden, Finland, India or South Africa. They are updated when conditions change, including around elections.",
        ],
      },
      {
        heading: "Everyday safety",
        bullets: [
          "Petty theft is the most common problem: don't leave phones, cash or cameras unattended on the beach.",
          "Use a hotel safe and carry only what you need for the day.",
          "At night, take a taxi rather than walking on quiet beaches or empty streets.",
          "Politely say \"no, asante\" (no, thank you) to beach sellers and unofficial guides.",
          "Book tours and transfers with a known operator and agree prices before you go.",
        ],
      },
      {
        heading: "Sea and beach safety",
        bullets: [
          "Learn the tide times — on the east coast the water returns quickly over the sand flats.",
          "Wear water shoes for sea urchins and sharp coral on the lagoon floor.",
          "Use boats with life jackets and a licensed crew for snorkelling trips.",
          "The sun is strong all year: use high-factor, reef-safe sunscreen and drink plenty of water.",
        ],
      },
      {
        heading: "Health",
        body: [
          "Speak to a travel clinic or your doctor a few weeks before you go about vaccinations and malaria prevention, and use mosquito repellent in the evenings. Drink bottled or filtered water. Zanzibar's compulsory travel insurance includes medical cover, but many travellers also keep their own policy — see my [visa and travel insurance guide](/guides/zanzibar-visa-and-travel-insurance).",
        ],
      },
      {
        heading: "Respect local culture and laws",
        body: [
          "Zanzibar is a mostly Muslim society. Cover shoulders and knees away from the beach, keep swimwear for the beach and pool, and avoid public displays of affection. Drugs are illegal, with strict penalties. Same-sex relationships are illegal in Tanzania, so LGBTQ+ travellers should read their government's advice and be discreet in public.",
        ],
      },
      {
        heading: "Travelling with a local",
        body: [
          "One easy way to feel at home is to have a local contact. When you book with me, you get one WhatsApp number from your airport pickup to your last day — for directions, advice or a change of plan. Start with a [private airport pickup](/transfers) and go from there.",
        ],
      },
    ],
    related: ["city-tour-by-taxi", "stone-town-tour", "swimming-with-turtles"],
    faqs: [
      {
        q: "Is Zanzibar safe for solo female travellers?",
        a: "Many women travel to Zanzibar alone and have a great time. Dress modestly in towns and villages, use registered taxis at night, and be firm but polite with unwanted attention.",
      },
      {
        q: "Is Zanzibar safe at night?",
        a: "Busy areas like Forodhani Gardens and Nungwi are lively in the evening. Avoid walking alone on dark beaches or empty streets and take a taxi back to your hotel.",
      },
      {
        q: "Is the water in Zanzibar safe to drink?",
        a: "Drink bottled or filtered water, which is easy to buy everywhere, and use it to brush your teeth if you have a sensitive stomach.",
      },
    ],
  },
  {
    slug: "zanzibar-visa-and-travel-insurance",
    keyword: "zanzibar visa",
    metaTitle: "Zanzibar Visa & Mandatory Travel Insurance: 2027 Guide",
    metaDescription:
      "Zanzibar entry requirements explained: Tanzania visa and e-visa, Zanzibar's mandatory $44 travel insurance, passport validity, yellow fever and what to prepare before you fly.",
    eyebrow: "Entry requirements",
    h1: "Zanzibar visa and mandatory travel insurance explained",
    intro:
      "Zanzibar is part of Tanzania, so Tanzanian visa rules apply — and the island also has its own compulsory travel insurance. Here is what travellers from the UK, Europe, North America, India and South Africa need to know before flying.",
    image: "/img/guides/zanzibar-visa.webp",
    imageAlt: "Traditional dhow pulled up on a turquoise Zanzibar beach",
    credit: { name: "Crispin Jones", url: "https://unsplash.com/photos/6J3gBcvfbfo" },
    linkLabel: "Visa & travel insurance",
    sections: [
      {
        heading: "Do you need a visa for Zanzibar?",
        body: [
          "There is no separate Zanzibar visa: you enter Tanzania. Most visitors from the UK, the EU and Nordic countries, the USA, Canada and India need a tourist visa. Some nationalities — including several African countries — do not. Rules and fees change, so always check the official Tanzania Immigration e-visa portal for your passport before you book.",
          "Many travellers apply online for an e-visa a few weeks before travel. Visas on arrival have been available for many nationalities, but applying in advance saves time at the airport. Beware of unofficial websites that charge extra fees.",
        ],
      },
      {
        heading: "Zanzibar's mandatory travel insurance",
        body: [
          "Since October 2024, every foreign visitor to Zanzibar must have the island's government travel insurance from the Zanzibar Insurance Corporation (ZIC). At the time of writing it costs about $44 per person and covers stays of up to 92 days, including emergency medical care and evacuation. Your own travel insurance does not replace it, but you can keep both.",
          "Buy it online from the official ZIC portal before you fly and keep the certificate on your phone. If you start your trip in Zanzibar, the policy also covers onward travel to mainland Tanzania — handy for a [safari after the beach](/guides/safari-and-zanzibar).",
        ],
      },
      {
        heading: "Your pre-travel checklist",
        bullets: [
          "Passport valid for at least six months after arrival, with blank pages.",
          "Tanzania visa or e-visa approval (if your passport needs one).",
          "Zanzibar ZIC insurance certificate.",
          "Yellow fever certificate if you arrive from, or have a long transit in, a country with yellow fever risk.",
          "Return or onward ticket and your hotel address.",
          "US dollars in good condition (notes from 2013 or later are safest) or a card for cash withdrawals.",
        ],
      },
      {
        heading: "Arriving at Zanzibar airport",
        body: [
          "After immigration and baggage, your driver can meet you in the arrivals hall with a name sign. Private airport pickups cost {{t:Stone Town}} per vehicle to Stone Town, {{t:Paje}} to Paje and {{t:Nungwi}} to Nungwi or Kendwa — see all [transfer prices](/transfers).",
        ],
      },
    ],
    related: ["zanzibar-3-days", "city-tour-by-taxi", "stone-town-tour"],
    faqs: [
      {
        q: "Is Zanzibar travel insurance mandatory?",
        a: "Yes. All foreign visitors need the Zanzibar government (ZIC) travel insurance, about $44 per person for up to 92 days. Buy it online before you travel.",
      },
      {
        q: "Do I need a separate visa for Zanzibar and mainland Tanzania?",
        a: "No. One Tanzanian visa covers both Zanzibar and the mainland.",
      },
      {
        q: "Can I get a visa on arrival in Zanzibar?",
        a: "Visa on arrival has been available for many nationalities, but rules change. Applying for an e-visa in advance on the official Tanzania Immigration portal is the safest option.",
      },
    ],
  },
  {
    slug: "snorkeling-in-zanzibar",
    keyword: "snorkeling in zanzibar",
    metaTitle: "Snorkeling in Zanzibar: Best Spots, Tours & Tips",
    metaDescription:
      "The best snorkeling in Zanzibar: Mnemba Atoll, Blue Lagoon, Safari Blue, Nakupenda, Pungume and swimming with turtles. Best months, prices from {{p:safari-blue}} and tips.",
    eyebrow: "Under the sea",
    h1: "Snorkeling in Zanzibar: the best spots and trips",
    intro:
      "Zanzibar's coral reefs, sandbanks and lagoons are full of colourful fish, starfish and turtles — and you don't need to dive to see them. These are my favourite snorkelling trips, from easy lagoons to the famous Mnemba Atoll.",
    image: "/img/guides/snorkeling.webp",
    imageAlt: "Boats moored in turquoise water off a Zanzibar beach",
    credit: { name: "Olga Budko", url: "https://unsplash.com/photos/hl0W9gS0C6k" },
    linkLabel: "Snorkeling in Zanzibar",
    sections: [
      {
        heading: "Best snorkelling spots in Zanzibar",
        bullets: [
          "Mnemba Atoll (north-east): the island's most famous reef, with clear water and a chance of wild dolphins on the way.",
          "Blue Lagoon (Michamvi): shallow, sheltered water — perfect for first-timers and children.",
          "Menai Bay (Safari Blue): sandbanks, a mangrove lagoon and reef snorkelling on a full-day dhow trip.",
          "Nakupenda Sandbank: a strip of white sand off Stone Town with snorkelling nearby.",
          "Pungume Island: a quieter full-day trip with reef, sandbank and seafood lunch.",
          "Prison Island: tortoises on land and coral just off the beach.",
        ],
      },
      {
        heading: "Snorkelling trips and prices",
        table: {
          head: ["Trip", "Duration", "From"],
          rows: [
            ["Safari Blue (Menai Bay)", "Full day", "{{p:safari-blue}}"],
            ["Nakupenda Sandbank", "Half day", "{{p:nakupenda-sandbank}}"],
            ["Mnemba Island", "Half day", "{{p:mnemba-island}}"],
            ["Blue Lagoon", "Half day", "{{p:blue-lagoon}}"],
            ["Pungume Island", "Full day", "{{p:pungume-island}}"],
          ],
        },
        body: ["Prices are per person. Transport from your hotel is quoted separately depending on where you stay."],
      },
      {
        heading: "Swimming with turtles",
        body: [
          "For a gentle, close encounter, [Swimming with Turtles](/zanzibar-tours/swimming-with-turtles) takes you to natural tidal lagoons in Nungwi or Kizimkazi, where local conservation projects care for green and hawksbill turtles. It's a favourite with families and easy to add to a beach day.",
        ],
      },
      {
        heading: "When is the best time to snorkel?",
        body: [
          "Snorkelling is possible all year, but the water is usually calmest and clearest from October to March. July and August can be windier, with more waves on exposed reefs. Trips to sandbanks and lagoons depend on the tides, and I plan them so you arrive at the best moment.",
        ],
      },
      {
        heading: "Tips for a great snorkelling day",
        bullets: [
          "Use reef-safe sunscreen and wear a T-shirt or rash vest — the sun is strong on the water.",
          "Never stand on or touch coral, and don't feed the fish.",
          "Keep your distance from dolphins and let them choose to come closer.",
          "Bring your own mask if you have one; equipment is provided on the trips.",
          "Tell the crew if you are not a confident swimmer — life jackets are available.",
        ],
      },
    ],
    related: ["mnemba-island", "blue-lagoon", "safari-blue"],
    faqs: [
      {
        q: "Where is the best snorkeling in Zanzibar?",
        a: "Mnemba Atoll has the most famous reef. For calm, shallow water, Blue Lagoon is ideal, and Safari Blue in Menai Bay is the best full-day trip.",
      },
      {
        q: "Can non-swimmers snorkel in Zanzibar?",
        a: "Yes, with a life jacket and in shallow spots like Blue Lagoon or the sandbanks. Let the crew know and they will stay close.",
      },
      {
        q: "Do I need to bring snorkelling gear?",
        a: "No, masks, snorkels and fins are provided on the trips. Bring your own mask if you prefer a perfect fit.",
      },
    ],
  },
  {
    slug: "zanzibar-holiday-cost",
    keyword: "zanzibar cost",
    metaTitle: "How Much Does a Zanzibar Holiday Cost? Local Price Guide",
    metaDescription:
      "Is Zanzibar expensive? A local guide to Zanzibar holiday costs: insurance, airport transfers from {{t:Stone Town}}, excursion prices, holiday packages and money-saving tips.",
    eyebrow: "Budget guide",
    h1: "How much does a Zanzibar holiday cost?",
    intro:
      "Zanzibar can be a luxury escape or a good-value beach holiday — it depends on your hotel, the season and how many excursions you do. Here are real prices from my own price lists so you can plan your budget.",
    image: "/img/guides/zanzibar-cost.webp",
    imageAlt: "Busy street market in Stone Town, Zanzibar",
    credit: { name: "Aron Marinelli", url: "https://unsplash.com/photos/19GKdp1fcT8" },
    linkLabel: "Zanzibar holiday cost",
    sections: [
      {
        heading: "The main costs of a Zanzibar holiday",
        bullets: [
          "Flights: usually the biggest cost, and they vary a lot by country, season and how early you book.",
          "Accommodation: from simple guesthouses to 5-star resorts and villas.",
          "Entry: Tanzania visa (if required) and Zanzibar's mandatory travel insurance (about $44 per person).",
          "Transfers: private airport pickups are a fixed price per vehicle.",
          "Excursions: most cost between {{p:spice-farm-tour}} and {{p:pungume-island}} per person.",
          "Food and drinks: local restaurants are cheap; resort and beach-club prices are closer to European levels.",
        ],
      },
      {
        heading: "Airport transfer prices",
        table: {
          head: ["Airport to", "Price per vehicle"],
          rows: [
            ["Stone Town", "{{t:Stone Town}}"],
            ["Paje / Jambiani / Bwejuu", "{{t:Paje}}"],
            ["Matemwe / Kiwengwa", "{{t:Matemwe}}"],
            ["Nungwi / Kendwa", "{{t:Nungwi}}"],
            ["Michamvi / Kizimkazi", "{{t:Michamvi}}"],
          ],
        },
        body: ["Prices are per vehicle, not per person — a good deal for families and groups. See the full list on my [transfers](/transfers) page."],
      },
      {
        heading: "Excursion prices",
        table: {
          head: ["Excursion", "From (per person)"],
          rows: [
            ["Spice Farm Tour", "{{p:spice-farm-tour}}"],
            ["Stone Town Tour", "{{p:stone-town-tour}}"],
            ["Jozani Forest", "{{p:jozani-forest}}"],
            ["Safari Blue", "{{p:safari-blue}}"],
            ["Nakupenda Sandbank", "{{p:nakupenda-sandbank}}"],
            ["Mnemba Island", "{{p:mnemba-island}}"],
            ["Prison Island", "{{p:prison-island}}"],
          ],
        },
        body: [
          "Group prices go down as more people join. Transport to the start of a tour depends on your hotel, so I quote it when you send me your hotel name.",
        ],
      },
      {
        heading: "Holiday packages",
        body: [
          "My [Zanzibar holiday packages](/packages) include hotel, transfers and excursions, with 3-, 4- and 5-star hotel options. They start from {{p:zanzibar-3-days}} per person for 3 days / 2 nights, {{p:zanzibar-5-days}} for 5 days / 4 nights and {{p:zanzibar-7-days}} for 7 days / 6 nights. If you've already booked your hotel, the tours-only [5-Day Zanzibar Tour Package](/packages/zanzibar-5-day-tours) starts from {{p:zanzibar-5-day-tours}}.",
        ],
      },
      {
        heading: "Is Zanzibar expensive?",
        body: [
          "Compared with the Maldives, Mauritius or the Seychelles, Zanzibar is usually better value, especially outside the Christmas and July–August peaks. Excursions are affordable, and eating where locals eat — such as the Forodhani food market in Stone Town — keeps costs down.",
        ],
      },
      {
        heading: "Money-saving tips",
        bullets: [
          "Travel in May, early June or November for lower hotel prices.",
          "Share private transfers and tours with your group — prices are per vehicle or fall per person.",
          "Combine excursions in one day, like Stone Town, the spice farm and Prison Island.",
          "Bring some US dollars and use local shillings for small purchases.",
        ],
      },
    ],
    related: ["zanzibar-5-day-tours", "zanzibar-3-days", "spice-farm-tour"],
    faqs: [
      {
        q: "How much money do I need per day in Zanzibar?",
        a: "Outside your hotel, budget for one excursion, meals and drinks. Excursions start from about $20–$60 per person, local meals are inexpensive, and resort restaurants cost more.",
      },
      {
        q: "Is Zanzibar cheaper than Mauritius?",
        a: "Usually yes, especially for excursions, food and mid-range hotels. Flights depend on where you travel from.",
      },
      {
        q: "Should I pay in dollars or shillings?",
        a: "Hotels, tours and transfers are usually priced in US dollars. Use Tanzanian shillings for markets, small shops and local restaurants.",
      },
    ],
  },
  {
    slug: "zanzibar-itinerary",
    keyword: "zanzibar itinerary",
    metaTitle: "Zanzibar Itinerary: 3, 5 & 7 Days Planned by a Local",
    metaDescription:
      "Zanzibar itineraries for 3, 5 and 7 days: Stone Town, spice farm, Prison Island, Safari Blue, Mnemba, Jozani Forest and beach days — planned by a Stone Town local.",
    eyebrow: "Day-by-day plans",
    h1: "Zanzibar itinerary: 3, 5 and 7 days on the island",
    intro:
      "How do you fit the best of Zanzibar into a few days? These are the itineraries I recommend most often, built around the tides, the travel times between beaches and enough rest to enjoy it all.",
    image: "/img/guides/zanzibar-itinerary.webp",
    imageAlt: "Palm tree leaning over a white-sand beach in Zanzibar",
    credit: { name: "Aleksandra Yartseva", url: "https://unsplash.com/photos/H3S8w7T1ai0" },
    linkLabel: "Zanzibar itinerary",
    sections: [
      {
        heading: "3 days in Zanzibar",
        bullets: [
          "Day 1 — Arrive, pickup to Stone Town and sunset at Forodhani Gardens.",
          "Day 2 — Spice farm, Stone Town tour and Prison Island's giant tortoises.",
          "Day 3 — Nakupenda Sandbank in the morning, then transfer to the beach or the airport.",
        ],
        body: [
          "My [Zanzibar 3 Days / 2 Nights package](/packages/zanzibar-3-days) covers the essentials with hotel and transfers included, from {{p:zanzibar-3-days}} per person.",
        ],
      },
      {
        heading: "5 days in Zanzibar",
        bullets: [
          "Day 1 — [Spice Farm, Stone Town & Prison Island](/zanzibar-tours/day-1-spice-farm-stone-town-prison-island).",
          "Day 2 — [Safari Blue](/zanzibar-tours/day-6-safari-blue): dhow sailing, snorkelling and seafood BBQ in Menai Bay.",
          "Day 3 — [Jozani Forest, Mtende Beach & Salaam Cave](/zanzibar-tours/day-3-jozani-mtende-salaam-cave).",
          "Day 4 — [Mnemba Island, Baraka Aquarium & Kendwa Beach](/zanzibar-tours/day-4-mnemba-kendwa-aquarium).",
          "Day 5 — Beach morning and departure.",
        ],
        body: [
          "Already booked your hotel? The [5-Day Zanzibar Tour Package](/packages/zanzibar-5-day-tours) bundles five excursions with transport, guides and meals from {{p:zanzibar-5-day-tours}} per person.",
        ],
      },
      {
        heading: "7 days in Zanzibar",
        bullets: [
          "Day 1 — Arrival and a relaxed evening in Stone Town.",
          "Day 2 — Spice farm, Stone Town and Prison Island.",
          "Day 3 — Safari Blue in Menai Bay.",
          "Day 4 — Transfer to the north coast; free afternoon and Kendwa sunset.",
          "Day 5 — Mnemba Island dolphins and snorkelling, then swimming with turtles.",
          "Day 6 — [Jozani Forest, Kuza Cave & The Rock](/zanzibar-tours/day-5-jozani-kuza-cave-the-rock) or a beach day.",
          "Day 7 — Last swim and airport transfer.",
        ],
        body: [
          "The [Zanzibar 7 Days / 6 Nights package](/packages/zanzibar-7-days) includes hotels, transfers and the best excursions, from {{p:zanzibar-7-days}} per person.",
        ],
      },
      {
        heading: "Tips for planning your days",
        bullets: [
          "Alternate busy excursion days with beach days.",
          "Stay in Stone Town for the first or last night — it's 10–15 minutes from the airport.",
          "Split longer stays between the north (swimming, sunsets) and the east (quiet beaches, kitesurfing).",
          "Sandbank and lagoon trips depend on the tides; let me arrange the order.",
          "Adding a safari? See my [safari and Zanzibar guide](/guides/safari-and-zanzibar).",
        ],
      },
    ],
    related: [
      "day-1-spice-farm-stone-town-prison-island",
      "day-4-mnemba-kendwa-aquarium",
      "zanzibar-7-days",
    ],
    faqs: [
      {
        q: "How many days in Zanzibar is enough?",
        a: "Five to seven days lets you see Stone Town, do two or three sea trips and still have beach time. Three days covers the highlights if you are short on time.",
      },
      {
        q: "Should I stay in one place or move around?",
        a: "For a week or more, two bases work well: one or two nights in Stone Town and the rest on the beach. Zanzibar is small, so day trips are easy from anywhere.",
      },
      {
        q: "Can you customise these itineraries?",
        a: "Yes. Send me your dates, hotel and interests on WhatsApp and I'll build your days around them and the tides.",
      },
    ],
  },
]

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug)
}
