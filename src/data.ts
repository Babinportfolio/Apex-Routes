/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Destination, Package, Testimonial, RouteMapData } from './types';

export const DE_DESTINATIONS: Destination[] = [
  {
    id: 'chennai',
    name: 'Chennai',
    tagline: 'Gateway to the South',
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80',
    startingPrice: 4999,
    routes: ['Chennai → Munnar', 'Chennai → Pondicherry → Tanjore'],
    description: 'A vibrant metropolitan city with deep cultural roots, beautiful coastal sandy beaches like Marina Beach, and grand historic temples like Kapaleeshwarar Temple.',
    category: 'cities'
  },
  {
    id: 'madurai',
    name: 'Madurai',
    tagline: 'The Sacred Temple City',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=800&q=80',
    startingPrice: 5499,
    routes: ['Madurai → Ooty', 'Madurai → Rameswaram → Kanyakumari'],
    description: 'An ancient continuous city centering on the architectural marvel of Meenakshi Amman Temple, steeped in jasmine fragrances and rich Pandya legacy.',
    category: 'temples'
  },
  {
    id: 'coimbatore',
    name: 'Coimbatore',
    tagline: 'Manchester of South India',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    startingPrice: 3999,
    routes: ['Coimbatore → Ooty', 'Coimbatore → Valparai → Athirapally'],
    description: 'A thriving hub at the base of Nilgiri foothills, blessed with cool breezes, the towering Adiyogi Shiva bust, and cascading Kovai Kutralam waterfalls.',
    category: 'cities'
  },
  {
    id: 'trivandrum',
    name: 'Trivandrum',
    tagline: 'The Evergreen Coastal Capital',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=800&q=80',
    startingPrice: 6499,
    routes: ['Trivandrum → Kovalam', 'Trivandrum → Varkala → Kanyakumari'],
    description: 'Built across coastal hills, offering royal history, the golden Sri Padmanabhaswamy Temple, and premium clifftop beach breezes of Varkala.',
    category: 'beaches'
  },
  {
    id: 'kochi',
    name: 'Kochi',
    tagline: 'Queen of the Arabian Sea',
    image: 'https://images.unsplash.com/photo-1562979314-dee785094382?auto=format&fit=crop&w=800&q=80',
    startingPrice: 5299,
    routes: ['Kochi → Alleppey', 'Kochi → Munnar → Thekkady'],
    description: 'A captivating port city where 14th-century Chinese fishing nets blend with Portuguese architecture, historic spice warehouses, and trendy art cafes.',
    category: 'backwaters'
  },
  {
    id: 'munnar',
    name: 'Munnar',
    tagline: 'Mist and Tea Gardens Oasis',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80',
    startingPrice: 4999,
    routes: ['Cochin → Munnar', 'Munnar → Ooty → Kodaikanal'],
    description: 'Nestled deep in the Western Ghats, with endless lush tea plantations, rolling morning mists, rare Neelakurinji blossoms, and towering peaks.',
    category: 'hills'
  },
  {
    id: 'ooty',
    name: 'Ooty',
    tagline: 'Queen of the Hill Stations',
    image: 'https://images.unsplash.com/photo-1598124146163-36819847286d?auto=format&fit=crop&w=800&q=80',
    startingPrice: 5499,
    routes: ['Madurai → Ooty', 'Coimbatore → Ooty → Mysore'],
    description: 'Officially Udhagamandalam, capturing hearts with its legendary heritage Nilgiri Mountain Toy Train, rose-filled reserves, and sprawling pine forests.',
    category: 'hills'
  },
  {
    id: 'kodaikanal',
    name: 'Kodaikanal',
    tagline: 'The Princess of Hill Stations',
    image: 'https://images.unsplash.com/photo-1541079512771-464879ff73bd?auto=format&fit=crop&w=800&q=80',
    startingPrice: 5799,
    routes: ['Madurai → Kodaikanal', 'Kodaikanal → Munnar Link'],
    description: 'Surrounding a star-shaped lake, Kodaikanal offers refreshing forest strolls, mystical mist viewpoints, steep cliffs, and thick green valleys.',
    category: 'hills'
  },
  {
    id: 'rameswaram',
    name: 'Rameswaram',
    tagline: 'The Sacred Infinite Bridge Island',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80',
    startingPrice: 6299,
    routes: ['Madurai → Rameswaram', 'Rameswaram → Dhanushkodi Safari'],
    description: 'A serene island connected by the majestic Pamban Bridge over blue ocean waters, holding deep spiritual routes and the phantom ruins of Dhanushkodi.',
    category: 'temples'
  },
  {
    id: 'bangalore',
    name: 'Bangalore',
    tagline: 'Garden City and Tech Capital',
    image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
    startingPrice: 4499,
    routes: ['Bangalore → Alleppey', 'Bangalore → Mysore → Coorg'],
    description: 'The energetic tech metropolis featuring beautiful botanical sanctuaries, historic palaces, microbreweries, and endless cool climates.',
    category: 'cities'
  },
  {
    id: 'mysore',
    name: 'Mysore',
    tagline: 'City of Palaces and Sandalwood',
    image: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80',
    startingPrice: 4899,
    routes: ['Bangalore → Mysore', 'Mysore → Ooty Drive'],
    description: 'Renowned for its breathtaking Palace illuminated by 100,000 bulbs, premium silk fabrics, and rich royal heritage of the Wodeyar dynasty.',
    category: 'temples'
  },
  {
    id: 'alleppey',
    name: 'Alleppey',
    tagline: 'Venice of the East',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    startingPrice: 6999,
    routes: ['Kochi → Alleppey', 'Bangalore → Alleppey Overnight'],
    description: 'An overlapping labyrinth of emerald canals, lagoons, and lush green paddy fields traversed by luxury wooden standard houseboats.',
    category: 'backwaters'
  }
];

