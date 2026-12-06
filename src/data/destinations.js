export const DESTINATION_CATEGORIES = [
  'All',
  'Historical Places',
  'Natural Attractions',
  'Adventure',
  'Beaches',
  'Cultural Destinations',
  'Hidden Places',
];

export const destinations = [
  {
    id: 'dest-kolkata',
    slug: 'kolkata-victoria-memorial',
    name: 'Victoria Memorial & Heritage Precinct',
    location: 'Kolkata',
    district: 'Kolkata',
    category: 'Historical Places',
    rating: 4.8,
    reviewCount: 342,
    bestTimeToVisit: 'October to March (Cool & pleasant winter season)',
    shortDescription:
      'Iconic white marble monument surrounded by lush Maidan gardens, colonial architecture, and vibrant cultural quarters.',
    description:
      'Set at the heart of Kolkata’s expansive Maidan, the Victoria Memorial Hall is an architectural landmark built in Indo-Saracenic revival style with Makrana marble. Beyond the museum galleries housing rare Bengal paintings and historical artifacts, the surrounding precinct connects effortlessly to Park Street, St. Paul’s Cathedral, and the heritage tram corridors of the City of Joy.',
    historyAndCulture:
      'Constructed between 1906 and 1921 and designed by Sir William Emerson, the precinct reflects Kolkata’s layered history as the former capital of British India and the cradle of the 19th-century Bengal Renaissance. Nearby streets preserve centuries-old Bengali literature hubs, classical music sabhas, and Anglo-Indian culinary traditions.',
    coordinates: [22.5448, 88.3426],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Victoria_Memorial_situated_in_Kolkata.jpg/1200px-Victoria_Memorial_situated_in_Kolkata.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Victoria_Memorial_situated_in_Kolkata.jpg/1200px-Victoria_Memorial_situated_in_Kolkata.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Howrah_bridge_betweeen_Kolkata_and_Howrah.jpg/1200px-Howrah_bridge_betweeen_Kolkata_and_Howrah.jpg',
    ],
    nearbyAttractions: [
      'St. Paul’s Cathedral (0.4 km)',
      'Indian Museum (1.5 km)',
      'Prinsep Ghat Riverside Promenade (2.8 km)',
      'Howrah Bridge & Mullick Ghat Flower Market (5.2 km)',
    ],
    suggestedActivities: [
      'Guided morning heritage walk around Dalhousie Square (BBD Bagh)',
      'Sunset boat ride from Prinsep Ghat along the Hooghly River',
      'Evening light-and-sound heritage showcase at the Memorial lawns',
      'Sampling authentic street food and classic Bengali sweets in North Kolkata',
    ],
    tags: ['Heritage', 'Architecture', 'Museums', 'City Walk'],
    isPopular: true,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-darjeeling',
    slug: 'darjeeling-tea-hills',
    name: 'Darjeeling Tea Estates & Tiger Hill',
    location: 'Darjeeling',
    district: 'Darjeeling',
    category: 'Natural Attractions',
    rating: 4.9,
    reviewCount: 418,
    bestTimeToVisit: 'March to May & October to December (Clear Kanchenjunga views)',
    shortDescription:
      'Misty Himalayan ridge famed for emerald tea gardens, the UNESCO Toy Train, and golden sunrise over Mount Kanchenjunga.',
    description:
      'Perched at an elevation of over 2,000 meters in the Lesser Himalayas, Darjeeling blends dramatic mountain panoramas with colonial hill-station charm. Visitors wake before dawn for Tiger Hill’s alabaster sunrise over Kanchenjunga, ride the heritage Darjeeling Himalayan Railway, and stroll aromatic first-flush tea estates.',
    historyAndCulture:
      'Developed in the mid-19th century as a hill sanctuary and tea cultivation hub, Darjeeling’s cultural fabric weaves together Nepali, Lepcha, Bhutia, and Tibetan traditions. Vibrant Buddhist monasteries like Ghoom Monastery and bustling Chowrasta Mall Road showcase centuries of Himalayan craftsmanship.',
    coordinates: [27.041, 88.2663],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Darjeeling_tea_garden.jpg/1200px-Darjeeling_tea_garden.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Darjeeling_tea_garden.jpg/1200px-Darjeeling_tea_garden.jpg',
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/DHR_Batasia_Loop.jpg/1200px-DHR_Batasia_Loop.jpg',
    ],
    nearbyAttractions: [
      'Batasia Loop & War Memorial (5 km)',
      'Tiger Hill Sunrise Viewpoint (11 km)',
      'Padmaja Naidu Himalayan Zoological Park (2.5 km)',
      'Ghoom Monastery (7 km)',
    ],
    suggestedActivities: [
      'Pre-dawn viewpoint excursion to Tiger Hill',
      'Heritage steam train joyride to Ghoom via Batasia Loop',
      'Guided tea tasting session at Happy Valley Tea Estate',
      'Morning walk along Observatory Hill and Mall Road',
    ],
    tags: ['Mountains', 'Tea Gardens', 'UNESCO Rail', 'Sunrise'],
    isPopular: true,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-digha',
    slug: 'digha-coastal-shore',
    name: 'Digha & Shankarpur Coastal Belt',
    location: 'Digha',
    district: 'Purba Medinipur',
    category: 'Beaches',
    rating: 4.5,
    reviewCount: 289,
    bestTimeToVisit: 'October to March (Mild coastal breeze and clear skies)',
    shortDescription:
      'Wide, gentle-gradient Bay of Bengal shoreline lined with casuarina groves, marine aquarium, and serene sunrise coves.',
    description:
      'West Bengal’s most accessible seaside retreat, Digha stretches along the Bay of Bengal with firm sandy shores, bustling coastal promenades in New Digha, and quieter casuarina-fringed stretches toward Shankarpur and Udaipur Beach.',
    historyAndCulture:
      'Originally known as Beerkul in the late 18th century and praised in letters by Warren Hastings as the "Brighton of the East," Digha grew into a beloved family coastal town anchored by local fishing communities along Mohana estuary.',
    coordinates: [21.6266, 87.5074],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Digha_Beach_West_Bengal.jpg/1200px-Digha_Beach_West_Bengal.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Digha_Beach_West_Bengal.jpg/1200px-Digha_Beach_West_Bengal.jpg',
    ],
    nearbyAttractions: [
      'Digha Science Centre & National Aquarium (1.2 km)',
      'Amaravati Park & Boating Lake (1.8 km)',
      'Mohana Fishing Harbour (4.5 km)',
      'Shankarpur Quiet Beach (14 km)',
    ],
    suggestedActivities: [
      'Early morning walk along New Digha promenade',
      'Visit the Marine Aquarium & Regional Centre',
      'Explore Mohana fish market and sunrise trawler docks',
      'Cycling along the coastal casuarina avenue toward Udaipur',
    ],
    tags: ['Beach', 'Family Friendly', 'Bay of Bengal', 'Sunrise'],
    isPopular: true,
    isRecommended: false,
    isDemoData: true,
  },
  {
    id: 'dest-sundarbans',
    slug: 'sundarbans-mangrove-delta',
    name: 'Sundarbans Mangrove Reserve',
    location: 'Sundarbans',
    district: 'South 24 Parganas',
    category: 'Adventure',
    rating: 4.9,
    reviewCount: 310,
    bestTimeToVisit: 'November to February (Calm tidal waterways & bird migration)',
    shortDescription:
      'World’s largest tidal mangrove forest and UNESCO World Heritage biosphere teeming with rivers, creeks, and wildlife.',
    description:
      'Where the Ganga, Brahmaputra, and Meghna rivers weave into a labyrinth of tidal estuaries, the Sundarbans offers an unmatched eco-adventure. Travellers navigate tranquil waterways by licensed riverboat through Sajnekhali, Sudhanyakhali, and Dobanki canopy walks.',
    historyAndCulture:
      'Named after the Sundari mangrove tree, the delta sustains resilient island communities whose folklore centers on Bonbibi—the revered guardian spirit of the forest—honored by honey collectors and traditional fisherfolk before entering the creeks.',
    coordinates: [22.1267, 88.8312],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Sundarbans_Tiger_Reserve_waterway.jpg/1200px-Sundarbans_Tiger_Reserve_waterway.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Sundarbans_Tiger_Reserve_waterway.jpg/1200px-Sundarbans_Tiger_Reserve_waterway.jpg',
    ],
    nearbyAttractions: [
      'Sajnekhali Watchtower & Mangrove Interpretation Centre',
      'Dobanki Canopy Walk',
      'Sudhanyakhali Wildlife Watchtower',
      'Gosaba Hamilton Bungalow Heritage Site',
    ],
    suggestedActivities: [
      'Licensed full-day mangrove creek boat safari',
      'Elevated canopy walk at Dobanki Reserve',
      'Birdwatching for kingfishers, brahminy kites, and adjutant storks',
      'Village cultural walk showcasing folk Bonbibi Pala performances',
    ],
    tags: ['UNESCO Heritage', 'Wildlife', 'Boat Safari', 'Mangroves'],
    isPopular: true,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-hooghly',
    slug: 'hooghly-bandel-heritage',
    name: 'Bandel Church & Hooghly Imambara',
    location: 'Hooghly',
    district: 'Hooghly',
    category: 'Historical Places',
    rating: 4.7,
    reviewCount: 194,
    bestTimeToVisit: 'October to March (Ideal for riverside heritage walks)',
    shortDescription:
      'Centuries-old riverside corridor featuring Bengal’s oldest Christian church, grand Shia Imambara, and European trading towns.',
    description:
      'Stretching along the western bank of the Hooghly River, Bandel and Chinsurah reveal a remarkable cosmopolitan past shaped by Portuguese, Dutch, French, and British settlements. Highlighted by the 1599 Bandel Basilica and the clock-towered Hooghly Imambara, this day trip is a living history museum.',
    historyAndCulture:
      'Hooghly was one of Bengal’s earliest maritime gateways. From the Portuguese Bandel Church rebuilt in 1660 to the 19th-century Hooghly Imambara funded by philanthropist Haji Muhammad Mohsin, and nearby French Chandannagar Strand, the region preserves extraordinary architectural diversity.',
    coordinates: [22.9182, 88.3965],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Hooghly_Imambara_Front.jpg/1200px-Hooghly_Imambara_Front.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Hooghly_Imambara_Front.jpg/1200px-Hooghly_Imambara_Front.jpg',
    ],
    nearbyAttractions: [
      'Basilica of the Holy Rosary, Bandel (1.5 km)',
      'Hangseswari Temple, Bansberia (5 km)',
      'Chandannagar Strand & Sacred Heart Church (8 km)',
      'Serampore Denmark Tavern (16 km)',
    ],
    suggestedActivities: [
      'Climb the twin clock towers of Hooghly Imambara for river views',
      'Explore the ship mast monument at Bandel Church',
      'Evening walk along the French-built Chandannagar Strand',
      'Visit terracotta carvings at Ananta Basudeba Temple in Bansberia',
    ],
    tags: ['Riverside', 'Colonial History', 'Architecture', 'Day Trip'],
    isPopular: true,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-shantiniketan',
    slug: 'shantiniketan-visva-bharati',
    name: 'Shantiniketan & Khoai Haat',
    location: 'Shantiniketan',
    district: 'Birbhum',
    category: 'Cultural Destinations',
    rating: 4.8,
    reviewCount: 267,
    bestTimeToVisit: 'November to March (Poush Mela & Basanta Utsav season)',
    shortDescription:
      'Rabindranath Tagore’s serene university town celebrated for open-air learning, Baul folk music, and red-laterite craft markets.',
    description:
      'Founded by Maharshi Debendranath Tagore and transformed by Nobel laureate Rabindranath Tagore into Visva-Bharati University, Shantiniketan radiates artistic calm. Red-earth paths lead past outdoor classrooms, sculptures by Ramkinkar Baij, and the vibrant Saturday Sonajhuri Haat.',
    historyAndCulture:
      'A UNESCO World Heritage cultural landscape, Shantiniketan pioneered holistic, nature-centered education in India. Its cultural pulse thrives through Rabindra Sangeet, wandering Baul minstrels, batik leather craft, and terracotta art.',
    coordinates: [23.6797, 87.6851],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Upasana_Griha_Santiniketan.jpg/1200px-Upasana_Griha_Santiniketan.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Upasana_Griha_Santiniketan.jpg/1200px-Upasana_Griha_Santiniketan.jpg',
    ],
    nearbyAttractions: [
      'Uttarayan Complex & Rabindra Bhavana Museum',
      'Sonajhuri Forest & Khoai Saturday Haat (3 km)',
      'Kala Bhavana Open-Air Sculptures',
      'Kopai River & Ballavpur Wildlife Sanctuary (4 km)',
    ],
    suggestedActivities: [
      'Browse artisan stalls and listen to live Baul singers at Sonajhuri Haat',
      'Tour the historic Tagore residences in Uttarayan Complex',
      'Bicycle through red-laterite trails around Amar Kutir craft cooperative',
      'Watch sunset over the eroded Khoai canyons',
    ],
    tags: ['UNESCO Heritage', 'Literature', 'Folk Music', 'Artisans'],
    isPopular: false,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-bishnupur',
    slug: 'bishnupur-terracotta-temples',
    name: 'Bishnupur Terracotta Temples',
    location: 'Bishnupur',
    district: 'Bankura',
    category: 'Historical Places',
    rating: 4.7,
    reviewCount: 158,
    bestTimeToVisit: 'October to February (Cool weather & Bishnupur Mela)',
    shortDescription:
      '17th-century Malla dynasty temples adorned with intricate baked-clay panels, Baluchari silk weavers, and classical music heritage.',
    description:
      'In the red-soil plains of Bankura, Bishnupur preserves Bengal’s finest surviving terracotta temple architecture. Structures like Rasmancha, Jor Bangla, and Shyamrai Temple display breathtaking narrative carvings of epics etched into local brick.',
    historyAndCulture:
      'Capital of the Malla Kings from the 7th century onward, Bishnupur nurtured the renowned Bishnupur Gharana of Hindustani classical music as well as handwoven Baluchari silk sarees and Dokra metal casting.',
    coordinates: [23.0679, 87.3199],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Rasmancha_Bishnupur_Bankura.jpg/1200px-Rasmancha_Bishnupur_Bankura.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Rasmancha_Bishnupur_Bankura.jpg/1200px-Rasmancha_Bishnupur_Bankura.jpg',
    ],
    nearbyAttractions: [
      'Rasmancha Pyramid Pavilion',
      'Jor Bangla & Madanmohan Temples',
      'Dalmadal Cannon Heritage Site',
      'Panchmura Terracotta Craft Village (22 km)',
    ],
    suggestedActivities: [
      'Guided architectural tour of the Malla terracotta temple circuit',
      'Visit traditional Baluchari silk weaving workshops',
      'Explore Panchmura village famous for Bankura terracotta horses',
      'Attend an evening classical vocal performance',
    ],
    tags: ['Terracotta', 'Malla Dynasty', 'Handloom', 'Temple Trail'],
    isPopular: false,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-kalimpong',
    slug: 'kalimpong-deolo-monasteries',
    name: 'Kalimpong Hills & Deolo Ridge',
    location: 'Kalimpong',
    district: 'Kalimpong',
    category: 'Natural Attractions',
    rating: 4.6,
    reviewCount: 175,
    bestTimeToVisit: 'March to June & September to December',
    shortDescription:
      'Tranquil Himalayan hill town renowned for orchid nurseries, historic Buddhist monasteries, and sweeping Teesta valley views.',
    description:
      'Quieter and slightly lower in altitude than Darjeeling, Kalimpong sits between the Deolo and Durpin hills overlooking the Teesta River gorge. Travellers come for slow mountain mornings, heritage churches, rare cactus and orchid nurseries, and crisp ridge walks.',
    historyAndCulture:
      'Once a vital hub on the historic wool trade route between Tibet and India, Kalimpong retains a distinctive blend of Tibetan monastic heritage (Zang Dhok Palri Phodang), Himalayan artisan bakeries, and colonial educational estates.',
    coordinates: [27.068, 88.4695],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Kalimpong_view_from_Deolo_Hill.jpg/1200px-Kalimpong_view_from_Deolo_Hill.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Kalimpong_view_from_Deolo_Hill.jpg/1200px-Kalimpong_view_from_Deolo_Hill.jpg',
    ],
    nearbyAttractions: [
      'Deolo Hill Park & Viewpoint',
      'Zang Dhok Palri Monastery (Durpin Dara)',
      'Morgan House Heritage Estate',
      'Pine View Nursery (Cactus & Orchids)',
    ],
    suggestedActivities: [
      'Panoramic valley viewpoint visit at Deolo Hill',
      'Explore prayer halls and murals at Durpin Monastery',
      'Sample artisanal Himalayan cheese and local bakeries in Haat Bazaar',
      'Short riverside picnic along the Teesta valley',
    ],
    tags: ['Hill Station', 'Monasteries', 'Orchids', 'Slow Travel'],
    isPopular: false,
    isRecommended: false,
    isDemoData: true,
  },
  {
    id: 'dest-sandakphu',
    slug: 'sandakphu-singalila-trek',
    name: 'Sandakphu & Singalila Ridge',
    location: 'Manebhanjan / Sandakphu',
    district: 'Darjeeling',
    category: 'Adventure',
    rating: 4.9,
    reviewCount: 224,
    bestTimeToVisit: 'March to May (Rhododendrons) & October to December (Snow peaks)',
    shortDescription:
      'West Bengal’s highest peak at 3,636 m offering an unobstructed panorama of four of the world’s five highest mountains.',
    description:
      'Tracing the Indo-Nepal border along Singalila National Park, the trek from Manebhanjan through Tumling, Kalipokhri, and Phalut to Sandakphu rewards trekkers with the famed Sleeping Buddha formation of Kanchenjunga alongside Mount Everest, Lhotse, and Makalu.',
    historyAndCulture:
      'The ridge trail passes through high-altitude Sherpa and Tamang hamlets where community homestays and vintage 1950s Land Rovers sustain mountain hospitality in rugged alpine terrain.',
    coordinates: [27.1056, 88.0019],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Sandakphu_Kanchenjunga_view.jpg/1200px-Sandakphu_Kanchenjunga_view.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Sandakphu_Kanchenjunga_view.jpg/1200px-Sandakphu_Kanchenjunga_view.jpg',
    ],
    nearbyAttractions: [
      'Singalila National Park (Red Panda Habitat)',
      'Tumling & Tonglu Ridge Villages',
      'Kalipokhri Sacred Black Lake',
      'Phalut Tri-Junction Peak',
    ],
    suggestedActivities: [
      'Multi-day guided ridge trek from Manebhanjan to Sandakphu',
      'Vintage Land Rover alpine safari along the border trail',
      'Spot red pandas and Himalayan pheasants inside Singalila Park',
      'Stargazing and sunrise photography over the Everest–Kanchenjunga massif',
    ],
    tags: ['High Altitude Trek', 'Everest View', 'Singalila', 'Expedition'],
    isPopular: true,
    isRecommended: true,
    isDemoData: true,
  },
  {
    id: 'dest-murshidabad',
    slug: 'murshidabad-hazarduari-palace',
    name: 'Hazarduari Palace & Murshidabad',
    location: 'Murshidabad',
    district: 'Murshidabad',
    category: 'Cultural Destinations',
    rating: 4.6,
    reviewCount: 163,
    bestTimeToVisit: 'October to March',
    shortDescription:
      'Former capital of Bengal Nawabs famed for its thousand-door palace, Katra Mosque, and storied silk heritage.',
    description:
      'Sitting along the Bhagirathi River, Murshidabad transports visitors to 18th-century Bengal. Its centerpiece, the grand neoclassical Hazarduari Palace museum, stands beside the Nizamat Imambara, brick Katra Mosque, and tranquil Motijheel lake.',
    historyAndCulture:
      'Named after Nawab Murshid Quli Khan, Murshidabad flourished as a major political, artistic, and textile hub before the rise of Calcutta. Traditional Murshidabad silk weaving and ivory-style craft history continue to draw heritage enthusiasts.',
    coordinates: [24.1862, 88.2692],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Hazarduari_Palace_Murshidabad.jpg/1200px-Hazarduari_Palace_Murshidabad.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Hazarduari_Palace_Murshidabad.jpg/1200px-Hazarduari_Palace_Murshidabad.jpg',
    ],
    nearbyAttractions: [
      'Nizamat Imambara & Madina Mosque',
      'Katra Mosque (1723)',
      'Kathgola Palace & Gardens',
      'Motijheel Park & Heritage Lake',
    ],
    suggestedActivities: [
      'Explore royal armory and manuscripts inside Hazarduari Palace Museum',
      'Tonga (horse-carriage) heritage circuit across Lalbagh monuments',
      'Sunset boat crossing on the Bhagirathi River to Khoshbagh',
      'Visit Jiaganj and Berhampore silk artisan cooperatives',
    ],
    tags: ['Nawabi Heritage', 'Museums', 'Silk Craft', 'River Town'],
    isPopular: false,
    isRecommended: false,
    isDemoData: true,
  },
  {
    id: 'dest-mandarmani',
    slug: 'mandarmani-red-crab-coast',
    name: 'Mandarmani Quiet Shoreline',
    location: 'Mandarmani',
    district: 'Purba Medinipur',
    category: 'Beaches',
    rating: 4.4,
    reviewCount: 205,
    bestTimeToVisit: 'October to March',
    shortDescription:
      'Expansive, serene tidal beach known for red ghost crabs, quiet coastal resorts, and peaceful ocean sunrises.',
    description:
      'Located north of Digha along the Purba Medinipur coast, Mandarmani offers long, uncluttered stretches of sand where tidal patterns reveal thousands of tiny red crabs scurrying at dawn and dusk.',
    historyAndCulture:
      'Evolving from quiet fishing hamlets along the Jalda estuary, Mandarmani became an eco-conscious alternative to crowded beaches, blending coastal hospitality with rural Bengal village life just inland.',
    coordinates: [21.6661, 87.7024],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Mandarmani_sea_beach.jpg/1200px-Mandarmani_sea_beach.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Mandarmani_sea_beach.jpg/1200px-Mandarmani_sea_beach.jpg',
    ],
    nearbyAttractions: [
      'Mohana Estuary & Red Crab Zone',
      'Tajpur Sea Beach (12 km)',
      'Digha Coastal Corridor (28 km)',
    ],
    suggestedActivities: [
      'Sunrise coastal walk to observe red ghost crabs along quiet sandbanks',
      'Kayaking near the calm Mohana creek',
      'Seafood tasting at local coastal kitchens',
    ],
    tags: ['Quiet Beach', 'Weekend Escape', 'Coastline', 'Nature'],
    isPopular: false,
    isRecommended: false,
    isDemoData: true,
  },
  {
    id: 'dest-kumartuli-henrys',
    slug: 'henrys-island-hidden-estuary',
    name: "Henry's Island & Bakkhali Estuary",
    location: 'Bakkhali',
    district: 'South 24 Parganas',
    category: 'Hidden Places',
    rating: 4.7,
    reviewCount: 112,
    bestTimeToVisit: 'November to February',
    shortDescription:
      'Offbeat coastal mangrove sanctuary near Bakkhali with silent wooden boardwalks, fishing ponds, and untouched delta beaches.',
    description:
      'Tucked away at the southern edge of South 24 Parganas, Henry’s Island feels worlds apart from busy tourist hubs. A narrow bamboo bridge crosses tranquil mangrove creeks onto a secluded beach fringed by casuarinas and silver sands.',
    historyAndCulture:
      'Named after a 19th-century European surveyor, the island preserves brackish-water aquaculture lakes and pristine delta ecology maintained in harmony with small coastal communities near Fraserganj.',
    coordinates: [21.5762, 88.2932],
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Henrys_Island_West_Bengal.jpg/1200px-Henrys_Island_West_Bengal.jpg',
    gallery: [
      'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Henrys_Island_West_Bengal.jpg/1200px-Henrys_Island_West_Bengal.jpg',
    ],
    nearbyAttractions: [
      'Kiran Beach & Mangrove Watchtower',
      'Bakkhali Sea Beach (4 km)',
      'Fraserganj Windmills & Fishing Harbour (3 km)',
      'Jambudwip Island Viewpoint',
    ],
    suggestedActivities: [
      'Walk the quiet mangrove boardwalk out to Kiran Beach',
      'Climb the watchtower for sweeping views of coastal mudflats and migratory birds',
      'Photograph colorful fishing boats at Fraserganj harbor',
    ],
    tags: ['Offbeat', 'Hidden Gem', 'Estuary', 'Birdwatching'],
    isPopular: false,
    isRecommended: true,
    isDemoData: true,
  },
];
