export const CAPSULES_DATA = [
  {
    id: 'classic',
    name: 'Classic Capsule®',
    shortName: 'Classic C®',
    description:
      'Classic Capsule® boasts refined aesthetics and a modern interior, creating an intimate retreat in a desert landscape.',
    image: '/images/cap3.png',
    mobileImage: '/images/cap3-mobile.png',
    pricePerNight: 2000,
    specs: [
      { label: 'Square footage', value: '22m2' },
      { label: 'Bed', value: 'King Size' },
      { label: 'Shifting Window', value: 'Available' },
      { label: 'Air Condition', value: 'Available' },
      { label: 'Jacuzzi', value: 'Available' },
      { label: 'Terrace', value: 'None' },
    ],
  },
  {
    id: 'terrace',
    name: 'Terrace Capsule®',
    shortName: 'Terrace C®',
    description:
      'The most prestige capsule with the biggest terrace and jacuzzi with an amazing view of Los Angeles.',
    image: '/images/cap2.png',
    mobileImage: '/images/cap2-mobile.png',
    pricePerNight: 2500,
    specs: [
      { label: 'Square footage', value: '30m2' },
      { label: 'Bed', value: 'King Size' },
      { label: 'Shifting Window', value: 'Available' },
      { label: 'Air Condition', value: 'Available' },
      { label: 'Jacuzzi', value: 'Available' },
      { label: 'Terrace', value: 'Available' },
    ],
  },
  {
    id: 'desert',
    name: 'Desert Capsule®',
    shortName: 'Desert C®',
    description:
      'With its striking architecture and upscale amenities, Desert Capsule® offers an exclusive retreat in the heart of the desert.',
    image: '/images/cap1.png',
    mobileImage: '/images/cap1-mobile.png',
    pricePerNight: 2250,
    specs: [
      { label: 'Square footage', value: '28m2' },
      { label: 'Bed', value: 'King Size' },
      { label: 'Shifting Window', value: 'Available' },
      { label: 'Air Condition', value: 'Available' },
      { label: 'Jacuzzi', value: 'Available' },
      { label: 'Terrace', value: 'None' },
    ],
  },
];

export const CHOOSE_PILLS = [
  'Sustainable',
  'Nature—Care',
  'Smart',
  'Privacy',
  'Spacious',
  'Glassed-in',
];

export const WHY_CAPSULES_FEATURES = [
  {
    index: '01',
    total: '03',
    titleLines: ['Enjoy the view', 'through—the wide', 'panoramic glass', 'window'],
    description:
      'Get closer to the desert nature than ever before and admire this unique, breathtaking landscape.',
    image: '/images/cap3-square.jpg',
    alt: 'Capsules 1',
  },
  {
    index: '02',
    total: '03',
    titleLines: ['Sound of silence—', 'out of the cityrush', 'with completely', 'privacy'],
    description:
      'Here, every whisper of nature recharges your soul—your sanctuary of solitude awaits.',
    image: '/images/cap2-square.jpg',
    alt: 'Capsules 2',
  },
  {
    index: '03',
    total: '03',
    titleLines: ['Relax yourself', 'in—Wooden', 'Jacuzzi'],
    description:
      'Let the natural textures and gentle bubbles transport you to a realm of pure, handcrafted bliss.',
    image: '/images/cap1-square.jpg',
    alt: 'Capsules 3',
  },
];

export const DIFFICULTY_LEVELS = [
  { label: 'Easy', duration: '3-5h duration', bars: 1 },
  { label: 'Medium', duration: '8-12h duration', bars: 2 },
  { label: 'Hard', duration: '24h duration', bars: 3 },
];

export const ACTIVITIES_DATA = [
  {
    index: '01',
    total: '03',
    titleLines: ['Buggy tours', 'in the desert'],
    difficulty: 'Easy',
    description:
      'Explore the terrain on a guided buggy tour that takes you through the desert’s vast and open landscapes.',
    image: '/images/activities-1.png',
    alt: 'Activities Buggy Tours',
  },
  {
    index: '02',
    total: '03',
    titleLines: ['Breathtaking', 'desert hikes'],
    difficulty: 'Medium',
    description:
      'Set out on a hike that offers clear trails, stunning views, and a closer look at the unique desert environment.',
    image: '/images/activities-2.png',
    alt: 'Activities Desert Hikes',
  },
  {
    index: '03',
    total: '03',
    titleLines: ['Exciting group', 'rock climbing'],
    difficulty: 'Hard',
    description:
      'Climbing session on natural sandstone formations, designed to be both challenging and safe while fostering teamwork.',
    image: '/images/activities-3.png',
    alt: 'Activities Rock Climbing',
  },
];

export const REVIEWS_DATA = [
  {
    id: 1,
    quote:
      'Staying at Capsules® in the California desert redefined my retreat — modern design meets nature, and every sunset feels like a serene masterpiece.',
    author: 'Marcus Simpson',
    location: '(New York)',
    avatar: '/images/review1.png',
    alt: 'Avatar 1',
  },
  {
    id: 2,
    quote:
      'Capsules® offered the perfect escape — sleek, modern spaces surrounded by desert stillness. Each moment felt peaceful, grounded, and truly unique.',
    author: 'Lena Morrison',
    location: '(Los Angeles)',
    avatar: '/images/review2.png',
    alt: 'Avatar 2',
  },
  {
    id: 3,
    quote:
      'Capsules® was the perfect desert hideaway — stylish, peaceful, and fully surrounded by stunning views day and night.',
    author: 'Jason Whitaker',
    location: '(San Francisco)',
    avatar: '/images/review3.png',
    alt: 'Avatar 3',
  },
];

export const NAV_LINKS = [
  { label: 'Welcome', targetId: 'hero' },
  { label: 'Introduction', targetId: 'welcome' },
  { label: 'Houses', targetId: 'choose' },
  { label: 'Why Capsules®', targetId: 'why-capsules' },
  { label: 'Activities', targetId: 'discover' },
  { label: 'Feedback', targetId: 'reviews' },
];

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/moyra' },
  { name: 'Instagram', href: 'https://www.instagram.com/moyra_lab' },
  { name: 'Dribbble', href: 'https://dribbble.com/moyra-co' },
  { name: 'Behance', href: 'https://www.behance.net/moyra-co' },
];
