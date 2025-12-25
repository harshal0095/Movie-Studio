
import { Movie, Genre, GalleryItem } from '../types';

export const MOVIES: Movie[] = [
  {
    id: '1',
    title: 'THE LAST VOYAGE',
    year: 2024,
    rating: 8.9,
    duration: '2h 45m',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    description: 'In the year 2341, a lone spacecraft drifts through the Andromeda galaxy carrying the last vestiges of human consciousness.',
    image: 'https://images.unsplash.com/photo-1614728263952-84ea256f9679?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Cillian Murphy', role: 'Commander Elias', image: 'https://picsum.photos/seed/cillian/200/300' },
      { name: 'Emma Stone', role: 'Dr. Sarah', image: 'https://picsum.photos/seed/emma/200/300' },
      { name: 'Tom Hardy', role: 'Engineer Jax', image: 'https://picsum.photos/seed/tom/200/300' }
    ]
  },
  {
    id: '2',
    title: 'CRIMSON NIGHT',
    year: 2023,
    rating: 9.2,
    duration: '2h 10m',
    genre: ['Thriller', 'Noir', 'Action'],
    description: 'A retired detective is pulled back into a web of conspiracy when a string of high-profile murders mirrors an unsolved case from his past.',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1509248961158-e54f6934749c?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Christian Bale', role: 'Det. Miller', image: 'https://picsum.photos/seed/bale/200/300' },
      { name: 'Ana de Armas', role: 'Isabella', image: 'https://picsum.photos/seed/ana/200/300' }
    ]
  },
  {
    id: '3',
    title: 'OPPENHEIMER',
    year: 2023,
    rating: 8.4,
    duration: '3h 0m',
    genre: ['Biography', 'Drama', 'History'],
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    image: 'https://images.unsplash.com/photo-1533928298208-27ff66555d8d?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Cillian Murphy', role: 'J. Robert Oppenheimer', image: 'https://picsum.photos/seed/cmurphy/200/300' },
      { name: 'Emily Blunt', role: 'Kitty Oppenheimer', image: 'https://picsum.photos/seed/eblunt/200/300' }
    ]
  },
  {
    id: '4',
    title: 'DUNE: PART TWO',
    year: 2024,
    rating: 8.8,
    duration: '2h 46m',
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1444080748397-f442aa95c3e5?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Timothée Chalamet', role: 'Paul Atreides', image: 'https://picsum.photos/seed/timo/200/300' },
      { name: 'Zendaya', role: 'Chani', image: 'https://picsum.photos/seed/zend/200/300' }
    ]
  },
  {
    id: 'h1',
    title: 'BRAHMASTRA',
    year: 2022,
    rating: 7.2,
    duration: '2h 47m',
    genre: ['Hindi', 'Fantasy', 'Action'],
    description: 'Shiva, a young man on the brink of a grand love, is chosen to save the universe from the powerful Brahmastra.',
    image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Ranbir Kapoor', role: 'Shiva', image: 'https://picsum.photos/seed/ranbir/200/300' },
      { name: 'Alia Bhatt', role: 'Isha', image: 'https://picsum.photos/seed/alia/200/300' }
    ]
  },
  {
    id: 'h2',
    title: 'JAWAN',
    year: 2023,
    rating: 7.5,
    duration: '2h 49m',
    genre: ['Hindi', 'Action', 'Thriller'],
    description: 'A man is driven by a personal vendetta to rectify the wrongs in society, while keeping a promise made years ago.',
    image: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Shah Rukh Khan', role: 'Azad', image: 'https://picsum.photos/seed/srk/200/300' }
    ]
  },
  {
    id: 'h3',
    title: 'PATHAAN',
    year: 2023,
    rating: 7.0,
    duration: '2h 26m',
    genre: ['Hindi', 'Action', 'Thriller'],
    description: 'An exiled RAW agent is assigned to take down a private terror organization that has a deadly plan for India.',
    image: 'https://images.unsplash.com/photo-1505686994434-e3cc5abf1330?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Shah Rukh Khan', role: 'Pathaan', image: 'https://picsum.photos/seed/srk/200/300' },
      { name: 'Deepika Padukone', role: 'Rubina', image: 'https://picsum.photos/seed/deepika/200/300' }
    ]
  },
  {
    id: 'h4',
    title: 'DANGAL',
    year: 2016,
    rating: 8.3,
    duration: '2h 41m',
    genre: ['Hindi', 'Biography', 'Drama', 'Sports'],
    description: 'The incredible true story of a father who trains his daughters to become world-class wrestlers against all social odds.',
    image: 'https://images.unsplash.com/photo-1517673132405-a56a62b18acc?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Aamir Khan', role: 'Mahavir Phogat', image: 'https://picsum.photos/seed/aamir/200/300' }
    ]
  },
  {
    id: 'h5',
    title: 'RRR',
    year: 2022,
    rating: 7.8,
    duration: '3h 7m',
    genre: ['Hindi', 'Action', 'Drama', 'History'],
    description: 'A fictitious story about two legendary revolutionaries and their journey away from home before they started fighting for their country in 1920s.',
    image: 'https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'N.T. Rama Rao Jr.', role: 'Bheem', image: 'https://picsum.photos/seed/ntr/200/300' },
      { name: 'Ram Charan', role: 'Rama Raju', image: 'https://picsum.photos/seed/rc/200/300' }
    ]
  },
  {
    id: 'h6',
    title: '12TH FAIL',
    year: 2023,
    rating: 8.9,
    duration: '2h 27m',
    genre: ['Hindi', 'Biography', 'Drama'],
    description: 'Based on the real-life story of IPS officer Manoj Kumar Sharma and IRS officer Shraddha Joshi.',
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Vikrant Massey', role: 'Manoj', image: 'https://picsum.photos/seed/vikrant/200/300' }
    ]
  },
  {
    id: 'h7',
    title: 'ANIMAL',
    year: 2023,
    rating: 6.8,
    duration: '3h 21m',
    genre: ['Hindi', 'Action', 'Crime', 'Drama'],
    description: 'A father-son bond carved in blood. A son will stop at nothing to avenge his father.',
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Ranbir Kapoor', role: 'Ranvijay Singh', image: 'https://picsum.photos/seed/ranbir2/200/300' }
    ]
  },
  {
    id: 'h8',
    title: 'KANTARA',
    year: 2022,
    rating: 8.2,
    duration: '2h 30m',
    genre: ['Hindi', 'Action', 'Adventure', 'Drama'],
    description: 'A conflict between humanity and nature, where a forest officer and a local man clash in the mystical woods.',
    image: 'https://images.unsplash.com/photo-1502082553245-f0bc5a6f7a4e?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Rishab Shetty', role: 'Shiva', image: 'https://picsum.photos/seed/rishab/200/300' }
    ]
  },
  {
    id: 'g1',
    title: 'CHHELLO SHOW',
    year: 2021,
    rating: 8.5,
    duration: '1h 50m',
    genre: ['Gujarati', 'Drama'],
    description: 'A nine-year-old boy in a remote village in India begins a lifelong love affair with cinema when he bribes his way into a rundown movie palace.',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Bhavin Rabari', role: 'Samay', image: 'https://picsum.photos/seed/bhavin/200/300' }
    ]
  },
  {
    id: 'g2',
    title: 'HELLARO',
    year: 2019,
    rating: 8.7,
    duration: '2h 1m',
    genre: ['Gujarati', 'Musical', 'Drama'],
    description: 'In a remote village in Kutch, a group of women who are suppressed by a patriarchal society meet a drummer in the middle of the desert.',
    image: 'https://images.unsplash.com/photo-1512401831510-432857e4e082?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Shraddha Dangar', role: 'Manjhri', image: 'https://picsum.photos/seed/shraddha/200/300' }
    ]
  },
  {
    id: 'g3',
    title: 'NAADI DOSH',
    year: 2022,
    rating: 7.8,
    duration: '2h 15m',
    genre: ['Gujarati', 'Romance', 'Drama'],
    description: 'A modern love story that challenges traditional astrological beliefs and the generational gap in contemporary Gujarat.',
    image: 'https://images.unsplash.com/photo-1516589174184-c68526674fd4?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Yash Soni', role: 'Kevin', image: 'https://picsum.photos/seed/yash/200/300' },
      { name: 'Janki Bodiwala', role: 'Riddhi', image: 'https://picsum.photos/seed/janki/200/300' }
    ]
  },
  {
    id: 'g4',
    title: 'KUTCH EXPRESS',
    year: 2023,
    rating: 7.9,
    duration: '2h 24m',
    genre: ['Gujarati', 'Drama'],
    description: 'A journey of self-discovery and the complexities of human relationships set against the backdrop of the vibrant Rann of Kutch.',
    image: 'https://images.unsplash.com/photo-1524230659192-35f3458f4505?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Ratna Pathak Shah', role: 'Mother', image: 'https://picsum.photos/seed/ratna/200/300' },
      { name: 'Manasi Parekh', role: 'Monghi', image: 'https://picsum.photos/seed/manasi/200/300' }
    ]
  },
  {
    id: 'g5',
    title: 'CHAL JEEVI LAIYE',
    year: 2019,
    rating: 9.1,
    duration: '2h 19m',
    genre: ['Gujarati', 'Adventure', 'Comedy', 'Drama'],
    description: 'A father-son duo goes on an adventurous journey to Uttarakhand to fulfill the father’s last wish.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Siddharth Randeria', role: 'Bipin', image: 'https://picsum.photos/seed/sid/200/300' },
      { name: 'Yash Soni', role: 'Aditya', image: 'https://picsum.photos/seed/yash2/200/300' }
    ]
  },
  {
    id: 'g6',
    title: 'FAKT MAHILAO MAATE',
    year: 2022,
    rating: 7.5,
    duration: '2h 12m',
    genre: ['Gujarati', 'Comedy', 'Drama'],
    description: 'A young man gets the power to hear what women are thinking, leading to hilarious and touching moments.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1485846234645-a62644ef7467?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Yash Soni', role: 'Chintan', image: 'https://picsum.photos/seed/yash3/200/300' }
    ]
  },
  {
    id: 'g7',
    title: 'GUJJUBHAI THE GREAT',
    year: 2015,
    rating: 8.4,
    duration: '2h 25m',
    genre: ['Gujarati', 'Comedy'],
    description: 'The story of Hasmukh Gandhi whose daughter is in love with a guy he doesn’t like, leading to chaotic comic situations.',
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Siddharth Randeria', role: 'Gujjubhai', image: 'https://picsum.photos/seed/sid2/200/300' }
    ]
  },
  {
    id: '5',
    title: 'THE DARK KNIGHT',
    year: 2008,
    rating: 9.0,
    duration: '2h 32m',
    genre: ['Action', 'Crime', 'Drama'],
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability.',
    image: 'https://images.unsplash.com/photo-1531259683007-016a7b628fc3?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Christian Bale', role: 'Bruce Wayne', image: 'https://picsum.photos/seed/bale/200/300' },
      { name: 'Heath Ledger', role: 'Joker', image: 'https://picsum.photos/seed/ledger/200/300' }
    ]
  },
  {
    id: '6',
    title: 'INCEPTION',
    year: 2010,
    rating: 8.8,
    duration: '2h 28m',
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    image: 'https://images.unsplash.com/photo-1506466010722-395aa2bef877?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Leonardo DiCaprio', role: 'Cobb', image: 'https://picsum.photos/seed/leo/200/300' }
    ]
  },
  {
    id: '7',
    title: 'INTERSTELLAR',
    year: 2014,
    rating: 8.7,
    duration: '2h 49m',
    genre: ['Adventure', 'Drama', 'Sci-Fi'],
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=800',
    backdrop: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1920',
    cast: [
      { name: 'Matthew McConaughey', role: 'Cooper', image: 'https://picsum.photos/seed/matthew/200/300' },
      { name: 'Anne Hathaway', role: 'Brand', image: 'https://picsum.photos/seed/anne/200/300' }
    ]
  }
];

export const GENRES: Genre[] = [
  { id: 'hindi', name: 'HINDI', image: 'https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?auto=format&fit=crop&q=80&w=1200', description: 'Experience the magic of Bollywood and beyond.' },
  { id: 'gujarati', name: 'GUJARATI', image: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1200', description: 'Heartfelt stories from the land of Gujarat.' },
  { id: 'scifi', name: 'SCI-FI', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200', description: 'Explore the boundaries of human imagination and technology.' },
  { id: 'noir', name: 'NOIR', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1200', description: 'Shadows, crime, and the gray areas of morality.' },
  { id: 'action', name: 'ACTION', image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=1200', description: 'High-octane sequences and thrilling encounters.' }
];

export const GALLERY: GalleryItem[] = Array.from({ length: 9 }).map((_, i) => ({
  id: `${i}`,
  title: `Scene #${i + 1}`,
  image: `https://picsum.photos/seed/movie${i}/1200/800`,
  category: i % 2 === 0 ? 'Behind the Scenes' : 'Stills'
}));