export const DE_PACKAGES: Package[] = [
  {
    id: 'kerala-honeymoon',
    title: 'Kerala Honeymoon Luxury Escape',
    description: 'A breathtakingly romantic retreat through the misty tea mountains of Munnar, returning down to a private overnight luxury houseboat cruise on Alleppey backwaters.',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    days: 5,
    nights: 4,
    price: 18999,
    rating: 4.9,
    reviewsCount: 145,
    facilities: ['Romantic Couple Suite', 'Premium Houseboat Cruise', 'Private AC Sedan Car', 'Floating Traditional Breakfast', 'Candlelit Flower Dinner'],
    category: 'Honeymoon',
    destinations: ['Munnar', 'Alleppey', 'Kochi']
  },
  {
    id: 'ooty-family',
    title: 'Ooty Hills & Lake Family getaway',
    description: 'Perfect refreshing week for your family in the Nilgiri hills. Ride the heritage mountain toy train, boat through Pykara Lake, and explore fragrant home-made chocolate stores.',
    image: 'https://images.unsplash.com/photo-1598124146163-36819847286d?auto=format&fit=crop&w=800&q=80',
    days: 4,
    nights: 3,
    price: 14499,
    rating: 4.8,
    reviewsCount: 92,
    facilities: ['Premium Family Suite', 'Heritage Toy Train Tickets', 'Botanical Gardens Guide', 'Traditional Buffet Dinner', 'Private Sightseeing Cab'],
    category: 'Family',
    destinations: ['Ooty', 'Coimbatore']
  },
  {
    id: 'munnar-weekend',
    title: 'Munnar Cloud-nine Weekend Escape',
    description: 'Escape the city-life hustle to relax in misty tea slopes. Ideal short weekend getaway with off-road Jeep safaris up to beautiful sunrise summits and organic tea-tasting sessions.',
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=800&q=80',
    days: 3,
    nights: 2,
    price: 8999,
    rating: 4.7,
    reviewsCount: 110,
    facilities: ['Boutique Valley View Resort', 'Sunrise SUV Jeep Safari', 'Guided Orchard Trek', 'Daily Estate High-Tears', 'Airport Pick & Drop'],
    category: 'Short Trip',
    destinations: ['Munnar', 'Kochi']
  },
  {
    id: 'temple-tour',
    title: 'Tamil Nadu Heritage & Temple Route',
    description: 'Immerse in pure Dravidian architectural marvels. Track the historical trails of Chennai, Madurai, Trichy temples, and cross the blue water bridge to sacred Rameswaram.',
    image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=800&q=80',
    days: 6,
    nights: 5,
    price: 21999,
    rating: 4.9,
    reviewsCount: 78,
    facilities: ['Luxury Heritage Hotels', 'VIP Temple Fast-track Entries', 'Historian Scholar Guide', 'AC Volvo Seater Couch', 'Traditional South-Indian Thali'],
    category: 'Heritage',
    destinations: ['Chennai', 'Madurai', 'Rameswaram']
  },
  {
    id: 'south-roadtrip',
    title: 'Ghats & Forests Multi-State Road Trip',
    description: 'The ultimate overland driving adventure across state bounds! Traverse through Bangalore to Mysore Palace, descend down the Bandipur Safari forests to Ooty Mountains.',
    image: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=800&q=80',
    days: 7,
    nights: 6,
    price: 24999,
    rating: 4.8,
    reviewsCount: 64,
    facilities: ['Dedicated SUV / Innova Hire', 'Multi-destination Homestays', 'National Park Safari Passes', 'Professional Tour Pilot-Driver', 'Bonfire under the stars'],
    category: 'Road Trip',
    destinations: ['Bangalore', 'Mysore', 'Ooty']
  },
  {
    id: 'kerala-houseboat',
    title: 'Alleppey Premium Houseboat Symphony',
    description: 'Unwind completely with an exclusive premium wooden houseboat cruise drifting along beautiful lagoons. Enjoy standard Kerala coastal food freshly prepared by a private onboard chef.',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
    days: 2,
    nights: 1,
    price: 11499,
    rating: 4.9,
    reviewsCount: 154,
    facilities: ['Private Premium AC Houseboat', 'Live Catch Cooking & Private Chef', 'Sundowner Cruise & Fishing', 'Welcome Drinks & Fruits Basket', 'Canal Kayak Excursion'],
    category: 'Luxury',
    destinations: ['Alleppey']
  }
];

