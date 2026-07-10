export const hotelInfo = {
  name: 'Soljam Hotel',
  tagline: 'Experience Traditional Hospitality with Modern City Views',
  description: 'Welcome to Soljam Hotel, located centrally in Asella. We cater to corporate professionals, NGO workshop attendees, and eco-tourists exploring the Arsi Zone.',
  location: 'X44J+2V7, Asella, Oromia, Ethiopia',
  phones: ['+251 93 010 7422'],
  email: 'info@soljambusinessplc.com',
  telegram: '@soljamhotel',
  coordinates: { lat: 7.9539, lng: 39.1353 },
}

export const stats = [
  { number: 4.3, label: 'Public Rating', suffix: '/5' },
  { number: 24, label: 'Reception', suffix: '/7' },
  { number: 100, label: 'Corporate Events Yearly', suffix: '+' },
  { number: 10, label: 'Years Experience', suffix: '+' },
]

export const services = [
  { icon: 'Utensils', title: 'Full-Service Restaurant', description: 'Authentic traditional Ethiopian dishes and regional Oromo culinary specialties' },
  { icon: 'Wine', title: 'Local Bar Lounge', description: 'Attached popular local bar lounge' },
  { icon: 'Users', title: 'Conference & Event Halls', description: 'Recognized local hub for institutional events like the Arsi Zone Access to Justice Seminars' },
  { icon: 'Droplets', title: 'Hot Water Showers', description: 'Private hot-water bathrooms in all rooms' },
  { icon: 'Car', title: 'Complimentary Guest Parking', description: 'Secure parking facilities for all guests' },
  { icon: 'Briefcase', title: 'Corporate Workshops', description: 'Ideal lodging for legal and regional NGO workshop attendees' },
  { icon: 'Leaf', title: 'Eco-Tour Lodging', description: 'Perfect for birdwatchers or travelers returning from the Bale Mountains or Awash routes' },
  { icon: 'Concierge', title: '24/7 Front Desk Support', description: '24/7 front desk and room service for your convenience' },
  { icon: 'Wifi', title: 'Free WiFi', description: 'High-speed internet access for professionals' },
  { icon: 'Coffee', title: 'Fresh Local Juices', description: 'Seasonal fresh local fruit juices sourced from the nearby irrigated valleys' },
]

export const rooms = [
  {
    id: 'single-room',
    name: 'Standard Single Room',
    price: 1200,
    capacity: 1,
    size: '20 sqm',
    description: 'A comfortable single room emphasizing essential professional amenities including a reliable workspace desk and private hot-water bathroom. Enjoy traditional hospitality and city views.',
    image: 'https://images.unsplash.com/photo-1598928506311-c55dd10a56e0?q=80&w=1200&auto=format&fit=crop',
    amenities: ['Single Bed', 'Reliable Workspace Desk', 'Private Hot-Water Bathroom', 'Free WiFi', 'City View', 'Room Service'],
    featured: true,
  },
  {
    id: 'twin-room',
    name: 'Twin Room',
    price: 1800,
    capacity: 2,
    size: '25 sqm',
    description: 'Spacious twin room with two comfortable beds, ideal for corporate colleagues or eco-tourists traveling together. Includes workspace desks and private hot-water bathrooms.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200&auto=format&fit=crop',
    amenities: ['Two Single Beds', 'Reliable Workspace Desk', 'Private Hot-Water Bathroom', 'Free WiFi', 'City View', 'Room Service'],
    featured: true,
  },
  {
    id: 'executive-suite',
    name: 'Executive Suite',
    price: 3500,
    capacity: 3,
    size: '45 sqm',
    description: 'Our finest accommodation for professionals, featuring a separate living area, premium amenities, reliable workspace, and stunning city views of Asella.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1200&auto=format&fit=crop',
    amenities: ['King Size Bed', 'Reliable Workspace Desk', 'Private Hot-Water Bathroom', 'Free WiFi', 'Living Room', 'City View', 'Room Service'],
    featured: true,
  },
]

export const menuCategories = [
  {
    title: 'Traditional Ethiopian & Oromo Specialties',
    description: 'Authentic Ethiopian dishes and regional Oromo culinary specialties',
    items: [
      { name: 'Doro Wot', description: 'Traditional chicken stew with berbere spice', price: 350 },
      { name: 'Kitfo', description: 'Ethiopian steak tartare with spiced butter', price: 400 },
      { name: 'Tibs', description: 'Sautéed meat with vegetables and spices', price: 380 },
      { name: 'Chumbo', description: 'Regional Oromo culinary specialty', price: 300 },
      { name: 'Ititu', description: 'Traditional Oromo bread dish with butter and milk', price: 280 },
    ],
  },
  {
    title: 'Beverages & Fresh Juices',
    description: 'Seasonal fresh local fruit juices sourced from nearby irrigated valleys',
    items: [
      { name: 'Fresh Mango Juice', description: 'Locally sourced mango juice', price: 100 },
      { name: 'Fresh Papaya Juice', description: 'Locally sourced papaya juice', price: 100 },
      { name: 'Ethiopian Coffee', description: 'Traditional coffee ceremony', price: 80 },
      { name: 'Local Beer', description: 'Served at our popular attached lounge', price: 90 },
      { name: 'Soft Drinks', description: 'Assorted sodas and beverages', price: 50 },
    ],
  },
  {
    title: 'Breakfast',
    description: 'Start your day with a hearty breakfast',
    items: [
      { name: 'Ethiopian Breakfast', description: 'Ful, scrambled eggs, bread, tea', price: 200 },
      { name: 'Continental Breakfast', description: 'Bread, eggs, fruits, coffee/tea', price: 250 },
      { name: 'Chechebsa', description: 'Traditional shredded flatbread with spices', price: 180 },
    ],
  },
]

export const conferenceFeatures = [
  { icon: 'Users', title: 'Capacity', description: 'Host for institutional and regional NGO workshops' },
  { icon: 'Briefcase', title: 'Corporate Settings', description: 'Trusted for events like Arsi Zone Access to Justice Seminars' },
  { icon: 'Projector', title: 'Projector & Screen', description: 'HD presentation equipment' },
  { icon: 'Wifi', title: 'High-Speed WiFi', description: 'Reliable internet connection' },
  { icon: 'Mic', title: 'Audio System', description: 'Professional sound system' },
  { icon: 'Coffee', title: 'Catering Service', description: 'Coffee breaks and traditional meals' },
  { icon: 'Snowflake', title: 'Air Conditioning', description: 'Climate controlled room' },
  { icon: 'Layout', title: 'Flexible Layout', description: 'Customizable seating arrangements' },
]

export const attractions = [
  {
    name: 'Bale Mountains',
    distance: '120 km',
    description: 'Eco-tourists often use our hotel as a base before exploring the unique wildlife and breathtaking landscapes of the Bale Mountains.',
    image: 'https://images.unsplash.com/photo-1549429532-60ccf7a08b5f?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'Awash Routes',
    distance: 'Regional',
    description: 'A popular stop for travelers returning from the beautiful Awash National Park routes.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=1200&auto=format&fit=crop',
  },
  {
    name: 'Arsi Zone Birdwatching',
    distance: 'Nearby',
    description: 'Explore the diverse bird species native to the Arsi Zone and its surrounding irrigated valleys.',
    image: 'https://images.unsplash.com/photo-1522851978257-25e21e06d912?q=80&w=1200&auto=format&fit=crop',
  },
]
