/**
 * Seed Data Script for Sanity CMS
 * 
 * This script imports all the hardcoded data from the sorrento-web components
 * into the Sanity CMS.
 * 
 * Usage:
 * 1. Make sure you're in the studio directory
 * 2. Run: npx sanity exec seed-data.ts --with-user-token
 */

import { createClient, type SanityClient } from '@sanity/client'

const client: SanityClient = createClient({
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || '',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',
  apiVersion: '2024-03-15',
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN, // You'll need to set this
})

// Blog Posts
const blogPosts = [
  {
    title: '10 Hidden Gems in Sorrento Only Locals Know',
    slug: '10-hidden-gems-sorrento',
    category: 'travel-tips',
    excerpt: 'Discover secret spots and local favorites beyond the tourist trail.',
    publishedAt: '2024-01-15',
    readTime: '8 min read',
    author: {
      name: 'Maria Rossi',
      bio: 'Local travel expert and Sorrento native'
    },
    featured: true,
    body: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'While most tourists stick to the main piazza and Marina Grande, Sorrento hides countless treasures waiting to be discovered. From secret gardens to hidden beaches, these local favorites will make your trip truly unforgettable.',
          },
        ],
      },
    ],
  },
  {
    title: 'A Food Lover\'s Guide to Sorrento',
    slug: 'food-lovers-guide-sorrento',
    category: 'food-drink',
    excerpt: 'From limoncello tastings to traditional trattorias, discover Sorrento\'s culinary soul.',
    publishedAt: '2024-01-20',
    readTime: '10 min read',
    author: {
      name: 'Giuseppe Marino',
      bio: 'Food writer and culinary tour guide'
    },
    featured: false,
    body: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Sorrento\'s food scene is a delightful blend of fresh seafood, handmade pasta, and the world\'s best lemons. This guide will take you through the must-try dishes and the best places to find them.',
          },
        ],
      },
    ],
  },
  {
    title: 'Best Beaches Near Sorrento',
    slug: 'best-beaches-near-sorrento',
    category: 'beaches',
    excerpt: 'Find your perfect spot on the coast, from pebble beaches to exclusive beach clubs.',
    publishedAt: '2024-01-25',
    readTime: '6 min read',
    author: {
      name: 'Sofia Bianchi',
      bio: 'Beach expert and water sports enthusiast'
    },
    featured: false,
    body: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'The coastline around Sorrento offers a variety of beautiful beaches, each with its own charm. Whether you prefer bustling beach clubs or secluded coves, there\'s a perfect spot waiting for you.',
          },
        ],
      },
    ],
  },
  {
    title: 'Day Trip to Capri: Complete Guide',
    slug: 'day-trip-capri-guide',
    category: 'day-trips',
    excerpt: 'Everything you need to know for an unforgettable day on the legendary island.',
    publishedAt: '2024-02-01',
    readTime: '12 min read',
    author: {
      name: 'Marco Esposito',
      bio: 'Tour operator specializing in island excursions'
    },
    featured: true,
    body: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'A day trip to Capri is an absolute must when visiting Sorrento. This comprehensive guide covers ferries, what to see, where to eat, and insider tips to make the most of your visit.',
          },
        ],
      },
    ],
  },
  {
    title: 'Limoncello: From Grove to Glass',
    slug: 'limoncello-grove-to-glass',
    category: 'local-culture',
    excerpt: 'The complete story of Sorrento\'s famous lemon liqueur and where to taste the best.',
    publishedAt: '2024-02-05',
    readTime: '7 min read',
    author: {
      name: 'Maria Rossi',
      bio: 'Local travel expert and Sorrento native'
    },
    featured: false,
    body: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Limoncello is more than just a drink in Sorrento - it\'s a tradition passed down through generations. Learn about the famous Sorrento lemons and the art of making this beloved liqueur.',
          },
        ],
      },
    ],
  },
  {
    title: 'Sunset Spots: Best Views in Sorrento',
    slug: 'best-sunset-spots-sorrento',
    category: 'travel-tips',
    excerpt: 'Catch the golden hour at these spectacular viewpoints around town.',
    publishedAt: '2024-02-10',
    readTime: '5 min read',
    author: {
      name: 'Sofia Bianchi',
      bio: 'Beach expert and water sports enthusiast'
    },
    featured: false,
    body: [
      {
        _type: 'block',
        children: [
          {
            _type: 'span',
            text: 'Sorrento\'s dramatic cliffs and coastal position make it perfect for sunset watching. Here are the best spots to catch that magical golden hour.',
          },
        ],
      },
    ],
  },
]

