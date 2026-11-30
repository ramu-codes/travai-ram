/**
 * File: seed_advanced.js
 * Purpose: Legacy development seed for editorial state/place/blog content.
 * Usage: Run manually against a disposable database after reviewing its records.
 * Security: Reads MONGODB_URI from backend environment configuration.
 */
const path = require('path');
require('dotenv').config({ path: [path.join(__dirname, '.env.local'), path.join(__dirname, '.env')] });
const mongoose = require('mongoose');
const State = require('./models/State');
const Place = require('./models/Place');
const Blog = require('./models/Blog');

const DB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/travai';

const statesData = [
  { name: 'Rajasthan', tagline: 'Land of Kings', desc: 'Experience vibrant culture and majestic forts.', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', category: 'Culture', places: 5, status: 'Published' },
  { name: 'Kerala', tagline: 'God\'s Own Country', desc: 'Serene backwaters and lush green landscapes.', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800', category: 'Nature', places: 4, status: 'Published' },
  { name: 'Himachal Pradesh', tagline: 'Snow Covered Peaks', desc: 'Adventure capital of India.', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=800', category: 'Adventure', places: 4, status: 'Published' },
  { name: 'Goa', tagline: 'Beaches & Nightlife', desc: 'The party capital of India with scenic beaches.', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', category: 'Beaches', places: 3, status: 'Published' },
  { name: 'Maharashtra', tagline: 'Unlimited Possibilities', desc: 'Bustling cities to quiet hill stations.', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', category: 'Diverse', places: 4, status: 'Published' },
  { name: 'Uttarakhand', tagline: 'Simply Heaven', desc: 'Spiritual vibes and Himalayan treks.', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', category: 'Spiritual', places: 3, status: 'Published' },
  { name: 'Tamil Nadu', tagline: 'Enchanting Tamil Nadu', desc: 'Ancient temples and classical arts.', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', category: 'Heritage', places: 2, status: 'Published' },
  { name: 'Karnataka', tagline: 'One State Many Worlds', desc: 'Tech cities and ancient ruins.', img: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800', category: 'Diverse', places: 2, status: 'Published' },
  { name: 'Gujarat', tagline: 'Vibrant Gujarat', desc: 'Salt deserts and rich heritage.', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800', category: 'Culture', places: 2, status: 'Published' },
  { name: 'Sikkim', tagline: 'Small But Beautiful', desc: 'Pristine mountains and organic farming.', img: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800', category: 'Nature', places: 2, status: 'Published' }
];

const placesBaseData = [
  { name: 'Jaipur', state: 'Rajasthan', rating: 4.8, budget: 'Medium', tagline: 'The Pink City', category: 'Culture', img: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800', yt: 'https://www.youtube.com/watch?v=FjU_x1106pg' },
  { name: 'Udaipur', state: 'Rajasthan', rating: 4.9, budget: 'Luxury', tagline: 'City of Lakes', category: 'Romantic', img: 'https://images.unsplash.com/photo-1615836245337-f839dff863e4?w=800', yt: 'https://www.youtube.com/watch?v=R2j1zQo_QOQ' },
  { name: 'Jaisalmer', state: 'Rajasthan', rating: 4.7, budget: 'Medium', tagline: 'The Golden City', category: 'Desert', img: 'https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?w=800', yt: 'https://www.youtube.com/watch?v=H6Uo4VHT8O4' },
  { name: 'Munnar', state: 'Kerala', rating: 4.9, budget: 'Medium', tagline: 'Tea Gardens Galore', category: 'Nature', img: 'https://images.unsplash.com/photo-1602216056096-3b40cc0f9942?w=800', yt: 'https://www.youtube.com/watch?v=Cq_Z-S1A9OQ' },
  { name: 'Alleppey', state: 'Kerala', rating: 4.8, budget: 'Medium', tagline: 'Venice of the East', category: 'Relax', img: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=800', yt: 'https://www.youtube.com/watch?v=7XQx1oZ4sYg' },
  { name: 'Manali', state: 'Himachal Pradesh', rating: 4.7, budget: 'Budget', tagline: 'Valley of the Gods', category: 'Adventure', img: 'https://images.unsplash.com/photo-1626014903698-c9233f2694ce?w=800', yt: 'https://www.youtube.com/watch?v=0Q7bI-qQyJ8' },
  { name: 'Shimla', state: 'Himachal Pradesh', rating: 4.6, budget: 'Medium', tagline: 'Queen of Hills', category: 'Hill Station', img: 'https://images.unsplash.com/photo-1525255476140-109066632439?w=800', yt: 'https://www.youtube.com/watch?v=tQO9D38D45A' },
  { name: 'North Goa', state: 'Goa', rating: 4.6, budget: 'Budget', tagline: 'Parties & Beaches', category: 'Beaches', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800', yt: 'https://www.youtube.com/watch?v=9oZ_f2f8g_Y' },
  { name: 'South Goa', state: 'Goa', rating: 4.8, budget: 'Luxury', tagline: 'Serenity & Luxury', category: 'Relax', img: 'https://images.unsplash.com/photo-1560179406-1c6c60e0fff5?w=800', yt: 'https://www.youtube.com/watch?v=q6O2dY0p9kI' },
  { name: 'Mumbai', state: 'Maharashtra', rating: 4.5, budget: 'Luxury', tagline: 'City of Dreams', category: 'City', img: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=800', yt: 'https://www.youtube.com/watch?v=M-_wMZyjtdM' },
  { name: 'Pune', state: 'Maharashtra', rating: 4.4, budget: 'Medium', tagline: 'Oxford of the East', category: 'City', img: 'https://images.unsplash.com/photo-1597040663185-9271a2aeb601?w=800', yt: 'https://www.youtube.com/watch?v=Xh1j_l8i1H4' },
  { name: 'Mahabaleshwar', state: 'Maharashtra', rating: 4.6, budget: 'Medium', tagline: 'Strawberry Capital', category: 'Hill Station', img: 'https://images.unsplash.com/photo-1601243553229-768565a5f782?w=800', yt: 'https://www.youtube.com/watch?v=7h77I5-0dXY' },
  { name: 'Rishikesh', state: 'Uttarakhand', rating: 4.8, budget: 'Budget', tagline: 'Yoga Capital', category: 'Spiritual', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800', yt: 'https://www.youtube.com/watch?v=dQ02Bv-B0gM' },
  { name: 'Nainital', state: 'Uttarakhand', rating: 4.6, budget: 'Medium', tagline: 'Lake District', category: 'Nature', img: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=800', yt: 'https://www.youtube.com/watch?v=O12j_f8yG6g' },
  { name: 'Chennai', state: 'Tamil Nadu', rating: 4.4, budget: 'Medium', tagline: 'Gateway to South', category: 'City', img: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', yt: 'https://www.youtube.com/watch?v=9T7q2hG7_K8' },
  { name: 'Ooty', state: 'Tamil Nadu', rating: 4.7, budget: 'Medium', tagline: 'Queen of Nilgiris', category: 'Hill Station', img: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=800', yt: 'https://www.youtube.com/watch?v=_S10aM67T_Q' },
  { name: 'Bengaluru', state: 'Karnataka', rating: 4.5, budget: 'Luxury', tagline: 'Silicon Valley', category: 'City', img: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?w=800', yt: 'https://www.youtube.com/watch?v=n7z5530Wk7Y' },
  { name: 'Hampi', state: 'Karnataka', rating: 4.9, budget: 'Budget', tagline: 'Lost Empire', category: 'Heritage', img: 'https://images.unsplash.com/photo-1610056494052-6a4f811568c0?w=800', yt: 'https://www.youtube.com/watch?v=G38M8e8Z-I4' },
  { name: 'Ahmedabad', state: 'Gujarat', rating: 4.5, budget: 'Medium', tagline: 'Manchester of India', category: 'Heritage', img: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800', yt: 'https://www.youtube.com/watch?v=17X2A5M5R8Q' },
  { name: 'Gangtok', state: 'Sikkim', rating: 4.8, budget: 'Medium', tagline: 'Himalayan Retreat', category: 'Nature', img: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?w=800', yt: 'https://www.youtube.com/watch?v=J9y58d4T_aY' },
  // Adding one more to reach > 20
  { name: 'Kochi', state: 'Kerala', rating: 4.7, budget: 'Medium', tagline: 'Queen of Arabian Sea', category: 'Heritage', img: 'https://images.unsplash.com/photo-1593693411515-c20261bcad6e?w=800', yt: 'https://youtube.com/watch?v=123' },
];

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(DB_URI);
    console.log('Connected!');

    console.log('Dropping existing test collections...');
    await State.deleteMany({});
    await Place.deleteMany({});
    await Blog.deleteMany({});

    console.log('Seeding States...');
    const createdStates = await State.insertMany(
      statesData.map(s => ({
        ...s,
        slug: s.name.toLowerCase().replace(/ /g, '-')
      }))
    );

    console.log('Seeding Places...');
    const places = [];
    for (const p of placesBaseData) {
      const place = {
        name: p.name,
        state: p.state,
        slug: p.name.toLowerCase().replace(/ /g, '-'),
        rating: p.rating,
        budget: p.budget,
        tagline: p.tagline,
        description: `Experience the breathtaking beauty and rich culture of ${p.name}. Whether you are looking for an adventure or a peaceful retreat, this is the perfect destination.`,
        categories: [p.category, 'Tourism', 'Sightseeing'],
        attractions: [
          { name: 'City Center', fee: 'Free', timing: '9AM - 8PM' },
          { name: 'Main Museum', fee: '₹200', timing: '10AM - 5PM' },
          { name: 'Scenic Viewpoint', fee: 'Free', timing: 'Sunrise - Sunset' },
        ],
        images: [p.img, p.img, p.img], // Re-using image for gallery
        youtubeVideos: [p.yt],
        tags: [p.category.toLowerCase(), p.state.toLowerCase(), p.budget.toLowerCase()],
        showOnHomepage: true, // Vital for frontend UI
        status: 'Published',
        hotels: [
          { name: 'Grand Resort', price: '₹4000', rating: 4.5, tier: 'Luxury' },
          { name: 'Backpacker Hostel', price: '₹800', rating: 4.2, tier: 'Budget' },
        ],
        foods: [
          { name: 'Local Thali', price: '₹250', veg: true },
          { name: 'Street Snacks', price: '₹50', veg: true },
        ],
        transport: [
          { type: 'Local Bus', from: 'Station', cost: '₹20' },
          { type: 'Taxi', from: 'Airport', cost: '₹800' },
        ]
      };
      places.push(place);
    }
    const createdPlaces = await Place.insertMany(places);

    console.log('Seeding Blogs...');
    const blogsToCreate = [];
    for (let i = 0; i < 20; i++) {
      // Pick a random place
      const place = createdPlaces[Math.floor(Math.random() * createdPlaces.length)];
      
      const validCategories = ['Budget', 'Couples', 'Culture', 'Food', 'Adventure', 'Seasonal', 'Spiritual', 'Guides', 'Solo'];
      blogsToCreate.push({
        title: `A Perfect 3-Day Itinerary for ${place.name}`,
        slug: `perfect-itinerary-${place.slug}-${i}`,
        excerpt: `Discover the best places to stay, eat, and explore in ${place.name}. Our comprehensive guide guarantees an unforgettable trip!`,
        content: `<h3>Day 1: Arrival</h3><p>Welcome to ${place.name}...</p>`,
        category: validCategories[i % validCategories.length],
        img: place.images[0],
        time: `${Math.floor(Math.random() * 5) + 3} min read`,
        place: place._id,
        status: 'Published'
      });
    }
    await Blog.insertMany(blogsToCreate);

    console.log('✅ Seeding Complete! Inserted:');
    console.log(`- ${createdStates.length} States`);
    console.log(`- ${createdPlaces.length} Places`);
    console.log(`- ${blogsToCreate.length} Blogs`);

    process.exit(0);
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
};

seedData();
