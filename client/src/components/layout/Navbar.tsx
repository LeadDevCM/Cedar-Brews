import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Coffee, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link as ScrollLink } from "react-scroll";
import logoImage from "@assets/307671877_435578828637787_5646161673034316053_n_1765308624604.jpg";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", to: "about" },
    { name: "Menu", to: "menu" },
    { name: "Visit Us", to: "info" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-2"
          : "bg-transparent py-4"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        {/* Logo Area */}
        <ScrollLink
          to="hero"
          smooth={true}
          className="cursor-pointer flex items-center gap-2 group"
        >
          <div className="relative h-14 w-14 overflow-hidden rounded-full border-2 border-primary/20 bg-white group-hover:border-secondary transition-colors">
             {/* Using the provided image as logo source, clipped to circle */}
            <img 
              src={logoImage} 
              alt="Java June's Logo" 
              className="h-full w-full object-cover scale-110" 
            />
          </div>
          <span className="font-serif text-xl font-bold text-primary tracking-tight">
            Java June's
          </span>
        </ScrollLink>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              offset={-80}
              className="text-foreground/80 hover:text-secondary font-medium cursor-pointer transition-colors relative after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:w-0 after:bg-secondary after:transition-all hover:after:w-full"
            >
              {link.name}
            </ScrollLink>
          ))}
          <ScrollLink to="info" smooth={true} offset={-80}>
            <Button size="sm" className="bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full px-6 font-semibold shadow-md hover:shadow-lg transition-all hover:-translate-y-0.5">
              Get Directions <MapPin className="ml-2 h-4 w-4" />
            </Button>
          </ScrollLink>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border shadow-lg p-4 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <ScrollLink
              key={link.name}
              to={link.to}
              smooth={true}
              offset={-80}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-foreground/80 py-2 border-b border-border/50"
            >
              {link.name}
            </ScrollLink>
          ))}
          <ScrollLink to="info" smooth={true} offset={-80} onClick={() => setIsOpen(false)}>
            <Button className="w-full bg-secondary text-secondary-foreground">
              Get Directions
            </Button>
          </ScrollLink>
        </div>
      )}
    </nav>
  );
}