// Restaurants
const restaurants = [
  {
    name: 'Ristorante Bagni Delfino',
    slug: 'bagni-delfino',
    category: 'seafood',
    cuisine: 'Seafood & Mediterranean',
    priceRange: '€€€',
    rating: 4.8,
    description: 'Waterfront dining with fresh catch of the day and stunning marina views.',
    highlights: ['Seafood Pasta', 'Terrace Dining', 'Marina Views', 'Fresh Fish'],
    location: 'Marina Grande',
  },
  {
    name: 'Da Emilia',
    slug: 'da-emilia',
    category: 'traditional-italian',
    cuisine: 'Traditional Neapolitan',
    priceRange: '€€',
    rating: 4.9,
    description: 'Family-run trattoria serving authentic Sorrentine cuisine since 1947.',
    highlights: ['Gnocchi alla Sorrentina', 'Homemade Pasta', 'Family Recipes', 'Local Wine'],
    location: 'Via Marina Grande',
  },
  {
    name: 'L\'Antica Trattoria',
    slug: 'antica-trattoria',
    category: 'traditional-italian',
    cuisine: 'Traditional Italian',
    priceRange: '€€€',
    rating: 4.7,
    description: 'Historic restaurant in a restored monastery with garden seating.',
    highlights: ['Garden Dining', 'Traditional Recipes', 'Wine Cellar', 'Historic Setting'],
    location: 'Via Giuliani',
  },
  {
    name: 'Il Buco',
    slug: 'il-buco',
    category: 'fine-dining',
    cuisine: 'Contemporary Italian',
    priceRange: '€€€€',
    rating: 4.9,
    description: 'Michelin-starred restaurant in 16th-century wine cellar.',
    highlights: ['Michelin Star', 'Wine Pairing', 'Tasting Menu', 'Historic Cellar'],
    location: 'Piazza Sant\'Antonino',
  },
  {
    name: 'Pizzeria Da Franco',
    slug: 'pizzeria-da-franco',
    category: 'pizza',
    cuisine: 'Neapolitan Pizza',
    priceRange: '€',
    rating: 4.6,
    description: 'Local favorite for authentic Neapolitan pizza in a casual setting.',
    highlights: ['Wood-Fired Pizza', 'Local Favorite', 'Casual Dining', 'Great Value'],
    location: 'Corso Italia',
  },
  {
    name: 'Ristorante \'O Parrucchiano La Favorita',
    slug: 'o-parrucchiano',
    category: 'traditional-italian',
    cuisine: 'Sorrentine Cuisine',
    priceRange: '€€€',
    rating: 4.7,
    description: 'Historic restaurant famous for its lemon grove courtyard dining.',
    highlights: ['Lemon Grove', 'Historic Restaurant', 'Fresh Pasta', 'Garden Setting'],
    location: 'Corso Italia',
  },
]

