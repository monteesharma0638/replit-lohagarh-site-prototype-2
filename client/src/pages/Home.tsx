import { Link } from "wouter";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative w-full h-[90vh] flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0 z-0">
          <img 
            src="/src/assets/images/hero_1.jpg" 
            alt="Lohagarh Fort Resort" 
            className="w-full h-full object-cover object-center opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto flex flex-col items-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="w-12 h-[1px] bg-primary mb-8"></div>
          <span className="text-primary tracking-[0.4em] uppercase text-xs md:text-sm font-bold mb-4 block">A Legacy of Excellence</span>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-medium mb-8 leading-tight text-white tracking-tight">
            The Pinnacle of <br/>
            <span className="italic">Heritage Luxury</span>
          </h1>
          <p className="text-base md:text-lg font-light mb-12 max-w-xl text-gray-300 leading-relaxed tracking-wide">
            Where time-honored traditions meet the sophistication of modern grace. Experience a sanctuary crafted for the discerning soul.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <Link href="/hotels">
              <a className="bg-primary text-primary-foreground px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all duration-500 border border-primary hover:border-white shadow-xl">
                Explore Destinations
              </a>
            </Link>
            <Link href="/contact">
              <a className="bg-transparent text-white px-12 py-4 text-xs font-bold uppercase tracking-[0.2em] hover:bg-white/10 transition-all duration-500 border border-white/30 backdrop-blur-sm">
                Reserve Stay
              </a>
            </Link>
          </div>
          <div className="w-12 h-[1px] bg-primary mt-12"></div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="aspect-[3/4] overflow-hidden">
              <img src="/src/assets/images/section-room.jpg" alt="Luxury Room" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="absolute -bottom-8 -right-8 w-1/2 aspect-square border-8 border-white bg-white overflow-hidden hidden md:block">
              <img src="/src/assets/images/gallery-details.jpg" alt="Heritage Details" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-8 text-foreground">The Essence of <br/><span className="text-primary font-italic italic">Modern Heritage</span></h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Lohagarh represents a legacy of Indian hospitality, meticulously crafted to offer guests a transcendent experience. From the majestic forts of Jaipur to the golden dunes of Jaisalmer, our properties are monuments of luxury.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-10">
              We believe in preserving the architectural grandeur of our past while providing the contemporary comforts our discerning guests expect.
            </p>
            <Link href="/about">
              <a className="inline-flex items-center text-sm font-bold tracking-widest uppercase border-b-2 border-primary pb-1 hover:text-primary transition-colors">
                Read Our Story
              </a>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-24 bg-[#faf9f6]">
        <div className="container mx-auto px-4 md:px-8 text-center mb-16">
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Our Portfolio</span>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground">Iconic Destinations</h2>
        </div>

        <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Lohagarh Fort Resort", location: "Jaipur", image: "/src/assets/images/hero_2.jpg" },
            { name: "Lohagarh Desert Resort", location: "Jaisalmer", image: "/src/assets/images/hero_1.jpg" },
            { name: "Townhall Restaurant", location: "Bharatpur", image: "/src/assets/images/section-restaurant.jpg" }
          ].map((hotel, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/5] overflow-hidden mb-6 relative">
                <img src={hotel.image} alt={hotel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500"></div>
              </div>
              <h3 className="font-serif text-2xl font-bold mb-2">{hotel.name}</h3>
              <p className="text-primary tracking-widest uppercase text-xs font-semibold">{hotel.location}</p>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <Link href="/hotels">
            <a className="bg-black text-white px-10 py-4 text-sm font-bold uppercase tracking-widest hover:bg-primary transition-colors duration-300">
              View All Hotels
            </a>
          </Link>
        </div>
      </section>
    </div>
  );
}
