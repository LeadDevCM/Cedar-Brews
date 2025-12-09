import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Features from "@/components/sections/Features";
import MenuPreview from "@/components/sections/MenuPreview";
import Info from "@/components/sections/Info";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-secondary selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <MenuPreview />
        <Info />
      </main>
      <Footer />
    </div>
  );
}
