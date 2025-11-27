import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Star, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

import part1 from "@/assets/parts/filter.jpg";
import part2 from "@/assets/parts/side-brush.jpg";
import part3 from "@/assets/parts/main-brush.jpg";
import part4 from "@/assets/parts/battery.jpg";
import part5 from "@/assets/parts/dust-bin.jpg";
import part6 from "@/assets/parts/wheel.jpg";

const spareParts = [
  {
    id: 1,
    name: "HEPA Filter - SterilySense",
    price: 499,
    image: part1,
    badge: "Replacement",
    rating: 4.8,
    reviews: 321,
    features: ["High-efficiency filtration", "Washable", "Removes fine dust"],
    inStock: true,
    description:
      "The HEPA filter ensures maximum dust filtration and protects the robot vacuum motor by trapping fine dust particles."
  },
  {
    id: 2,
    name: "Side Brush - SterilySense",
    price: 349,
    image: part2,
    badge: "Best Seller",
    rating: 4.6,
    reviews: 287,
    features: ["Dual rotating", "Durable fibers", "Edge cleaning"],
    inStock: true,
    description:
      "The Side Brush is designed to sweep dust from corners and edges efficiently, ensuring full-room coverage."
  },
  {
    id: 3,
    name: "Main Brush - SterilySense",
    price: 699,
    image: part3,
    badge: "Premium",
    rating: 4.9,
    reviews: 512,
    features: ["Tangle-free design", "Deep carpet cleaning", "Long-lasting"],
    inStock: true,
    description:
      "The Main Brush provides deep cleaning performance, suitable for carpets, tiles, and hardwood surfaces."
  },
  {
    id: 4,
    name: "Battery Pack - SterilySense",
    price: 2499,
    image: part4,
    badge: "High Capacity",
    rating: 4.7,
    reviews: 180,
    features: ["2000mAh", "Long runtime", "Fast charging"],
    inStock: true,
    description:
      "Original battery pack with high power output for extended cleaning sessions and improved durability."
  },
  {
    id: 5,
    name: "Dust Bin - SterilySense",
    price: 899,
    image: part5,
    badge: "Durable",
    rating: 4.5,
    reviews: 99,
    features: ["Large capacity", "Transparent bin", "Easy cleaning"],
    inStock: true,
    description:
      "Replacement dust bin with transparent body and optimized airflow design for improved dust storage."
  },
  {
    id: 6,
    name: "Wheel Motor - SterilySense",
    price: 1499,
    image: part6,
    badge: "Original",
    rating: 4.8,
    reviews: 147,
    features: ["Heavy-duty motor", "Smooth movement", "Long life"],
    inStock: false,
    description:
      "Original replacement wheel motor for improved navigation performance. Stock is limited."
  }
];

const SparePartDetail = () => {
  const { id } = useParams();
  const part = spareParts.find((p) => p.id === Number(id));

  if (!part) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Spare part not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 py-12"
      >
        <div className="grid md:grid-cols-2 gap-12">
          {/* Left Image */}
          <div className="flex justify-center">
            <img
              src={part.image}
              alt={part.name}
              className="rounded-2xl shadow-xl w-full max-w-md object-cover"
            />
          </div>

          {/* Right Details */}
          <div>
            <Badge className="mb-3 bg-accent">{part.badge}</Badge>

            <h1 className="text-3xl font-bold mb-2">{part.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <Star className="h-5 w-5 fill-accent text-accent" />
              <span className="text-lg font-semibold">{part.rating}</span>
              <span className="text-sm text-muted-foreground">
                ({part.reviews} reviews)
              </span>
            </div>

            <p className="text-muted-foreground mb-6">{part.description}</p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-3xl font-bold">₹{part.price}</span>
              <span className="text-sm text-muted-foreground line-through">
                ₹{(part.price * 1.2).toFixed(0)}
              </span>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2">Key Features</h3>
              <div className="flex flex-wrap gap-2">
                {part.features.map((f, i) => (
                  <Badge key={i} variant="secondary">
                    {f}
                  </Badge>
                ))}
              </div>
            </div>

            <Button
              className="w-full mb-4"
              variant="hero"
              disabled={!part.inStock}
            >
              {part.inStock ? (
                <span className="flex items-center gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Add to Cart
                </span>
              ) : (
                "Out of Stock"
              )}
            </Button>

            <Link
              to="/spareParts"
              className="text-primary hover:underline block text-center"
            >
              ← Back to Spare Parts
            </Link>
          </div>
        </div>
      </motion.div>

      <Footer />
    </div>
  );
};

export default SparePartDetail;
