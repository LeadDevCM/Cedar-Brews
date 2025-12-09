import { MapPin, Clock, Phone, Mail, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import exteriorImg from "@assets/generated_images/coffee_shop_exterior_with_red_rocks.png";

export default function Info() {
  return (
    <section id="info" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Texture Overlay */}
      <div className="absolute inset-0 opacity-5 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">Visit Java June's</h2>
              <p className="text-primary-foreground/80 text-lg leading-relaxed">
                We're located on Main Street in beautiful Cedar City. 
                Whether you're starting a hike in the red rocks or heading to work, 
                swing by our drive-thru for the best start to your day.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-3 rounded-full shrink-0">
                  <MapPin className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Location</h3>
                  <p className="text-primary-foreground/80">1121 N Main St<br />Cedar City, UT 84721</p>
                  <a href="https://maps.google.com/?q=1121+N+Main+St,+Cedar+City,+UT+84721" target="_blank" rel="noreferrer" className="text-secondary hover:text-white underline mt-2 inline-block text-sm">
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-3 rounded-full shrink-0">
                  <Clock className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Hours</h3>
                  <div className="grid grid-cols-[80px_1fr] gap-x-4 text-primary-foreground/80">
                    <span>Mon - Fri</span>
                    <span>5:30 am - 4:00 pm</span>
                    <span>Saturday</span>
                    <span>7:00 am - 4:00 pm</span>
                    <span>Sunday</span>
                    <span>7:00 am - 12:00 pm</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-secondary/20 p-3 rounded-full shrink-0">
                  <Phone className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Contact</h3>
                  <p className="text-primary-foreground/80">(435) 590-0640</p>
                  <p className="text-primary-foreground/80">javajunes@gmail.com</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Button variant="outline" size="icon" className="rounded-full border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full border-primary-foreground/20 hover:bg-primary-foreground/10 text-primary-foreground">
                <Instagram className="w-5 h-5" />
              </Button>
            </div>
          </div>

          <div className="relative h-full min-h-[400px] rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10">
            <img 
              src={exteriorImg} 
              alt="Java June's Shop Exterior" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
              <div className="text-white">
                <p className="font-marker text-2xl mb-2">Look for the cute shop!</p>
                <p className="text-sm opacity-90">Right on N Main St.</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