export const DE_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-1',
    name: 'Anirudh Raghavan',
    role: 'Corporate Leader, Chennai',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    reviewText: 'Apex Routes redefined luxury travels for my family. The Tamil Nadu temple tour was executed flawlessly. Starting from custom VIP entries to our highly professional chauffeur, everything exceeded our high expectations.',
    location: 'Madurai Temple Tour',
    date: 'April 2026'
  },
  {
    id: 'rev-2',
    name: 'Dr. Priya Nair',
    role: 'Paediatrician, Bangalore',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    reviewText: 'The Kerala Honeymoon Package was like a poetry in motion! Munnar mountains were breath-taking and the private houseboat cruise in Alleppey backwaters was absolutely magical. The attention to detail is truly world-class.',
    location: 'Kerala Luxury Escape',
    date: 'May 2026'
  },
  {
    id: 'rev-3',
    name: 'Vikram & Sneha Sen',
    role: 'Travel Vloggers, Mumbai',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 5,
    reviewText: 'We booked the South India overland road trip. Incredible routes! The mountain drives in Ooty and forest safaris in Bandipur were expertly mapped out. 24/7 support team checked up on us daily. Incredible service!',
    location: 'Multi-State Road Trip',
    date: 'March 2026'
  },
  {
    id: 'rev-4',
    name: 'Rajesh Hegde',
    role: 'Tech Consultant, Mysore',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80',
    rating: 4,
    reviewText: 'What strikes most is the integrity of their pricing. There were absolutely no hidden costs, and their customizer tools are brilliant. I requested customization to our Ooty family getaway and they delivered with precision.',
    location: 'Ooty Hills Getaway',
    date: 'May 2026'
  }
];

