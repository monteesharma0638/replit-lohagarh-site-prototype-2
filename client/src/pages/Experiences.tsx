export default function Experiences() {
  const experiences = [
    {
      title: "Resort Experiences",
      desc: "Immerse yourself in curated activities, from heritage walks to cultural performances under the stars.",
      image: "/src/assets/images/hero_2.jpg"
    },
    {
      title: "Royal Weddings",
      desc: "Exchange vows in majestic settings. Our destination weddings are tailored to create memories for a lifetime.",
      image: "/src/assets/images/gallery-wedding.jpg"
    },
    {
      title: "Spa & Salon",
      desc: "Rejuvenate your senses with ancient Ayurvedic therapies and modern wellness treatments.",
      image: "/src/assets/images/section-spa.jpg"
    }
  ];

  return (
    <div className="w-full">
      <section className="bg-[#111] py-24 text-center border-b-[6px] border-primary">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">Experiences</h1>
          <p className="text-gray-400 max-w-2xl mx-auto tracking-wide">
            Curated moments that transcend the ordinary.
          </p>
        </div>
      </section>

      <section className="py-24">
        {experiences.map((exp, idx) => (
          <div key={idx} className={`flex flex-col md:flex-row min-h-[60vh] ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
            <div className="w-full md:w-1/2 relative overflow-hidden">
              <img src={exp.image} alt={exp.title} className="w-full h-full object-cover min-h-[400px] absolute inset-0" />
            </div>
            <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-24 bg-white">
              <div className="max-w-md">
                <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">0{idx + 1}</span>
                <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 text-foreground">{exp.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-10 text-lg">
                  {exp.desc}
                </p>
                <button className="text-sm font-bold tracking-widest uppercase border-b-2 border-primary pb-1 hover:text-primary transition-colors">
                  Explore More
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
