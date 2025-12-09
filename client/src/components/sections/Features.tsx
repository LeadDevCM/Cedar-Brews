import { Coffee, Car, Heart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";

const features = [
  {
    icon: Car,
    title: "Fast Drive-Thru",
    description: "In a rush? We'll get you your morning boost quickly without compromising on quality."
  },
  {
    icon: Coffee,
    title: "Premium Brews",
    description: "Locally roasted beans and handcrafted drinks made with love by our skilled baristas."
  },
  {
    icon: Heart,
    title: "Locally Owned",
    description: "Proudly serving the Cedar City community. We're your neighbors and friends."
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <Card className="border-none shadow-none bg-transparent text-center hover:bg-white/50 transition-colors duration-300 rounded-3xl p-6">
                <CardContent className="pt-6">
                  <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary rotate-3 hover:rotate-6 transition-transform">
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-serif font-bold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
