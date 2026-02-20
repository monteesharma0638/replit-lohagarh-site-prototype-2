export default function Gallery() {
  const images = [
    "/src/assets/images/gallery-pool.jpg",
    "/src/assets/images/gallery-lobby.jpg",
    "/src/assets/images/gallery-wedding.jpg",
    "/src/assets/images/gallery-details.jpg",
    "/src/assets/images/section-room.jpg",
    "/src/assets/images/section-spa.jpg",
    "/src/assets/images/section-restaurant.jpg",
    "/src/assets/images/hero_1.jpg",
    "/src/assets/images/hero_2.jpg"
  ];

  return (
    <div className="w-full bg-[#faf9f6]">
      <section className="bg-white py-24 text-center border-b border-border">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Visual Journey</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto tracking-wide">
            A glimpse into the majestic world of Lohagarh.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {images.map((src, idx) => (
            <div key={idx} className="aspect-square w-full overflow-hidden bg-gray-200 cursor-pointer group relative">
              <img src={src} alt={`Gallery image ${idx + 1}`} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
