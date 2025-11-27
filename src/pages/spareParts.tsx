import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Link } from "react-router-dom";
import { Star, Heart, Filter } from "lucide-react";
import { motion } from "framer-motion";

import part1 from "@/assets/parts/filter.jpg";
import part2 from "@/assets/parts/side-brush.jpg";
import part3 from "@/assets/parts/main-brush.jpg";
import part4 from "@/assets/parts/battery.jpg";
import part5 from "@/assets/parts/dust-bin.jpg";
import part6 from "@/assets/parts/wheel.jpg";

const SpareParts = () => {
  const [priceRange, setPriceRange] = useState([0, 10000]);

  const parts = [
    {
      id: 1,
      name: "HEPA Filter (Pack of 3)",
      price: 499,
      image: part1,
      rating: 4.9,
      reviews: 562,
      badge: "Most Bought",
      inStock: true
    },
    {
      id: 2,
      name: "Side Brush Pair",
      price: 299,
      image: part2,
      rating: 4.7,
      reviews: 342,
      badge: "Popular",
      inStock: true
    },
    {
      id: 3,
      name: "Main Rolling Brush",
      price: 799,
      image: part3,
      rating: 4.8,
      reviews: 271,
      badge: "Premium",
      inStock: true
    },
    {
      id: 4,
      name: "Robot Battery Pack",
      price: 1499,
      image: part4,
      rating: 4.6,
      reviews: 123,
      badge: "Original",
      inStock: true
    },
    {
      id: 5,
      name: "Large Dustbin Replacement",
      price: 899,
      image: part5,
      rating: 5.0,
      reviews: 87,
      badge: "New",
      inStock: false
    },
    {
      id: 6,
      name: "Wheel Motor Assembly",
      price: 1299,
      image: part6,
      rating: 4.5,
      reviews: 331,
      badge: "Essential",
      inStock: true
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-4 gap-8">

          {/* Filters Sidebar */}
          <aside className="md:col-span-1">
            <Card className="glass-card sticky top-20">
              <CardContent className="p-6">

                <div className="flex items-center gap-2 mb-6">
                  <Filter className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Filters</h2>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">
                    Price Range
                  </label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={10000}
                    step={100}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>

                {/* Parts Type */}
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Part Type
                  </label>
                  <div className="space-y-2">
                    {["Brush", "Filter", "Battery", "Wheel", "Dustbin"].map(type => (
                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" />
                        <span className="text-sm">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </CardContent>
            </Card>
          </aside>

          {/* Parts Grid */}
          <div className="md:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Spare Parts</h1>
                <p className="text-muted-foreground">Showing {parts.length} items</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {parts.map((part, index) => (
                <motion.div
                  key={part.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover-glow group cursor-pointer h-full flex flex-col">
                    <div className="relative">
                      <Link to={`/part/${part.id}`}>
                        <img
                          src={part.image}
                          alt={part.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <Badge className="absolute top-3 right-3 bg-accent">
                        {part.badge}
                      </Badge>
                      <Button variant="glass" size="icon" className="absolute top-3 left-3">
                        <Heart className="h-4 w-4" />
                      </Button>

                      {!part.inStock && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <Badge variant="secondary">Out of Stock</Badge>
                        </div>
                      )}
                    </div>

                    <CardContent className="p-4 flex-1 flex flex-col">
                      <Link to={`/part/${part.id}`}>
                        <h3 className="font-semibold mb-2 hover:text-primary transition-colors">
                          {part.name}
                        </h3>
                      </Link>

                      <div className="flex items-center gap-2 mb-3">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-medium">{part.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({part.reviews})
                        </span>
                      </div>

                      <div className="mt-auto">
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-xl font-bold">
                            ₹{part.price.toLocaleString()}
                          </span>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{(part.price * 1.2).toLocaleString()}
                          </span>
                        </div>

                        <Button
                          asChild
                          className="w-full"
                          variant="hero"
                          disabled={!part.inStock}
                        >
                          <Link to={`/sparePart/${part.id}`}>View Details</Link>
                        </Button>
                      </div>

                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default SpareParts;
