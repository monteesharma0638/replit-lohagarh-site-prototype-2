import { Link } from "wouter";

export default function Hotels() {
  const hotels = [
    {
      name: "Sonagarh Fort Resort",
      status: "Upcoming Project",
      slug: "sonagarh-fort",
      url: "https://sonagarhfortresort.com",
      location: "Rajasthan",
      image: "/src/assets/images/hero_1.jpg",
      description: "A monumental upcoming project designed to be the pinnacle of luxury, blending ancient fort architecture with futuristic hospitality standards."
    },
    {
      name: "Lohagarh Fort Resort",
      status: "Now Open",
      slug: "lohagarh-fort-jaipur",
      url: "https://www.lohagarhfortresort.in",
      location: "Jaipur",
      image: "/src/assets/images/hero_2.jpg",
      description: "An eco-friendly luxury resort in Jaipur featuring unique accommodations like Tree Houses, Swiss Tents, and Private Pool Villas."
    },
    {
      name: "Lohagarh Desert Resort",
      status: "Now Open",
      slug: "lohagarh-desert-jaisalmer",
      url: "https://lohagarhdesertresortjaisalmer.com",
      location: "Jaisalmer",
      image: "/src/assets/images/gallery-details.jpg",
      description: "Experience the magic of the Thar desert with our luxurious desert camps, cultural evenings, and camel safaris."
    },
    {
      name: "Townhall Restaurant & Events",
      status: "Now Open",
      slug: "townhall-restaurant",
      url: "https://townhallrestaurantandevents.com",
      location: "Bharatpur",
      image: "/src/assets/images/section-restaurant.jpg",
      description: "A premier dining and event destination offering exquisite culinary experiences and grand banquet spaces."
    },
    {
      name: "Mahalkhas",
      status: "Now Open",
      slug: "mahalkhas",
      url: "https://mahalkhas.in",
      location: "Bharatpur",
      image: "/src/assets/images/section-room.jpg",
      description: "A heritage property reflecting the royal grandeur of Bharatpur, offering an intimate and luxurious stay."
    },
    {
      name: "Kothi Lohagarh",
      status: "Now Open",
      slug: "kothi-lohagarh",
      url: "#",
      location: "Kanota, Jaipur",
      image: "/src/assets/images/gallery-wedding.jpg",
      description: "A couple-friendly heritage hotel perfect for romantic getaways and intimate destination weddings."
    },
    {
      name: "Lohagarh Corbett Resort",
      status: "Now Open",
      slug: "lohagarh-corbett",
      url: "#",
      location: "Jim Corbett, Uttarakhand",
      image: "/src/assets/images/gallery-pool.jpg",
      description: "The best resort in Jim Corbett for wildlife enthusiasts seeking luxury amidst nature."
    },
    {
      name: "Sonagarh Executive Suites",
      status: "Business",
      slug: "sonagarh-suites",
      url: "#",
      location: "Rajasthan",
      image: "/src/assets/images/hero_2.jpg",
      description: "Ultra-luxury business suites within the Sonagarh complex offering personalized butler service."
    },
    {
      name: "Desert Oasis Spa",
      status: "Wellness",
      slug: "desert-oasis",
      url: "#",
      location: "Jaisalmer",
      image: "/src/assets/images/section-spa.jpg",
      description: "A tranquil sanctuary offering desert-inspired wellness treatments and Ayurvedic therapies."
    },
    {
      name: "The Jaipur Wedding Pavilion",
      status: "Events",
      slug: "jaipur-wedding-pavilion",
      url: "#",
      location: "Jaipur",
      image: "/src/assets/images/gallery-wedding.jpg",
      description: "The largest dedicated luxury wedding venue in the Lohagarh portfolio for grand celebrations."
    },
    {
      name: "Lohagarh Handicraft",
      status: "Retail",
      slug: "lohagarh-handicraft",
      url: "https://lohagarhhandicraft.com/",
      location: "Global",
      image: "/src/assets/images/gallery-details.jpg",
      description: "Authentic, handcrafted artifacts and furniture reflecting the true spirit of Indian artistry."
    }
  ];

  return (
    <div className="w-full bg-[#faf9f6]">
      {/* Header */}
      <section className="bg-white py-24 text-center border-b border-border">
        <div className="container mx-auto px-4">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Portfolio</span>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Discover Our Hotels</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto tracking-wide">
            From the royal forts of Rajasthan to the wild landscapes of Uttarakhand, find your perfect escape.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-16">
          {hotels.map((hotel, index) => (
            <div key={index} className="group flex flex-col bg-white shadow-sm hover:shadow-xl transition-shadow duration-500 border border-border/50 overflow-hidden">
              <div className="aspect-[16/9] w-full relative overflow-hidden">
                <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                {hotel.status === "Upcoming Project" && (
                  <div className="absolute top-4 right-4 bg-black text-primary px-4 py-1 text-xs font-bold uppercase tracking-wider">
                    Upcoming
                  </div>
                )}
              </div>
              <div className="p-8 md:p-12 flex-grow flex flex-col justify-between">
                <div>
                  <p className="text-primary tracking-widest uppercase text-xs font-semibold mb-3">{hotel.location}</p>
                  <h2 className="font-serif text-3xl font-bold mb-4">{hotel.name}</h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">{hotel.description}</p>
                </div>
                <div>
                  <Link href={`/hotels/${hotel.slug}`}>
                    <a className="inline-block border border-black px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-colors mr-4">
                      View Details
                    </a>
                  </Link>
                  {hotel.url !== "#" && (
                    <a href={hotel.url} target="_blank" rel="noopener noreferrer" className="inline-block text-primary text-xs font-bold uppercase tracking-widest hover:underline">
                      Official Site
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
