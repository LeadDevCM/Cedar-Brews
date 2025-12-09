import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import coffeeImg from "@assets/generated_images/cozy_latte_art_on_wooden_table.png";
import smoothieImg from "@assets/generated_images/fresh_fruit_smoothie.png";
import lemonadeImg from "@assets/generated_images/iced_lemonade_in_mason_jar.png";

const menuCategories = [
  {
    id: "coffee",
    label: "Coffee",
    image: coffeeImg,
    items: [
      { name: "Signature Latte", price: "$4.50", desc: "Espresso with steamed milk and foam" },
      { name: "Caramel Macchiato", price: "$5.00", desc: "Vanilla, espresso, foam, and caramel drizzle" },
      { name: "Cold Brew", price: "$4.00", desc: "Slow steeped for 24 hours, smooth and bold" },
      { name: "Mocha", price: "$4.75", desc: "Rich chocolate mixed with espresso and milk" }
    ]
  },
  {
    id: "smoothies",
    label: "Smoothies",
    image: smoothieImg,
    items: [
      { name: "Strawberry Banana", price: "$5.50", desc: "Classic blend of fresh berries and banana" },
      { name: "Tropical Paradise", price: "$6.00", desc: "Mango, pineapple, and coconut water" },
      { name: "Green Glow", price: "$6.50", desc: "Spinach, apple, cucumber, and lemon" },
      { name: "Berry Blast", price: "$5.75", desc: "Mixed berries, yogurt, and honey" }
    ]
  },
  {
    id: "lemonades",
    label: "Lemonades",
    image: lemonadeImg,
    items: [
      { name: "Classic Lemonade", price: "$3.50", desc: "Fresh squeezed lemons and cane sugar" },
      { name: "Lavender Lemonade", price: "$4.00", desc: "House-made lavender syrup infusion" },
      { name: "Strawberry Basil", price: "$4.25", desc: "Muddled strawberries with a hint of basil" },
      { name: "Peach Tea Lemonade", price: "$3.75", desc: "Half iced tea, half lemonade with peach" }
    ]
  }
];

export default function MenuPreview() {
  return (
    <section id="menu" className="py-24 bg-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-wider uppercase text-sm mb-2 block">Delicious Options</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground">Menu Favorites</h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            From energizing espressos to refreshing coolers, we have something to make your day better.
          </p>
        </div>

        <Tabs defaultValue="coffee" className="w-full max-w-5xl mx-auto">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-background/50 backdrop-blur-sm p-1 rounded-full border border-border/50 shadow-sm">
              {menuCategories.map((cat) => (
                <TabsTrigger 
                  key={cat.id} 
                  value={cat.id}
                  className="rounded-full px-8 py-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-foreground/70 font-medium transition-all"
                >
                  {cat.label}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {menuCategories.map((cat) => (
            <TabsContent key={cat.id} value={cat.id} className="mt-0">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="relative group"
                >
                  <div className="absolute inset-0 bg-secondary rounded-[2rem] rotate-3 group-hover:rotate-6 transition-transform duration-300 opacity-20" />
                  <img 
                    src={cat.image} 
                    alt={cat.label} 
                    className="relative rounded-[2rem] w-full h-[400px] object-cover shadow-xl"
                  />
                  <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg">
                    <p className="font-marker text-2xl text-primary text-center">Freshly Made!</p>
                  </div>
                </motion.div>

                <div className="space-y-6">
                  {cat.items.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                    >
                      <div className="flex justify-between items-baseline mb-1 border-b border-dashed border-border/50 pb-2">
                        <h4 className="text-xl font-bold font-serif text-foreground">{item.name}</h4>
                        <span className="text-lg font-medium text-secondary">{item.price}</span>
                      </div>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </motion.div>
                  ))}
                  
                  <div className="pt-6">
                    <p className="text-sm text-center italic text-muted-foreground bg-primary/5 p-4 rounded-lg">
                      * Menu items and availability may vary. Visit us for our full selection of seasonal specials!
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
