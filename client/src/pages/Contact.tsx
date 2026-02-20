import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <div className="w-full">
      <section className="bg-[#111] py-24 text-center border-b-[6px] border-primary">
        <div className="container mx-auto px-4">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white mb-6">Contact Us</h1>
          <p className="text-gray-400 max-w-2xl mx-auto tracking-wide">
            We are here to assist you with reservations, events, and inquiries.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div className="space-y-12">
            <div>
              <h2 className="font-serif text-4xl font-bold mb-8">Get In Touch</h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you're planning a royal wedding, a corporate retreat, or a peaceful weekend getaway, our team is ready to ensure your experience is flawless.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-full text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Corporate Office</h4>
                  <p className="text-muted-foreground">Lohagarh Group of Hotels<br/>Kukas, Jaipur, Rajasthan 302028, India</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-full text-primary">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Phone</h4>
                  <p className="text-muted-foreground">Reservations: +91 900 117 1555</p>
                  <p className="text-muted-foreground">Corporate: +91 123 456 7890</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="bg-primary/10 p-4 rounded-full text-primary">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2">Email</h4>
                  <p className="text-muted-foreground">sales@lohagarhfortresort.in</p>
                  <p className="text-muted-foreground">info@lohagarh.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#faf9f6] p-8 md:p-12 border border-border">
            <h3 className="font-serif text-3xl font-bold mb-8">Send an Inquiry</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-widest">First Name</label>
                  <input type="text" className="w-full bg-white border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold uppercase tracking-widest">Last Name</label>
                  <input type="text" className="w-full bg-white border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest">Email Address</label>
                <input type="email" className="w-full bg-white border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest">Subject</label>
                <select className="w-full bg-white border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors appearance-none">
                  <option>Room Reservation</option>
                  <option>Wedding Inquiry</option>
                  <option>Corporate Event</option>
                  <option>General Information</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold uppercase tracking-widest">Message</label>
                <textarea rows={5} className="w-full bg-white border border-border px-4 py-3 focus:outline-none focus:border-primary transition-colors"></textarea>
              </div>
              <button type="button" className="w-full bg-black text-white px-8 py-4 text-sm font-bold uppercase tracking-widest hover:bg-primary transition-colors duration-300">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
