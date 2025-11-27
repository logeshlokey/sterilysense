import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { Link } from "react-router-dom";
import { Star, Heart, Filter } from "lucide-react";
import model1 from "@/assets/vacuum-model-1.jpg";
import model2 from "@/assets/vacuum-model-2.jpg";
import model3 from "@/assets/vacuum-model-3.jpg";
import { motion } from "framer-motion";

const Products = () => {
  const [priceRange, setPriceRange] = useState([0, 100000]);

  const products = [
    {
      id: 1,
      name: "SterilySense X1 Pro",
      price: 19999,
      image: model1,
      features: ["5000Pa Suction", "Auto-Empty", "Laser Nav", "120min Runtime"],
      rating: 4.8,
      reviews: 1234,
      badge: "Best Seller",
      inStock: true
    },
    {
      id: 2,
      name: "SterilySense X2 Elite",
      price: 17999,
      image: model2,
      features: ["7000Pa Suction", "Self-Empty Dock", "AI Mapping", "180min Runtime"],
      rating: 4.9,
      reviews: 856,
      badge: "Premium",
      inStock: true
    },
    {
      id: 3,
      name: "SterilySense X3 Max",
      price: 8999,
      image: model3,
      features: ["4000Pa Suction", "Smart App", "Multi-Floor", "100min Runtime"],
      rating: 4.7,
      reviews: 2103,
      badge: "Popular",
      inStock: true
    },
    {
      id: 4,
      name: "SterilySense X1 Lite",
      price: 11499,
      image: model1,
      features: ["3500Pa Suction", "Basic Nav", "App Control", "90min Runtime"],
      rating: 4.6,
      reviews: 567,
      badge: "Budget",
      inStock: true
    },
    {
      id: 5,
      name: "SterilySense X2 Pro Max",
      price: 17999,
      image: model2,
      features: ["8000Pa Suction", "Premium Dock", "Advanced AI", "200min Runtime"],
      rating: 5.0,
      reviews: 342,
      badge: "Ultimate",
      inStock: true
    },
    {
      id: 6,
      name: "SterilySense X3 Smart",
      price: 20999,
      image: model3,
      features: ["4500Pa Suction", "Smart Mapping", "Voice Control", "110min Runtime"],
      rating: 4.7,
      reviews: 789,
      badge: "Smart",
      inStock: false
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
                    max={100000}
                    step={1000}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0].toLocaleString()}</span>
                    <span>₹{priceRange[1].toLocaleString()}</span>
                  </div>
                </div>

                {/* Suction Power */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">
                    Suction Power
                  </label>
                  <div className="space-y-2">
                    {['3000-4000 Pa', '4000-5000 Pa', '5000-7000 Pa', '7000+ Pa'].map((range) => (
                      <label key={range} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" />
                        <span className="text-sm">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Battery Runtime */}
                <div className="mb-6">
                  <label className="text-sm font-medium mb-3 block">
                    Battery Runtime
                  </label>
                  <div className="space-y-2">
                    {['90-100 min', '100-120 min', '120-180 min', '180+ min'].map((time) => (
                      <label key={time} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" />
                        <span className="text-sm">{time}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <label className="text-sm font-medium mb-3 block">
                    Features
                  </label>
                  <div className="space-y-2">
                    {['Auto-Empty', 'Laser Nav', 'AI Mapping', 'Voice Control'].map((feature) => (
                      <label key={feature} className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="rounded border-border" />
                        <span className="text-sm">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <Button className="w-full mt-6" variant="outline">
                  Reset Filters
                </Button>
              </CardContent>
            </Card>
          </aside>

          {/* Products Grid */}
          <div className="md:col-span-3">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h1 className="text-3xl font-bold mb-2">Robot Vacuums</h1>
                <p className="text-muted-foreground">Showing {products.length} products</p>
              </div>
              <select className="px-4 py-2 rounded-lg border border-border bg-background">
                <option>Sort by: Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating: High to Low</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover-glow group cursor-pointer h-full flex flex-col">
                    <div className="relative">
                      <Link to={`/product/${product.id}`}>
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <Badge className="absolute top-3 right-3 bg-accent">
                        {product.badge}
                      </Badge>
                      <Button 
                        variant="glass" 
                        size="icon" 
                        className="absolute top-3 left-3"
                      >
                        <Heart className="h-4 w-4" />
                      </Button>
                      {!product.inStock && (
                        <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
                          <Badge variant="secondary">Out of Stock</Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4 flex-1 flex flex-col">
                      <Link to={`/product/${product.id}`}>
                        <h3 className="font-semibold mb-2 hover:text-primary transition-colors">
                          {product.name}
                        </h3>
                      </Link>
                      <div className="flex items-center gap-2 mb-3">
                        <Star className="h-4 w-4 fill-accent text-accent" />
                        <span className="text-sm font-medium">{product.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({product.reviews})
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.features.slice(0, 2).map((feature, i) => (
                          <Badge key={i} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-auto">
                        <div className="flex items-baseline gap-2 mb-3">
                          <span className="text-xl font-bold">
                            ₹{product.price.toLocaleString()}
                          </span>
                          <span className="text-xs text-muted-foreground line-through">
                            ₹{(product.price * 1.2).toLocaleString()}
                          </span>
                        </div>
                        <Button 
                          asChild 
                          className="w-full" 
                          variant="hero"
                          disabled={!product.inStock}
                        >
                          <Link to={`/product/${product.id}`}>
                            {product.inStock ? 'View Details' : 'Notify Me'}
                          </Link>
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

export default Products;
