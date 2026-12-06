export const initialPosts = [
  {
    id: 'post-1',
    author: 'Rhea Sengupta',
    authorRole: 'Traveller',
    location: 'Kolkata',
    destinationId: 'dest-kolkata',
    title: 'Golden Hour at Prinsep Ghat & Victoria Memorial Walk',
    content:
      'Started at 6:30 AM from Maidan metro and walked all the way to Prinsep Ghat before grabbing kochuri and chai at a local corner stall. Morning is easily the best time to photograph the white marble facade without crowds!',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Victoria_Memorial_situated_in_Kolkata.jpg/960px-Victoria_Memorial_situated_in_Kolkata.jpg',
    tags: ['Kolkata', 'MorningWalk', 'Heritage'],
    createdAt: '2 hours ago',
    likes: 42,
    likedByMe: false,
    comments: [
      {
        id: 'c-101',
        author: 'Anirban Chatterjee',
        text: 'Great tip! Pair it with St. Paul’s Cathedral next door for an easy 2-hour circuit.',
        time: '1 hour ago',
      },
    ],
  },
  {
    id: 'post-2',
    author: 'Siddharth Verma',
    authorRole: 'Traveller',
    location: 'Darjeeling',
    destinationId: 'dest-darjeeling',
    title: 'First-Flush Tea Tasting & Toy Train Loop at Batasia',
    content:
      'Took the 8:00 AM steam joyride from Darjeeling station up to Ghoom. Watching the misty valley open up at Batasia Loop with Kanchenjunga peeking through the clouds felt unforgettable. Keep a light windcheater handy even in April.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Darjeeling_tea_garden.jpg/960px-Darjeeling_tea_garden.jpg',
    tags: ['Darjeeling', 'ToyTrain', 'Himalayas'],
    createdAt: '5 hours ago',
    likes: 67,
    likedByMe: false,
    comments: [
      {
        id: 'c-102',
        author: 'Tenzing Sherpa',
        text: 'Glad you caught clear skies! Early mornings before 9 AM usually offer the crispest ridge views.',
        time: '4 hours ago',
      },
    ],
  },
  {
    id: 'post-3',
    author: 'Meenakshi Roy',
    authorRole: 'Traveller',
    location: 'Sundarbans',
    destinationId: 'dest-sundarbans',
    title: 'Gliding Through Silent Creeks Near Dobanki Canopy Walk',
    content:
      'Spent two days on a licensed solar-quiet boat out of Gosaba. We spotted estuarine crocodiles basking on mudbanks, six species of kingfishers, and learned so much from local guide Mousumi about mangrove conservation.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Sundarbans_Tiger_Reserve_waterway.jpg/960px-Sundarbans_Tiger_Reserve_waterway.jpg',
    tags: ['Sundarbans', 'EcoTravel', 'Wildlife'],
    createdAt: '1 day ago',
    likes: 89,
    likedByMe: false,
    comments: [
      {
        id: 'c-103',
        author: 'Rhea Sengupta',
        text: 'Adding Sundarbans to my winter list! Did you stay near Pakhiralay?',
        time: '20 hours ago',
      },
    ],
  },
  {
    id: 'post-4',
    author: 'Arjun Bose',
    authorRole: 'Traveller',
    location: 'Digha',
    destinationId: 'dest-digha',
    title: 'Quiet Sunrise at Shankarpur & Mohana Fishing Harbour',
    content:
      'While New Digha promenade gets lively in the evening, driving 15 minutes toward Shankarpur at 5:30 AM gives you miles of empty casuarina-lined beach. Also loved watching colorful trawlers unload fresh catch at Mohana.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Digha_Beach_West_Bengal.jpg/960px-Digha_Beach_West_Bengal.jpg',
    tags: ['Digha', 'BeachSunrise', 'WeekendTrip'],
    createdAt: '2 days ago',
    likes: 35,
    likedByMe: false,
    comments: [],
  },
  {
    id: 'post-5',
    author: 'Subhajit Dasgupta',
    authorRole: 'Local Guide',
    location: 'Hooghly',
    destinationId: 'dest-hooghly',
    title: 'A Full-Day River Heritage Trail: Bandel Church to Chandannagar',
    content:
      'One of the most underrated day trips from Kolkata! Catch a morning suburban train to Bandel, explore the 1660 Basilica and the grand Hooghly Imambara clock tower, then finish with sunset along Chandannagar Strand.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Hooghly_Imambara_Front.jpg/960px-Hooghly_Imambara_Front.jpg',
    tags: ['Hooghly', 'DayTrip', 'HeritageTrail'],
    createdAt: '3 days ago',
    likes: 51,
    likedByMe: false,
    comments: [
      {
        id: 'c-104',
        author: 'Kabir Malhotra',
        text: 'Did this exact loop last Sunday—the river breeze at Chandannagar Strand is unbeatable.',
        time: '2 days ago',
      },
    ],
  },
  {
    id: 'post-6',
    author: 'Ananya Dey',
    authorRole: 'Traveller',
    location: 'Shantiniketan',
    destinationId: 'dest-shantiniketan',
    title: 'Saturday Afternoon at Sonajhuri Khoai Haat',
    content:
      'Red laterite soil, tall sal and sonajhuri trees, and soulful Baul ektara music drifting across artisan stalls. Bought hand-stitched kantha bags directly from village makers.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Upasana_Griha_Santiniketan.jpg/960px-Upasana_Griha_Santiniketan.jpg',
    tags: ['Shantiniketan', 'FolkMusic', 'Artisans'],
    createdAt: '4 days ago',
    likes: 58,
    likedByMe: false,
    comments: [],
  },
  {
    id: 'post-7',
    author: 'Vikramaditya Sen',
    authorRole: 'Traveller',
    location: 'Sandakphu',
    destinationId: 'dest-sandakphu',
    title: 'Waking Up to the Sleeping Buddha Panorama at 3,636 m',
    content:
      'After a crisp 3-day trek through Tumling and Kalipokhri, standing on Sandakphu ridge at dawn with both Everest and Kanchenjunga glowing pink was worth every step. Remember to check the Healthcare page for Darjeeling clinics before ascending!',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/d/da/Sandakphu_Kanchenjunga_view.jpg/960px-Sandakphu_Kanchenjunga_view.jpg',
    tags: ['Sandakphu', 'Trekking', 'MountainSafety'],
    createdAt: '5 days ago',
    likes: 94,
    likedByMe: false,
    comments: [],
  },
  {
    id: 'post-8',
    author: 'Priyanka Sarkar',
    authorRole: 'Traveller',
    location: 'Bishnupur',
    destinationId: 'dest-bishnupur',
    title: 'Terracotta Storytelling on Rasmancha & Jor Bangla Walls',
    content:
      'Every square inch of Jor Bangla Temple tells an epic story carved in fired clay. Paired the visit with Panchmura pottery village to watch artisans shape the iconic Bankura horse.',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Rasmancha_Bishnupur_Bankura.jpg/960px-Rasmancha_Bishnupur_Bankura.jpg',
    tags: ['Bishnupur', 'Terracotta', 'Culture'],
    createdAt: '6 days ago',
    likes: 47,
    likedByMe: false,
    comments: [],
  },
];
