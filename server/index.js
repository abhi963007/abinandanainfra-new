import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const CAPSULES = [
  {
    id: 'classic',
    name: 'Classic Capsule®',
    shortName: 'Classic C®',
    description:
      'Classic Capsule® boasts refined aesthetics and a modern interior, creating an intimate retreat in a desert landscape.',
    image: '/images/cap3.png',
    mapThumb: '/images/cap3.png',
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
    mapThumb: '/images/cap2.png',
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
    mapThumb: '/images/cap1.png',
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

const ACTIVITIES = [
  {
    id: '01',
    total: '03',
    titleLine1: 'Buggy tours',
    titleLine2: 'in the desert',
    difficulty: 'Easy',
    description:
      'Explore the terrain on a guided buggy tour that takes you through the desert’s vast and open landscapes.',
    image: '/images/activities-1.png',
    alt: 'Activities Buggy Tours',
  },
  {
    id: '02',
    total: '03',
    titleLine1: 'Breathtaking',
    titleLine2: 'desert hikes',
    difficulty: 'Medium',
    description:
      'Set out on a hike that offers clear trails, stunning views, and a closer look at the unique desert environment.',
    image: '/images/activities-2.png',
    alt: 'Activities Desert Hikes',
  },
  {
    id: '03',
    total: '03',
    titleLine1: 'Exciting group',
    titleLine2: 'rock climbing',
    difficulty: 'Hard',
    description:
      'Climbing session on natural sandstone formations, designed to be both challenging and safe while fostering teamwork.',
    image: '/images/activities-3.png',
    alt: 'Activities Rock Climbing',
  },
];

const REVIEWS = [
  {
    id: 1,
    quote:
      'Staying at Capsules® in the California desert redefined my retreat — modern design meets nature, and every sunset feels like a serene masterpiece.',
    author: 'Marcus Simpson',
    location: '(New York)',
    avatar: '/images/review1.png',
  },
  {
    id: 2,
    quote:
      'Capsules® offered the perfect escape — sleek, modern spaces surrounded by desert stillness. Each moment felt peaceful, grounded, and truly unique.',
    author: 'Lena Morrison',
    location: '(Los Angeles)',
    avatar: '/images/review2.png',
  },
  {
    id: 3,
    quote:
      'Capsules® was the perfect desert hideaway — stylish, peaceful, and fully surrounded by stunning views day and night.',
    author: 'Jason Whitaker',
    location: '(San Francisco)',
    avatar: '/images/review3.png',
  },
];

const reservationsLog = [];

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'capsules-moyra-clone-api' });
});

app.get('/api/capsules', (_req, res) => {
  res.json({ capsules: CAPSULES });
});

app.get('/api/activities', (_req, res) => {
  res.json({ activities: ACTIVITIES });
});

app.get('/api/reviews', (_req, res) => {
  res.json({ reviews: REVIEWS });
});

app.post('/api/reservations', (req, res) => {
  const { capsuleId, checkIn, checkOut } = req.body || {};
  const capsule = CAPSULES.find((c) => c.id === capsuleId) || CAPSULES[0];

  const start = checkIn ? new Date(checkIn) : new Date();
  const end = checkOut ? new Date(checkOut) : new Date(start.getTime() + 5 * 86400000);
  const diffMs = end.getTime() - start.getTime();
  const nights = Math.max(1, Math.round(diffMs / 86400000));
  const totalCost = nights * capsule.pricePerNight;

  const entry = {
    id: `res_${Date.now()}`,
    capsuleId: capsule.id,
    capsuleName: capsule.name,
    checkIn: start.toISOString().slice(0, 10),
    checkOut: end.toISOString().slice(0, 10),
    nights,
    totalCost,
    currency: 'USD',
    conceptNote:
      'This website is just the concept work done by Moyra—a premium digital lab.',
    createdAt: new Date().toISOString(),
  };

  reservationsLog.push(entry);
  res.status(201).json(entry);
});

const distPath = path.join(rootDir, 'dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distPath, 'index.html'));
  });
} else {
  app.use(express.static(path.join(rootDir, 'public')));
}

app.listen(PORT, () => {
  console.log(`Capsules Node.js server listening on http://localhost:${PORT}`);
});
