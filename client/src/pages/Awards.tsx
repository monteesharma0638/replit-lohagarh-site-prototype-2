import { Award } from "lucide-react";

export default function Awards() {
  const awards = [
    { year: "2023", title: "Best Heritage Resort in Rajasthan", body: "Awarded by India Travel Awards for exceptional preservation of culture and hospitality." },
    { year: "2022", title: "Excellence in Luxury Weddings", body: "Recognized for hosting the most magnificent destination weddings." },
    { year: "2021", title: "Eco-Friendly Resort of the Year", body: "Awarded for sustainable practices and green architecture in Jaipur." }
  ];

  return (
    <div className="w-full bg-white">
      <section className="bg-[#111] py-24 text-center border-b-[6px] border-primary">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">Awards & Recognition</h1>
          <p className="text-gray-400 max-w-2xl mx-auto tracking-wide">
            Celebrating excellence and milestones in our journey.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          {awards.map((award, idx) => (
            <div key={idx} className="flex flex-col md:flex-row gap-8 items-start mb-16 pb-16 border-b border-border last:border-0 last:mb-0 last:pb-0">
              <div className="w-full md:w-1/4 flex-shrink-0">
                <div className="bg-[#faf9f6] p-8 text-center border border-border flex flex-col items-center justify-center">
                  <Award size={48} className="text-primary mb-4" />
                  <span className="font-serif text-3xl font-bold">{award.year}</span>
                </div>
              </div>
              <div className="w-full md:w-3/4 pt-4">
                <h3 className="font-serif text-3xl font-bold mb-4">{award.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">{award.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
