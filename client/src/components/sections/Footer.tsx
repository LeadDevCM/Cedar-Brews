import { Heart } from "lucide-react";
import textLogo from "@assets/471160849_918334757028856_7106080659527155658_n_1765308624603.jpg";

export default function Footer() {
  return (
    <footer className="bg-primary-foreground py-12 border-t border-border">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        
        {/* Brand Logo */}
        <div className="mb-8 w-64 md:w-80 opacity-90 hover:opacity-100 transition-opacity">
          <img src={textLogo} alt="Java June's" className="w-full h-auto drop-shadow-md" />
        </div>

        <p className="text-primary/80 font-medium flex items-center justify-center gap-2 mb-2">
          Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> in Cedar City
        </p>
        <p className="text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Java June's. All rights reserved.
        </p>
        <div className="mt-4 flex justify-center gap-6 text-sm text-muted-foreground">
          <a href="/logo.svg" download="javajunes-logo.svg" className="hover:text-primary transition-colors font-medium">
            Download Logo (SVG)
          </a>
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
