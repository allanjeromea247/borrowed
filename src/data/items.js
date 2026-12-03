/*
  items.js — Local sample data for the Discover page.

  Each item object has:
    id          Unique number. Used as a React list key.
    name        Human-readable item name shown on the card.
    category    One of the category strings used by the filter buttons.
    description Short sentence shown in the detail modal (placeholder).
    available   Boolean. true = "Available", false = "Borrowed".
    imageUrl    URL from Unsplash (free, no API key needed for direct image links).
    owner       Name of the community member who listed the item.

  When you connect to MongoDB later, this array will be replaced by
  data fetched from your Express API.  Nothing else in the app needs
  to change — just swap the source.
*/

const items = [
  {
    id: 1,
    name: 'Scientific Calculator',
    category: 'Study',
    description: 'Casio FX-991ES Plus. Great for engineering and science exams.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&q=80',
    owner: 'Priya S.',
  },
  {
    id: 2,
    name: 'Compact Umbrella',
    category: 'Outdoors',
    description: 'Foldable travel umbrella, fits in any bag. Auto-open.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80',
    owner: 'Rajan M.',
  },
  {
    id: 3,
    name: 'Strategy Board Game',
    category: 'Games',
    description: 'Catan (5th edition). Complete with all expansions.',
    available: false,
    imageUrl: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400&q=80',
    owner: 'Ananya K.',
  },
  {
    id: 4,
    name: 'Basic Toolkit',
    category: 'Tools',
    description: 'Screwdrivers, pliers, hammer, measuring tape. Everything for small repairs.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=400&q=80',
    owner: 'Dev P.',
  },
  {
    id: 5,
    name: 'DSLR Camera',
    category: 'Electronics',
    description: 'Canon EOS 1500D with 18-55 mm kit lens. Good for college events.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&q=80',
    owner: 'Sahil R.',
  },
  {
    id: 6,
    name: 'Yoga Mat',
    category: 'Sports',
    description: '6 mm thick, non-slip surface. Lightly used.',
    available: false,
    imageUrl: 'https://images.unsplash.com/photo-1601925228843-c6e7c9a97ba0?w=400&q=80',
    owner: 'Meera N.',
  },
  {
    id: 7,
    name: 'Portable Projector',
    category: 'Electronics',
    description: 'Mini LED projector, 1080p support. Useful for group study or movie nights.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1536240478700-b869ad10e2d6?w=400&q=80',
    owner: 'Kartik A.',
  },
  {
    id: 8,
    name: 'Badminton Set',
    category: 'Sports',
    description: 'Two rackets, shuttlecocks, and a net. Ready for the park.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=400&q=80',
    owner: 'Farhan Q.',
  },
  {
    id: 9,
    name: 'Puzzle (1000 pieces)',
    category: 'Games',
    description: 'Ravensburger scenic landscape puzzle. All pieces present.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1555861496-0666c8981751?w=400&q=80',
    owner: 'Deepa L.',
  },
  {
    id: 10,
    name: 'Drill Machine',
    category: 'Tools',
    description: 'Bosch corded drill, 500 W. Comes with a set of drill bits.',
    available: false,
    imageUrl: 'https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=400&q=80',
    owner: 'Vikram S.',
  },
  {
    id: 11,
    name: 'Backpack',
    category: 'Outdoors',
    description: '30 L hiking backpack with laptop sleeve. Good for day trips.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80',
    owner: 'Nisha T.',
  },
  {
    id: 12,
    name: 'Whiteboard',
    category: 'Study',
    description: 'A3 desktop whiteboard with markers and eraser. Handy for notes.',
    available: true,
    imageUrl: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=400&q=80',
    owner: 'Arun B.',
  },
]

export default items
