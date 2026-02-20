import { useRoute, Link } from "wouter";
import { ArrowLeft, MapPin, Star, Calendar, Users, Coffee } from "lucide-react";

const propertyData: Record<string, any> = {
  "sonagarh-fort": {
    name: "Sonagarh Fort Resort",
    location: "Rajasthan",
    image: "/src/assets/images/hero_1.jpg",
    description: "A monumental upcoming project designed to be the pinnacle of luxury, blending ancient fort architecture with futuristic hospitality standards.",
    features: ["Ancient Architecture", "Royal Suites", "Grand Banquets", "Wellness Spa"],
    stats: { rooms: "150+", dining: "4 Outlets", area: "50 Acres" }
  },
  "lohagarh-fort-jaipur": {
    name: "Lohagarh Fort Resort",
    location: "Jaipur",
    image: "/src/assets/images/hero_2.jpg",
    description: "An eco-friendly luxury resort in Jaipur featuring unique accommodations like Tree Houses, Swiss Tents, and Private Pool Villas.",
    features: ["Tree Houses", "Private Pools", "Eco-friendly", "Award Winning"],
    stats: { rooms: "80", dining: "2 Outlets", area: "13 Acres" }
  },
  "lohagarh-desert-jaisalmer": {
    name: "Lohagarh Desert Resort",
    location: "Jaisalmer",
    image: "/src/assets/images/gallery-details.jpg",
    description: "Experience the magic of the Thar desert with our luxurious desert camps, cultural evenings, and camel safaris.",
    features: ["Luxury Tents", "Desert Safari", "Folk Music", "Sand Dunes"],
    stats: { rooms: "40 Tents", dining: "Outdoor", area: "Desert" }
  },
  "townhall-restaurant": {
    name: "Townhall Restaurant & Events",
    location: "Bharatpur",
    image: "/src/assets/images/section-restaurant.jpg",
    description: "A premier dining and event destination offering exquisite culinary experiences and grand banquet spaces.",
    features: ["Fine Dining", "Grand Ballrooms", "International Cuisine", "Event Planning"],
    stats: { capacity: "1000+", dining: "3 Zones", type: "F&B" }
  },
  "mahalkhas": {
    name: "Mahalkhas",
    location: "Bharatpur",
    image: "/src/assets/images/section-room.jpg",
    description: "A heritage property reflecting the royal grandeur of Bharatpur, offering an intimate and luxurious stay.",
    features: ["Heritage Suites", "Royal Decor", "Intimate Setting", "Historical Site"],
    stats: { rooms: "25", dining: "Heritage Cafe", type: "Boutique" }
  },
  "kothi-lohagarh": {
    name: "Kothi Lohagarh",
    location: "Kanota, Jaipur",
    image: "/src/assets/images/gallery-wedding.jpg",
    description: "A couple-friendly heritage hotel perfect for romantic getaways and intimate destination weddings.",
    features: ["Couple Friendly", "Wedding Venue", "Heritage Charm", "Private Gardens"],
    stats: { rooms: "35", dining: "Garden Restro", type: "Heritage" }
  },
  "lohagarh-corbett": {
    name: "Lohagarh Corbett Resort",
    location: "Jim Corbett, Uttarakhand",
    image: "/src/assets/images/gallery-pool.jpg",
    description: "The best resort in Jim Corbett for wildlife enthusiasts seeking luxury amidst nature.",
    features: ["Jungle Safari", "Riverside View", "Luxury Cottages", "Nature Walks"],
    stats: { rooms: "50", dining: "Multi-cuisine", type: "Wildlife" }
  },
  "sonagarh-suites": {
    name: "Sonagarh Executive Suites",
    location: "Rajasthan",
    image: "/src/assets/images/hero_2.jpg",
    description: "Ultra-luxury business suites within the Sonagarh complex.",
    features: ["Business Center", "Sky Lounge", "Personal Butler"],
    stats: { rooms: "20", type: "Business" }
  },
  "desert-oasis": {
    name: "Desert Oasis Spa",
    location: "Jaisalmer",
    image: "/src/assets/images/section-spa.jpg",
    description: "A tranquil sanctuary offering desert-inspired wellness treatments.",
    features: ["Sand Therapy", "Ayurveda", "Sunset Yoga"],
    stats: { treatment_rooms: "8", type: "Wellness" }
  },
  "jaipur-wedding-pavilion": {
    name: "The Jaipur Wedding Pavilion",
    location: "Jaipur",
    image: "/src/assets/images/gallery-wedding.jpg",
    description: "The largest dedicated luxury wedding venue in the Lohagarh portfolio.",
    features: ["1000+ Guests", "Catering", "Bridal Suites"],
    stats: { capacity: "1500", type: "Events" }
  }
};

export default function PropertyDetail() {
  const [, params] = useRoute("/hotels/:slug");
  const slug = params?.slug || "";
  const property = propertyData[slug];

  if (!property) {
    return (
      <div className="py-24 text-center">
        <h2 className="text-2xl font-serif">Property Not Found</h2>
        <Link href="/hotels" className="text-primary mt-4 inline-block">Back to Portfolio</Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] w-full overflow-hidden">
        <img src={property.image} alt={property.name} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-sm mb-4 block">{property.location}</span>
            <h1 className="font-serif text-5xl md:text-6xl font-bold">{property.name}</h1>
          </div>
        </div>
        <div className="absolute top-8 left-8">
          <Link href="/hotels">
            <a className="flex items-center gap-2 text-white hover:text-primary transition-colors bg-black/20 backdrop-blur-md px-4 py-2 uppercase text-xs font-bold tracking-widest">
              <ArrowLeft size={16} /> Back
            </a>
          </Link>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <h2 className="font-serif text-4xl font-bold mb-8">Overview</h2>
            <p className="text-muted-foreground leading-loose text-lg mb-8">
              {property.description}
              <br /><br />
              Welcome to a world where every detail is a testament to the grand legacy of Lohagarh. Our properties are designed to offer an immersive experience into the heart of Indian culture, providing a sanctuary of luxury for the modern traveler.
            </p>
            
            <h3 className="font-serif text-2xl font-bold mb-6 mt-12">Key Features</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {property.features.map((f: string, i: number) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-[#faf9f6] border border-border/50">
                  <Star size={18} className="text-primary" />
                  <span className="font-medium text-sm uppercase tracking-wider">{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#111] text-white p-8 sticky top-32">
              <h3 className="font-serif text-2xl font-bold mb-8 border-b border-white/10 pb-4">Quick Facts</h3>
              <div className="space-y-6">
                {Object.entries(property.stats).map(([key, value]: [string, any]) => (
                  <div key={key} className="flex justify-between items-center border-b border-white/5 pb-2">
                    <span className="text-gray-400 uppercase text-xs tracking-widest font-semibold">{key.replace('_', ' ')}</span>
                    <span className="text-primary font-bold">{value}</span>
                  </div>
                ))}
              </div>
              <button className="w-full bg-primary text-white py-4 mt-12 text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                Book This Property
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Highlight */}
      <section className="bg-[#faf9f6] py-24">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-serif text-4xl font-bold mb-12 text-center">Visual Experience</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="aspect-square bg-gray-200 overflow-hidden">
                <img src={`/src/assets/images/gallery-${i === 1 ? 'pool' : i === 2 ? 'lobby' : i === 3 ? 'wedding' : 'details'}.jpg`} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
