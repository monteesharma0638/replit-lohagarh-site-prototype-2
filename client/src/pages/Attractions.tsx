export default function Attractions() {
  const attractions = [
    { name: "Elephant Safari", image: "/src/assets/images/hero_1.jpg" },
    { name: "Private Pool Villas", image: "/src/assets/images/gallery-pool.jpg" },
    { name: "Tree House Stays", image: "/src/assets/images/hero_2.jpg" },
    { name: "Fine Dining", image: "/src/assets/images/section-restaurant.jpg" },
    { name: "Cultural Evenings", image: "/src/assets/images/gallery-details.jpg" },
    { name: "Ayurvedic Massage", image: "/src/assets/images/section-spa.jpg" },
  ];

  return (
    <div className="w-full bg-[#faf9f6]">
      <section className="bg-white py-24 text-center border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Attractions & Services</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto tracking-wide">
            Our most famous offerings that make every stay unforgettable.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {attractions.map((attr, idx) => (
            <div key={idx} className="relative group overflow-hidden bg-black aspect-square">
              <img src={attr.image} alt={attr.name} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
                <div>
                  <h3 className="text-white font-serif text-2xl font-bold">{attr.name}</h3>
                  <div className="w-12 h-1 bg-primary mt-4 transform origin-left group-hover:scale-x-150 transition-transform duration-500"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