// Accommodations
const accommodations = [
  {
    name: 'Grand Hotel Excelsior Vittoria',
    slug: 'grand-hotel-excelsior-vittoria',
    type: 'hotel',
    priceRange: '€€€€',
    rating: 4.9,
    description: 'Iconic 5-star hotel with panoramic views, lush gardens, and Michelin-starred dining.',
    highlights: ['Pool', 'Spa', 'Restaurant', 'Sea View'],
    location: 'Piazza Tasso',
  },
  {
    name: 'Bellevue Syrene',
    slug: 'bellevue-syrene',
    type: 'hotel',
    priceRange: '€€€€',
    rating: 4.8,
    description: 'Elegant clifftop hotel with private beach access and breathtaking bay views.',
    highlights: ['Private Beach', 'Spa', 'Pool', 'Fine Dining'],
    location: 'Piazza della Vittoria',
  },
  {
    name: 'Hotel Maison La Minervetta',
    slug: 'maison-la-minervetta',
    type: 'hotel',
    priceRange: '€€€',
    rating: 4.8,
    description: 'Intimate boutique hotel carved into the cliffside with stunning contemporary design.',
    highlights: ['Sea View', 'Breakfast Included', 'Rooftop Terrace', 'WiFi'],
    location: 'Via Capo',
  },
  {
    name: 'Casa Astarita B&B',
    slug: 'casa-astarita',
    type: 'b-and-b',
    priceRange: '€€',
    rating: 4.7,
    description: 'Charming B&B in historic palazzo with personalized service and homemade breakfast.',
    highlights: ['Free Breakfast', 'Central Location', 'Family-Run', 'Garden'],
    location: 'Corso Italia',
  },
  {
    name: 'Villa Bohème Luxury Apartments',
    slug: 'villa-boheme',
    type: 'apartment',
    priceRange: '€€€',
    rating: 4.9,
    description: 'Stylish apartments with fully equipped kitchens, perfect for longer stays.',
    highlights: ['Kitchen', 'Terrace', 'WiFi', 'Central Location'],
    location: 'Via Fuorimura',
  },
  {
    name: 'Il Nido Hotel Sorrento',
    slug: 'il-nido-hotel',
    type: 'hotel',
    priceRange: '€€',
    rating: 4.6,
    description: 'Comfortable hotel with rooftop pool and easy access to town center.',
    highlights: ['Rooftop Pool', 'Restaurant', 'Bar', 'WiFi'],
    location: 'Via Degli Aranci',
  },
]

// Activities
const activities = [
  {
    name: 'Boat Tour to Capri',
    slug: 'boat-tour-capri',
    category: 'water-activities',
    duration: 'Full Day',
    description: 'Discover the legendary Blue Grotto and circumnavigate the stunning island of Capri.',
    highlights: ['Blue Grotto', 'Faraglioni Rocks', 'Marina Piccola'],
    bestFor: 'Everyone',
  },
  {
    name: 'Cooking Class Experience',
    slug: 'cooking-class',
    category: 'culinary',
    duration: '3-4 hours',
    description: 'Learn to make authentic Italian pasta, pizza, and limoncello with local chefs.',
    highlights: ['Hands-on Cooking', 'Local Recipes', 'Wine Tasting'],
    bestFor: 'Food Lovers',
  },
  {
    name: 'Marina Grande Beach',
    slug: 'marina-grande-beach',
    category: 'beaches',
    duration: 'Half Day',
    description: 'Relax at the charming fishing village beach with crystal-clear waters and local restaurants.',
    highlights: ['Beach Clubs', 'Restaurants', 'Swimming'],
    bestFor: 'Beach Lovers',
  },
  {
    name: 'Walk to Punta Campanella',
    slug: 'punta-campanella-walk',
    category: 'nature-hiking',
    duration: '4-5 hours',
    description: 'Scenic coastal hike through lemon groves with breathtaking views of the peninsula.',
    highlights: ['Coastal Views', 'Lemon Groves', 'Ancient Ruins'],
    bestFor: 'Active Travelers',
  },
  {
    name: 'Cloister of San Francesco',
    slug: 'cloister-san-francesco',
    category: 'cultural',
    duration: '1 hour',
    description: '14th-century monastery with peaceful gardens, often hosting concerts and events.',
    highlights: ['Historic Architecture', 'Gardens', 'Art Exhibitions'],
    bestFor: 'Culture Enthusiasts',
  },
  {
    name: 'Corso Italia Shopping',
    slug: 'corso-italia-shopping',
    category: 'shopping',
    duration: '2-3 hours',
    description: 'Main shopping street with boutiques, local crafts, and limoncello shops.',
    highlights: ['Local Crafts', 'Fashion', 'Souvenirs', 'Limoncello'],
    bestFor: 'Shoppers',
  },
]

