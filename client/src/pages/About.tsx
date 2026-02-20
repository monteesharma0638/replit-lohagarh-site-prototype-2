import { useState } from "react";

export default function About() {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Lohagarh" },
    { id: "chairman", label: "Letter from Chairman" },
    { id: "management", label: "Management" },
    { id: "mission", label: "Our Mission" },
    { id: "ethics", label: "Code of Ethics" },
    { id: "conduct", label: "Code of Conduct" },
    { id: "testimonials", label: "Testimonials" },
    { id: "logo", label: "Definition Of Logo" },
  ];

  return (
    <div className="w-full">
      {/* Header */}
      <section className="bg-[#111] py-24 text-center border-b-[6px] border-primary">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">Our Legacy</h1>
          <p className="text-gray-400 max-w-2xl mx-auto tracking-wide">
            Discover the philosophy, people, and principles behind the Lohagarh Group.
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 container mx-auto px-4 md:px-8 flex flex-col md:flex-row gap-12">
        {/* Sidebar Navigation */}
        <aside className="w-full md:w-1/4 shrink-0 border-r border-border pr-8">
          <nav className="flex flex-col space-y-2 sticky top-32">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`text-left px-4 py-3 font-medium transition-all ${
                  activeTab === tab.id 
                    ? "bg-primary text-white border-l-4 border-black" 
                    : "text-foreground/70 hover:bg-gray-50 hover:text-primary border-l-4 border-transparent"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="w-full md:w-3/4">
          <div className="bg-white p-8 md:p-12 shadow-sm border border-border/50 min-h-[600px]">
            
            {activeTab === "about" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Introduction</span>
                <h2 className="font-serif text-4xl font-bold mb-8">About Lohagarh</h2>
                <div className="aspect-[21/9] w-full overflow-hidden mb-8 bg-gray-100">
                  <img src="/src/assets/images/hero_2.jpg" alt="Lohagarh" className="w-full h-full object-cover" />
                </div>
                <div className="prose max-w-none text-muted-foreground leading-loose">
                  <p>Lohagarh is more than a hospitality brand; it is a custodian of Indian heritage. Founded with a vision to redefine luxury through the lens of rich cultural history, our resorts are sanctuaries of peace and opulence.</p>
                  <p>Every stone, every artifact, and every experience is curated to transport our guests to an era of royal splendor while providing world-class contemporary amenities.</p>
                </div>
              </div>
            )}

            {activeTab === "chairman" && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 block">Leadership</span>
                <h2 className="font-serif text-4xl font-bold mb-8">Letter from Chairman</h2>
                <div className="prose max-w-none text-muted-foreground leading-loose">
                  <p className="italic text-xl font-serif text-foreground mb-8">"Hospitality is not just a service; it is the art of making someone feel truly valued and remembered."</p>
                  <p>Welcome to Lohagarh. When we embarked on this journey, our singular goal was to create spaces that breathe life into history. We wanted to build not just hotels, but destinations that tell stories.</p>
                  <p>As you explore our properties, you will feel the dedication and passion of thousands of artisans, architects, and hospitality professionals who make Lohagarh what it is today.</p>
                  <div className="mt-12 pt-8 border-t border-border">
                    <p className="font-bold text-foreground">The Chairman</p>
                    <p className="text-primary text-sm">Lohagarh Group</p>
                  </div>
                </div>
              </div>
            )}

            {/* We can fill the rest similarly, I'll add a default fallback for others */}
            {["management", "mission", "ethics", "conduct", "testimonials", "logo"].includes(activeTab) && (
              <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="font-serif text-4xl font-bold mb-8 capitalize">{activeTab.replace('-', ' ')}</h2>
                <div className="prose max-w-none text-muted-foreground leading-loose">
                  <p>Content for {tabs.find(t => t.id === activeTab)?.label} will be populated here. This section highlights the commitment of the Lohagarh Group to excellence, integrity, and guest satisfaction.</p>
                </div>
              </div>
            )}

          </div>
        </main>
      </section>
    </div>
  );
}