export const DE_ROUTES: RouteMapData[] = [
  {
    id: 'route-temple',
    name: 'Dravidian Heritage Corridor',
    duration: '6 Days / 5 Nights',
    difficulty: 'Leisurely Heritage',
    path: 'M 10 30 C 30 15, 60 70, 75 40 C 85 20, 95 60, 90 90',
    destinations: [
      { name: 'Chennai', x: 20, y: 25, image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=150&q=80', description: 'Start with heritage monuments and Kapaleeshwarar coastal temple.' },
      { name: 'Madurai', x: 55, y: 55, image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=150&q=80', description: 'Explore ancient culinary tours and Meenakshi Amman temple spires.' },
      { name: 'Rameswaram', x: 80, y: 85, image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=150&q=80', description: 'Cross Pamban bridge and visit holy ocean coastlines & ghost-town Dhanushkodi.' }
    ]
  },
  {
    id: 'route-hills',
    name: 'Misty Nilgiri Peaks',
    duration: '5 Days / 4 Nights',
    difficulty: 'Mountain Scenic',
    path: 'M 15 80 C 35 60, 45 30, 60 45 C 75 60, 85 85, 90 20',
    destinations: [
      { name: 'Coimbatore', x: 15, y: 75, image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=150&q=80', description: 'Arrive in Coimbatore and seek peace at massive Adiyogi Shiva Statue.' },
      { name: 'Ooty', x: 50, y: 40, image: 'https://images.unsplash.com/photo-1598124146163-36819847286d?auto=format&fit=crop&w=150&q=80', description: 'Unwind with organic home chocolate factory tours and historical Toy Train ride.' },
      { name: 'Kodaikanal', x: 85, y: 30, image: 'https://images.unsplash.com/photo-1541079512771-464879ff73bd?auto=format&fit=crop&w=150&q=80', description: 'Sojourn down misty pine forest tracks and cycle along star-shaped lakeside.' }
    ]
  },
  {
    id: 'route-kerala',
    name: 'Wanderlust Ghats & Lagoons',
    duration: '7 Days / 6 Nights',
    difficulty: 'Elite Tropical',
    path: 'M 10 10 C 25 35, 45 25, 55 55 C 65 85, 80 85, 90 90',
    destinations: [
      { name: 'Kochi', x: 15, y: 15, image: 'https://images.unsplash.com/photo-1562979314-dee785094382?auto=format&fit=crop&w=150&q=80', description: 'Historic spices shopping, European landmarks and Chinese fishing nets.' },
      { name: 'Munnar', x: 52, y: 45, image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=150&q=80', description: 'Endless panoramic emerald tea garden loops and misty morning walks.' },
      { name: 'Alleppey', x: 85, y: 80, image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=150&q=80', description: 'Lull to sleep by floating tides on your private luxury wooden houseboat.' }
    ]
  },
  {
    id: 'route-royal',
    name: 'Royal Heritage Corridor',
    duration: '5 Days / 4 Nights',
    difficulty: 'Heritage Scenic',
    path: 'M 20 80 C 40 50, 70 85, 80 40',
    destinations: [
      { name: 'Bangalore', x: 20, y: 75, image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=150&q=80', description: 'Arrive at the Silicon city, check garden castles and high-street cafes.' },
      { name: 'Mysore', x: 50, y: 65, image: 'https://images.unsplash.com/photo-1590766940554-634a7ed41450?auto=format&fit=crop&w=150&q=80', description: 'Relish Mysore Pak confectionaries and absorb gold grandeur inside Royal Palace.' },
      { name: 'Ooty', x: 80, y: 35, image: 'https://images.unsplash.com/photo-1598124146163-36819847286d?auto=format&fit=crop&w=150&q=80', description: 'Ascend Nilgiri hill borders and rest among lush eucalyptus gardens.' }
    ]
  }
];

export const DE_GALLERY = [
  { id: 'gal-1', image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f9abf?auto=format&fit=crop&w=600&q=80', tag: 'Hills', title: 'Misty Tea Gardens of Munnar' },
  { id: 'gal-2', image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=600&q=80', tag: 'Houseboats', title: 'Luxury Houseboat in Alleppey' },
  { id: 'gal-3', image: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=600&q=80', tag: 'Temples', title: 'Glorious Madurai Meenakshi Gopuram' },
  { id: 'gal-4', image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80', tag: 'Temples', title: 'The Majestic Adiyogi Statue' },
  { id: 'gal-5', image: 'https://images.unsplash.com/photo-1598124146163-36819847286d?auto=format&fit=crop&w=600&q=80', tag: 'Hills', title: 'Ooty Heritage Mountain Railway' },
  { id: 'gal-6', image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80', tag: 'Beaches', title: 'The Spectacular Pamban Bridge' }
];

export const DE_FAQS = [
  {
    q: 'How can I customize a South Indian travel packages?',
    a: 'We understand that everyone travels differently! You can click "Book Now" or "Enquire Now" on any tour, select "Custom Package" in our interactive form, or contact our coordinators instantly via WhatsApp. Name your dream destination, and we will tailor it to perfection with customized routes.'
  },
  {
    q: 'Are local drivers familiar with mountainous regions like Munnar and Ooty?',
    a: 'Absolutely. All our travel pilots/chauffeurs have a minimum of 8+ years of commercial alpine driving experience in the Western Ghats mountain hairpins. They speak multiple regional languages (Tamil, Malayalam, Kannada, English, Hindi) and double as certified tour guides.'
  },
  {
    q: 'What is the ideal season to experience the Backwaters of Alleppey?',
    a: 'While the backwaters are mesmerizing year-round, the peak premium season is from September to March, boasting breezy, pleasant sub-tropical weather. Our houseboats are fully retrofitted with modern luxury cooling and mosquito/safety shields to guarantee high comfort.'
  },
  {
    q: 'Does Apex Routes assist with VIP Darshan entries at historical temples?',
    a: 'Yes, indeed. For spiritual packages including Madurai, Rameswaram, and Tanjore, we secure VIP fast-track darshan passes and configure private heritage guides. This saves hours of waiting, especially during festival peak dates.'
  }
];