// Destinations
const destinations = [
  {
    name: 'Capri',
    slug: 'capri',
    tagline: 'The Jewel of the Mediterranean',
    excerpt: 'Legendary island paradise with stunning natural beauty and glamorous atmosphere.',
    featured: true,
    transport: [
      {
        type: 'ferry',
        description: 'Regular fast ferries and hydrofoils from Marina Piccola',
        duration: '20-40 min',
        cost: '€20-35',
      },
    ],
    mustSee: [
      {
        name: 'Blue Grotto',
        description: 'Famous sea cave with mesmerizing blue waters',
      },
      {
        name: 'Faraglioni Rocks',
        description: 'Iconic limestone rock formations',
      },
      {
        name: 'Gardens of Augustus',
        description: 'Botanical gardens with panoramic views',
      },
    ],
    tips: [
      'Visit early morning or late afternoon to avoid crowds',
      'Book Blue Grotto tickets in advance during peak season',
      'Wear comfortable shoes for walking the steep streets',
    ],
  },
  {
    name: 'Amalfi Coast',
    slug: 'amalfi',
    tagline: 'UNESCO World Heritage Wonder',
    excerpt: 'Dramatic coastal drive with colorful cliffside villages and breathtaking views.',
    featured: true,
    transport: [
      {
        type: 'bus',
        description: 'SITA bus along the scenic coastal road',
        duration: '1-2 hours',
        cost: '€2-10',
      },
      {
        type: 'ferry',
        description: 'Seasonal ferries to Positano and Amalfi',
        duration: '30-60 min',
        cost: '€15-25',
      },
    ],
    mustSee: [
      {
        name: 'Positano',
        description: 'Picture-perfect village cascading down to the sea',
      },
      {
        name: 'Amalfi Cathedral',
        description: 'Stunning 9th-century cathedral in Amalfi town',
      },
      {
        name: 'Ravello',
        description: 'Hilltop town with magnificent gardens',
      },
    ],
    tips: [
      'The coastal road can be very windy - consider motion sickness medication',
      'Ferries are often faster and more comfortable than buses',
      'Book accommodations well in advance for summer visits',
    ],
  },
  {
    name: 'Naples',
    slug: 'naples',
    tagline: 'Vibrant Heart of Southern Italy',
    excerpt: 'Historic city with incredible art, authentic pizza, and energetic street life.',
    featured: true,
    transport: [
      {
        type: 'train',
        description: 'Circumvesuviana train from Sorrento station',
        duration: '70 min',
        cost: '€4-5',
      },
    ],
    mustSee: [
      {
        name: 'Naples Historic Center',
        description: 'UNESCO World Heritage Site with ancient streets',
      },
      {
        name: 'National Archaeological Museum',
        description: 'World-class collection of Roman artifacts',
      },
      {
        name: 'Pizza Napoletana',
        description: 'Try authentic pizza in its birthplace',
      },
    ],
    tips: [
      'Keep valuables secure in crowded areas',
      'Try pizza at L\'Antica Pizzeria da Michele',
      'Use the metro to get around the city efficiently',
    ],
  },
]

// Testimonials
const testimonials = [
  {
    name: 'Sarah Parker',
    location: 'London, UK',
    text: 'Welcome2Sorrento made our trip absolutely unforgettable. The local recommendations and insider tips helped us discover places we never would have found on our own.',
    rating: 5,
    featured: true,
    order: 1,
  },
  {
    name: 'Michael Chen',
    location: 'San Francisco, USA',
    text: 'The restaurant recommendations were spot-on! Every meal was incredible, and the cooking class was a highlight of our trip.',
    rating: 5,
    featured: false,
    order: 2,
  },
  {
    name: 'Emma Schmidt',
    location: 'Berlin, Germany',
    text: 'Perfect guide for first-time visitors. We felt confident exploring with all the detailed information and maps provided.',
    rating: 5,
    featured: false,
    order: 3,
  },
]

