import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Our Hotels", path: "/hotels" },
  { name: "Experiences", path: "/experiences" },
  { name: "Attractions", path: "/attractions" },
  { name: "Awards", path: "/awards" },
  { name: "Gallery", path: "/gallery" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-24 items-center justify-between px-4 md:px-8">
        <Link href="/">
          <a className="font-serif text-2xl md:text-3xl font-bold tracking-widest text-primary flex items-center gap-2">
            LOHAGARH
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link key={link.name} href={link.path}>
              <a className={`text-[13px] font-semibold uppercase tracking-widest transition-colors hover:text-primary ${
                  location === link.path ? "text-primary" : "text-foreground/80"
                }`}
              >
                {link.name}
              </a>
            </Link>
          ))}
          <Link href="/contact">
            <a className="ml-4 bg-primary text-primary-foreground px-8 py-3 text-sm font-semibold hover:bg-primary/90 transition-all uppercase tracking-widest">
              Book Now
            </a>
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="xl:hidden text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="xl:hidden border-t border-border bg-background p-4 absolute w-full shadow-xl">
          <nav className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.path}>
                <a onClick={() => setIsOpen(false)} className={`text-lg font-medium uppercase tracking-wider ${
                    location === link.path ? "text-primary" : "text-foreground/80"
                  }`}
                >
                  {link.name}
                </a>
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
