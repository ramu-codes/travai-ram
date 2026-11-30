/** Seeds an idempotent, source-attributed destination catalogue for local demos. */
const path = require('path');
require('dotenv').config({ path: [path.join(__dirname, '..', '.env.local'), path.join(__dirname, '..', '.env')] });
const { connectDatabase, disconnectDatabase } = require('../config/database');
const Place = require('../models/Place');

const verified = new Date('2026-12-01T00:00:00.000Z');
const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=82`;

const destinations = [
  {
    name: 'Manali', slug: 'manali', city: 'Manali', state: 'Himachal Pradesh',
    tagline: 'Mountain air, valleys and high-altitude adventure',
    description: 'A Himalayan town known for the Beas valley, nearby temples, mountain scenery and access to outdoor activities.',
    images: [image('photo-1626621341517-bbf3d9990a23')], categories: ['Mountains', 'Adventure', 'Nature'],
    tags: ['Himalayas', 'snow', 'valley'], travellerTypes: ['Couples', 'Friends', 'Families'], activities: ['Sightseeing', 'Hiking', 'Local markets'],
    season: ['Spring', 'Summer', 'Autumn', 'Winter'], bestTime: 'March to June for mild weather; winter for snow experiences', durationNeeded: '3–5 days',
    estimatedCost: 'Estimated ₹2,000–₹5,000 per person/day, excluding intercity travel', dailyBudget: { min: 2000, max: 5000, note: 'Planning estimate; verify before booking.' },
    nearestAirport: 'Kullu–Manali Airport, Bhuntar', nearestRailway: 'Chandigarh or Kalka, then continue by road', weather: 'Cool mountain climate; conditions vary sharply by season',
    attractions: [{ name: 'Hadimba Devi Temple', timing: 'Check locally', description: 'Historic wooden temple amid cedar forest.' }, { name: 'Solang Valley', timing: 'Daytime', description: 'Valley scenery and seasonal adventure activities.' }, { name: 'Old Manali', timing: 'Any daytime', description: 'Cafes, lanes and relaxed riverside atmosphere.' }],
    foods: [{ name: 'Siddu', famous: 'Steamed Himachali bread' }, { name: 'Himachali dham', famous: 'Traditional festive meal' }],
    transport: [{ type: 'Road', from: 'Delhi or Chandigarh', time: 'Varies with traffic and weather' }],
    culture: ['Himachali temple traditions', 'Local wool crafts'], tips: ['Carry layers even in warmer months.', 'Check road and weather conditions before high-altitude trips.'],
    sources: [{ label: 'Himachal Tourism — Manali', url: 'https://himachaltourism.gov.in/destination/manali/', lastVerifiedAt: verified }],
    coordinates: { lat: 32.2432, lng: 77.1892 }, budgetTier: 'Medium', showOnHomepage: true, isTrending: true
  },
  {
    name: 'Goa', slug: 'goa', city: 'Panaji', state: 'Goa',
    tagline: 'Beaches, heritage quarters and coastal flavours',
    description: 'India’s compact west-coast state combines beaches, Portuguese-era architecture, markets and distinctive Konkan cuisine.',
    images: [image('photo-1512343879784-a960bf40e7f2')], categories: ['Beaches', 'Culture', 'Nightlife'], tags: ['coast', 'heritage', 'food'],
    travellerTypes: ['Friends', 'Couples', 'Families', 'Solo'], activities: ['Beach walks', 'Heritage tours', 'Local cuisine'], season: ['Winter', 'Spring'],
    bestTime: 'October to March is the main visitor season', durationNeeded: '4–6 days', estimatedCost: 'Estimated ₹2,500–₹6,000 per person/day, excluding flights',
    dailyBudget: { min: 2500, max: 6000, note: 'Season and beach area strongly affect costs.' }, nearestAirport: 'Manohar International Airport or Goa International Airport', nearestRailway: 'Madgaon or Thivim',
    weather: 'Tropical coastal climate with a strong monsoon season', attractions: [{ name: 'Fontainhas', timing: 'Daytime', description: 'Historic Latin Quarter in Panaji.' }, { name: 'Basilica of Bom Jesus', timing: 'Check official visitor hours', description: 'UNESCO-listed church in Old Goa.' }, { name: 'Goa beaches', timing: 'Daylight recommended', description: 'A varied coastline; choose beaches to match your preferred pace.' }],
    foods: [{ name: 'Goan fish curry', famous: 'Coconut and kokum flavours' }, { name: 'Bebinca', famous: 'Layered Goan dessert' }],
    culture: ['Goan and Portuguese-influenced heritage', 'Konkan food traditions'], tips: ['Respect beach safety flags.', 'Avoid assuming every beach has the same atmosphere.'],
    sources: [{ label: 'Goa Tourism — Beaches', url: 'https://goa-tourism.com/beach/', lastVerifiedAt: verified }], coordinates: { lat: 15.2993, lng: 74.124 }, budgetTier: 'Medium', showOnHomepage: true, isTrending: true
  },
  {
    name: 'Jaipur', slug: 'jaipur', city: 'Jaipur', state: 'Rajasthan', tagline: 'Palaces, bazaars and the Pink City',
    description: 'Rajasthan’s capital is celebrated for royal architecture, lively bazaars, crafts and gateways to the Aravalli hills.',
    images: [image('photo-1599661046289-e31897846e41')], categories: ['Heritage', 'Culture', 'City'], tags: ['palaces', 'forts', 'crafts'], travellerTypes: ['Families', 'Couples', 'Solo'], activities: ['Fort visits', 'Shopping', 'Food walks'],
    season: ['Autumn', 'Winter', 'Spring'], bestTime: 'October to March for generally cooler sightseeing weather', durationNeeded: '2–4 days', estimatedCost: 'Estimated ₹1,800–₹4,500 per person/day', dailyBudget: { min: 1800, max: 4500, note: 'Planning estimate excluding travel to Jaipur.' },
    nearestAirport: 'Jaipur International Airport', nearestRailway: 'Jaipur Junction', weather: 'Hot summers, monsoon rains and cooler winters',
    attractions: [{ name: 'Amber Fort', timing: 'Check official hours', description: 'Hilltop fort complex overlooking Maota Lake.' }, { name: 'City Palace', timing: 'Check official hours', description: 'Royal courtyards, museums and architecture.' }, { name: 'Hawa Mahal', timing: 'Check official hours', description: 'Iconic honeycomb façade in the old city.' }],
    foods: [{ name: 'Dal baati churma', famous: 'Classic Rajasthani meal' }, { name: 'Pyaaz kachori', famous: 'Popular savoury snack' }], culture: ['Block printing and blue pottery', 'Rajasthani music and cuisine'], tips: ['Start outdoor sightseeing early in warm weather.', 'Use licensed guides where required.'],
    sources: [{ label: 'Rajasthan Tourism — Jaipur', url: 'https://www.tourism.rajasthan.gov.in/jaipur.html', lastVerifiedAt: verified }], coordinates: { lat: 26.9124, lng: 75.7873 }, budgetTier: 'Medium', showOnHomepage: true, weekendGetaway: true
  },
  {
    name: 'Munnar', slug: 'munnar', city: 'Munnar', state: 'Kerala', tagline: 'Tea gardens and misty Western Ghats',
    description: 'A hill destination in Kerala known for rolling tea estates, viewpoints and the biodiversity of the Western Ghats.',
    images: [image('photo-1593693411515-c20261bcad6e')], categories: ['Mountains', 'Nature', 'Wildlife'], tags: ['tea', 'Western Ghats', 'viewpoints'], travellerTypes: ['Couples', 'Families', 'Nature lovers'], activities: ['Tea estate visits', 'Viewpoints', 'Nature walks'],
    season: ['Winter', 'Spring', 'Autumn'], bestTime: 'September to March for commonly preferred touring conditions', durationNeeded: '3–4 days', estimatedCost: 'Estimated ₹2,000–₹5,000 per person/day', dailyBudget: { min: 2000, max: 5000, note: 'Transport and estate stays can change the total.' },
    nearestAirport: 'Cochin International Airport', nearestRailway: 'Aluva or Ernakulam, followed by road travel', weather: 'Cooler than Kerala’s lowlands, with heavy monsoon rainfall',
    attractions: [{ name: 'Eravikulam National Park', timing: 'Check official opening and seasonal closures', description: 'Protected high-altitude grassland habitat.' }, { name: 'Tea Museum', timing: 'Check locally', description: 'An introduction to Munnar’s tea history.' }, { name: 'Mattupetty', timing: 'Daytime', description: 'Reservoir and surrounding hill scenery.' }],
    foods: [{ name: 'Kerala meals', famous: 'Rice with regional curries' }, { name: 'Appam and stew', famous: 'Kerala breakfast combination' }], culture: ['Tea plantation heritage', 'Kerala food and craft traditions'], tips: ['Expect winding hill roads.', 'Check park closure dates before planning.'],
    sources: [{ label: 'Kerala Tourism — Munnar', url: 'https://www.keralatourism.org/munnar/munnar.php', lastVerifiedAt: verified }], coordinates: { lat: 10.0889, lng: 77.0595 }, budgetTier: 'Medium', showOnHomepage: true
  },
  {
    name: 'Hampi', slug: 'hampi', city: 'Hampi', state: 'Karnataka', tagline: 'Ruins, boulders and Vijayanagara history',
    description: 'A UNESCO World Heritage landscape of temple ruins, royal structures, giant boulders and the Tungabhadra River.',
    images: [image('photo-1600100397608-f010f84a2636')], categories: ['Heritage', 'Culture', 'Nature'], tags: ['UNESCO', 'ruins', 'temples'], travellerTypes: ['History lovers', 'Solo', 'Friends'], activities: ['Heritage walks', 'Sunrise viewpoints', 'Cycling'],
    season: ['Autumn', 'Winter', 'Spring'], bestTime: 'October to February for cooler exploration', durationNeeded: '2–3 days', estimatedCost: 'Estimated ₹1,500–₹3,500 per person/day', dailyBudget: { min: 1500, max: 3500, note: 'Guide and local transport costs vary.' },
    nearestAirport: 'Hubballi Airport or Vidyanagar Airport, subject to routes', nearestRailway: 'Hosapete Junction', weather: 'Hot and dry for much of the year',
    attractions: [{ name: 'Virupaksha Temple', timing: 'Check locally', description: 'Living temple at the heart of Hampi.' }, { name: 'Vittala Temple complex', timing: 'Check official hours', description: 'Known for monumental architecture and stone chariot.' }, { name: 'Royal Enclosure', timing: 'Daytime', description: 'Remains of the Vijayanagara royal centre.' }],
    foods: [{ name: 'South Indian meals', famous: 'Rice, vegetables and local preparations' }], culture: ['Vijayanagara history', 'Living temple traditions'], tips: ['Carry water and sun protection.', 'Spread major sites over more than one session.'],
    sources: [{ label: 'Karnataka Tourism — Hampi', url: 'https://karnatakatourism.org/tour-item/hampi/', lastVerifiedAt: verified }], coordinates: { lat: 15.335, lng: 76.46 }, budgetTier: 'Budget', showOnHomepage: true
  },
  {
    name: 'Varanasi', slug: 'varanasi', city: 'Varanasi', state: 'Uttar Pradesh', tagline: 'Ancient lanes and life along the Ganga',
    description: 'One of India’s oldest living cities, centred on riverside ghats, temples, music, crafts and layered spiritual traditions.',
    images: [image('photo-1561361513-2d000a50f0dc')], categories: ['Spiritual', 'Culture', 'Heritage'], tags: ['Ganga', 'ghats', 'old city'], travellerTypes: ['Culture travellers', 'Solo', 'Families'], activities: ['Ghat walks', 'Boat rides', 'Craft shopping'],
    season: ['Autumn', 'Winter', 'Spring'], bestTime: 'October to March for cooler conditions', durationNeeded: '2–4 days', estimatedCost: 'Estimated ₹1,500–₹4,000 per person/day', dailyBudget: { min: 1500, max: 4000, note: 'Boat and guide prices should be confirmed locally.' },
    nearestAirport: 'Lal Bahadur Shastri International Airport', nearestRailway: 'Varanasi Junction or Banaras station', weather: 'Very hot summers, monsoon rains and cooler winters',
    attractions: [{ name: 'Dashashwamedh Ghat', timing: 'Accessible through the day', description: 'Prominent riverfront ghat with evening ceremonies.' }, { name: 'Sarnath', timing: 'Check monument and museum hours', description: 'Important Buddhist site near Varanasi.' }, { name: 'Old city lanes', timing: 'Daytime recommended for first visits', description: 'Dense historic neighbourhood around temples and markets.' }],
    foods: [{ name: 'Kachori sabzi', famous: 'Popular breakfast' }, { name: 'Banarasi paan', famous: 'Well-known local preparation' }], culture: ['Hindustani music traditions', 'Banarasi silk weaving'], tips: ['Dress respectfully at religious sites.', 'Agree prices before private boat or guide services.'],
    sources: [{ label: 'Uttar Pradesh Tourism — Varanasi', url: 'https://www.uptourism.gov.in/en/page/varanasi', lastVerifiedAt: verified }], coordinates: { lat: 25.3176, lng: 82.9739 }, budgetTier: 'Budget', showOnHomepage: true, isTrending: true
  },
  {
    name: 'Rishikesh', slug: 'rishikesh', city: 'Rishikesh', state: 'Uttarakhand', tagline: 'Yoga, the Ganga and Himalayan foothill adventure',
    description: 'A riverside town combining yoga traditions, ashrams, suspension bridges and access to outdoor adventures.',
    images: [image('photo-1603867106100-0d2039fc8757')], categories: ['Adventure', 'Spiritual', 'Nature'], tags: ['yoga', 'rafting', 'Ganga'], travellerTypes: ['Solo', 'Friends', 'Wellness travellers'], activities: ['Yoga', 'River rafting', 'Temple visits'],
    season: ['Spring', 'Autumn', 'Winter'], bestTime: 'February to May and September to November; verify rafting season locally', durationNeeded: '2–4 days', estimatedCost: 'Estimated ₹1,600–₹4,000 per person/day', dailyBudget: { min: 1600, max: 4000, note: 'Adventure activity costs are additional and seasonal.' },
    nearestAirport: 'Jolly Grant Airport, Dehradun', nearestRailway: 'Yog Nagari Rishikesh or Haridwar Junction', weather: 'Subtropical foothill climate with monsoon rains',
    attractions: [{ name: 'Triveni Ghat', timing: 'Accessible through the day', description: 'Important riverside ghat.' }, { name: 'Ram Jhula area', timing: 'Daytime', description: 'Riverside neighbourhood linking ashrams and temples.' }, { name: 'Beatles Ashram', timing: 'Check official hours', description: 'Forest site associated with the Beatles’ 1968 visit.' }],
    foods: [{ name: 'North Indian vegetarian meals', famous: 'Common in the town’s cafes and ashrams' }], culture: ['Yoga and ashram traditions', 'Ganga ceremonies'], tips: ['Use licensed operators and proper safety equipment for rafting.', 'Alcohol and non-vegetarian food restrictions apply in parts of the town.'],
    sources: [{ label: 'Uttarakhand Tourism — Rishikesh', url: 'https://uttarakhandtourism.gov.in/destination/rishikesh/', lastVerifiedAt: verified }], coordinates: { lat: 30.0869, lng: 78.2676 }, budgetTier: 'Budget', showOnHomepage: true
  },
  {
    name: 'Udaipur', slug: 'udaipur', city: 'Udaipur', state: 'Rajasthan', tagline: 'Lake views, palaces and old-city lanes',
    description: 'A historic Rajasthani city shaped by lakes, Mewar palaces, traditional arts and scenic Aravalli surroundings.',
    images: [image('photo-1567157577867-05ccb1388e66')], categories: ['Heritage', 'Culture', 'Romantic'], tags: ['lakes', 'palaces', 'Mewar'], travellerTypes: ['Couples', 'Families', 'Culture travellers'], activities: ['Palace visits', 'Lakefront walks', 'Craft shopping'],
    season: ['Autumn', 'Winter', 'Spring'], bestTime: 'October to March for cooler sightseeing', durationNeeded: '2–4 days', estimatedCost: 'Estimated ₹2,000–₹5,000 per person/day', dailyBudget: { min: 2000, max: 5000, note: 'Lake-view accommodation can cost substantially more.' },
    nearestAirport: 'Maharana Pratap Airport', nearestRailway: 'Udaipur City railway station', weather: 'Hot summers, monsoon rainfall and mild winters',
    attractions: [{ name: 'City Palace', timing: 'Check official hours', description: 'Large Mewar palace complex above Lake Pichola.' }, { name: 'Lake Pichola', timing: 'Daylight and sunset are popular', description: 'Central lake bordered by palaces and ghats.' }, { name: 'Sajjangarh Monsoon Palace', timing: 'Check official hours', description: 'Hilltop palace with broad city and lake views.' }],
    foods: [{ name: 'Dal baati churma', famous: 'Rajasthani staple' }, { name: 'Gatte ki sabzi', famous: 'Gram-flour dumpling curry' }], culture: ['Mewar painting and crafts', 'Rajasthani folk arts'], tips: ['Book popular sunset activities ahead in peak season.', 'Confirm monument fees on official sites.'],
    sources: [{ label: 'Rajasthan Tourism — Udaipur', url: 'https://www.tourism.rajasthan.gov.in/udaipur.html', lastVerifiedAt: verified }], coordinates: { lat: 24.5854, lng: 73.7125 }, budgetTier: 'Medium', showOnHomepage: true, weekendGetaway: true
  }
].map((destination) => ({ ...destination, status: 'Published', lastVerifiedAt: verified }));

async function run() {
  await connectDatabase();
  let created = 0;
  let skipped = 0;
  for (const destination of destinations) {
    const result = await Place.updateOne({ slug: destination.slug }, { $setOnInsert: destination }, { upsert: true });
    if (result.upsertedCount) created += 1;
    else skipped += 1;
  }
  console.log(`Destination seed complete: ${created} created, ${skipped} already existed.`);
  await disconnectDatabase();
}

run().catch(async (error) => {
  console.error(`Destination seed failed: ${error.message}`);
  await disconnectDatabase().catch(() => {});
  process.exitCode = 1;
});
