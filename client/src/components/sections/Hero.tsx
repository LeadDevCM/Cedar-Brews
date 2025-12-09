import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Link as ScrollLink } from "react-scroll";
import heroImage from "@assets/generated_images/cozy_latte_art_on_wooden_table.png";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Cozy Coffee Shop Atmosphere"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-secondary/90 text-white text-sm font-bold tracking-wide mb-6 uppercase shadow-lg backdrop-blur-sm">
            Cedar City's Favorite Drive-Thru
          </span>
          <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
            Good Morning, <br />
            <span className="text-secondary-foreground italic">Cedar City</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-10 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
            Start your day with our signature blends, fresh smoothies, and handmade lemonades. 
            Local love in every cup.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <ScrollLink to="menu" smooth={true} offset={-80}>
              <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white border-0 rounded-full px-8 py-6 text-lg font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all">
                View Our Menu
              </Button>
            </ScrollLink>
            <ScrollLink to="info" smooth={true} offset={-80}>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/40 text-white hover:bg-white/20 rounded-full px-8 py-6 text-lg font-semibold shadow-lg transition-all">
                Find Us
              </Button>
            </ScrollLink>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative Wave at bottom */}
      <div className="absolute bottom-0 left-0 right-0 z-20 h-24 text-background">
         <svg viewBox="0 0 1440 320" preserveAspectRatio="none" className="w-full h-full fill-current">
            <path fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
}