// Local Specialties
const localSpecialties = [
  {
    name: 'Gnocchi alla Sorrentina',
    slug: 'gnocchi-alla-sorrentina',
    category: 'food',
    description: 'Potato dumplings with tomato, mozzarella, and basil - baked to perfection',
  },
  {
    name: 'Limoncello',
    slug: 'limoncello',
    category: 'drinks',
    description: 'Sweet lemon liqueur made from famous Sorrento lemons - a must-try digestif',
  },
  {
    name: 'Scialatielli ai Frutti di Mare',
    slug: 'scialatielli-frutti-di-mare',
    category: 'food',
    description: 'Fresh handmade pasta ribbons with mixed seafood in a light tomato sauce',
  },
  {
    name: 'Delizia al Limone',
    slug: 'delizia-al-limone',
    category: 'desserts',
    description: 'Lemon-flavored sponge cake dessert with cream - the perfect sweet ending',
  },
]

// Helper function to create documents
async function createDocuments() {
  console.log('Starting seed data import...\n')

  try {
    // Create Blog Posts
    console.log('Creating blog posts...')
    for (const post of blogPosts) {
      await client.create({
        _type: 'blogPost',
        ...post,
        slug: { _type: 'slug', current: post.slug },
      })
      console.log(`✓ Created: ${post.title}`)
    }

    // Create Restaurants
    console.log('\nCreating restaurants...')
    for (const restaurant of restaurants) {
      await client.create({
        _type: 'restaurant',
        ...restaurant,
        slug: { _type: 'slug', current: restaurant.slug },
      })
      console.log(`✓ Created: ${restaurant.name}`)
    }

    // Create Accommodations
    console.log('\nCreating accommodations...')
    for (const accommodation of accommodations) {
      await client.create({
        _type: 'accommodation',
        ...accommodation,
        slug: { _type: 'slug', current: accommodation.slug },
      })
      console.log(`✓ Created: ${accommodation.name}`)
    }

    // Create Activities
    console.log('\nCreating activities...')
    for (const activity of activities) {
      await client.create({
        _type: 'activity',
        ...activity,
        slug: { _type: 'slug', current: activity.slug },
      })
      console.log(`✓ Created: ${activity.name}`)
    }

    // Create Destinations
    console.log('\nCreating destinations...')
    for (const destination of destinations) {
      await client.create({
        _type: 'destination',
        ...destination,
        slug: { _type: 'slug', current: destination.slug },
        description: [
          {
            _type: 'block',
            children: [
              {
                _type: 'span',
                text: destination.excerpt,
              },
            ],
          },
        ],
      })
      console.log(`✓ Created: ${destination.name}`)
    }

    // Create Testimonials
    console.log('\nCreating testimonials...')
    for (const testimonial of testimonials) {
      await client.create({
        _type: 'testimonial',
        ...testimonial,
      })
      console.log(`✓ Created: ${testimonial.name}`)
    }

    // Create Local Specialties
    console.log('\nCreating local specialties...')
    for (const specialty of localSpecialties) {
      await client.create({
        _type: 'localSpecialty',
        ...specialty,
        slug: { _type: 'slug', current: specialty.slug },
      })
      console.log(`✓ Created: ${specialty.name}`)
    }

    console.log('\n✅ Seed data import completed successfully!')
    console.log('\nNext steps:')
    console.log('1. Visit your Sanity Studio at http://localhost:3333')
    console.log('2. Add images to your content')
    console.log('3. Review and publish all documents')
  } catch (error) {
    console.error('❌ Error importing seed data:', error)
    throw error
  }
}

// Run the script
createDocuments()

