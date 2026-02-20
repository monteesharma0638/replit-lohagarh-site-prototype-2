import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-24 pb-12 border-t-[6px] border-primary">
      <div className="container mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
        <div className="col-span-1 lg:col-span-1">
          <h2 className="font-serif text-3xl font-bold text-primary mb-6 tracking-widest">LOHAGARH</h2>
          <p className="text-sm text-gray-400 leading-loose">
            Curating India's finest modern heritage luxury resorts, hotels, and experiences. Rediscover culture with elegance, where history meets contemporary hospitality.
          </p>
        </div>
        
        <div>
          <h3 className="font-serif text-2xl mb-6 font-medium">Quick Links</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link href="/about"><a className="hover:text-primary transition uppercase tracking-wider text-xs">About Us</a></Link></li>
            <li><Link href="/hotels"><a className="hover:text-primary transition uppercase tracking-wider text-xs">Our Hotels</a></Link></li>
            <li><Link href="/experiences"><a className="hover:text-primary transition uppercase tracking-wider text-xs">Experiences</a></Link></li>
            <li><Link href="/gallery"><a className="hover:text-primary transition uppercase tracking-wider text-xs">Gallery</a></Link></li>
            <li><Link href="/contact"><a className="hover:text-primary transition uppercase tracking-wider text-xs">Contact Us</a></Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-2xl mb-6 font-medium">Our Properties</h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="hover:text-primary cursor-pointer transition">Sonagarh Fort Resort (Upcoming)</li>
            <li className="hover:text-primary cursor-pointer transition">Lohagarh Fort Resort (Jaipur)</li>
            <li className="hover:text-primary cursor-pointer transition">Lohagarh Desert Resort (Jaisalmer)</li>
            <li className="hover:text-primary cursor-pointer transition">Townhall Restaurant & Events</li>
            <li className="hover:text-primary cursor-pointer transition">Mahalkhas (Bharatpur)</li>
          </ul>
        </div>

        <div>
          <h3 className="font-serif text-2xl mb-6 font-medium">Contact Us</h3>
          <ul className="space-y-4 text-sm text-gray-400 leading-relaxed">
            <li><span className="text-primary font-semibold">Corporate Office:</span><br/>Lohagarh Group, Kukas, Jaipur, Rajasthan</li>
            <li><span className="text-primary font-semibold">Reservations:</span><br/>+91 900 117 1555</li>
            <li><span className="text-primary font-semibold">Email:</span><br/>sales@lohagarhfortresort.in</li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-4 md:px-8 mt-20 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
        <p>&copy; {new Date().getFullYear()} Lohagarh Group of Hotels & Resorts. All rights reserved.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
          <Link href="#"><a className="hover:text-white transition">Privacy Policy</a></Link>
          <Link href="#"><a className="hover:text-white transition">Terms of Service</a></Link>
        </div>
      </div>
    </footer>
  );
}
