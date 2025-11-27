import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Heart, ShoppingCart, Check, Zap, Battery, Wifi, Shield } from "lucide-react";
import model1 from "@/assets/vacuum-model-1.jpg";
import { motion } from "framer-motion";

const ProductDetail = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Mock product data
  const product = {
    id: id,
    name: "SterilySense X1 Pro",
    price: 49999,
    originalPrice: 59999,
    image: model1,
    rating: 4.8,
    reviews: 1234,
    badge: "Best Seller",
    inStock: true,
    description: "Experience premium cleaning with our flagship model. Equipped with advanced laser navigation and powerful 5000Pa suction, the X1 Pro delivers exceptional performance on all floor types.",
    specifications: [
      { label: "Suction Power", value: "5000 Pa" },
      { label: "Battery Life", value: "120 minutes" },
      { label: "Dust Bin Capacity", value: "600 ml" },
      { label: "Navigation", value: "Laser SLAM" },
      { label: "Water Tank", value: "300 ml" },
      { label: "Noise Level", value: "65 dB" },
      { label: "Climbing Ability", value: "20mm" },
      { label: "App Control", value: "Yes - iOS/Android" }
    ],
    features: [
      "Auto-Empty Base Station",
      "Multi-Floor Mapping",
      "Virtual Boundaries",
      "Carpet Detection",
      "Auto-Recharge & Resume",
      "Voice Assistant Compatible"
    ]
  };

  const reviews = [
    { user: "Priya S.", rating: 5, date: "2 weeks ago", text: "Absolutely love this! Cleans perfectly and the app is super easy to use." },
    { user: "Rajesh K.", rating: 5, date: "1 month ago", text: "Best purchase of the year. My floors have never been cleaner." },
    { user: "Neha M.", rating: 4, date: "1 month ago", text: "Great product, but wish the battery lasted a bit longer for my 3BHK." }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-primary">Products</Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative">
              <Badge className="absolute top-4 right-4 z-10 bg-accent">
                {product.badge}
              </Badge>
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-accent text-accent" />
                <span className="font-semibold">{product.rating}</span>
                <span className="text-muted-foreground">({product.reviews} reviews)</span>
              </div>
              {product.inStock ? (
                <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400">
                  <Check className="h-3 w-3 mr-1" />
                  In Stock
                </Badge>
              ) : (
                <Badge variant="secondary">Out of Stock</Badge>
              )}
            </div>

            <p className="text-muted-foreground mb-6">
              {product.description}
            </p>

            <div className="flex items-baseline gap-3 mb-6">
              <span className="text-4xl font-bold">₹{product.price.toLocaleString()}</span>
              <span className="text-xl text-muted-foreground line-through">
                ₹{product.originalPrice.toLocaleString()}
              </span>
              <Badge variant="secondary" className="bg-accent/20 text-accent">
                Save ₹{(product.originalPrice - product.price).toLocaleString()}
              </Badge>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Powerful 5000Pa Suction</p>
                  <p className="text-sm text-muted-foreground">Deep cleans carpets and hard floors</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Battery className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">120 Min Runtime</p>
                  <p className="text-sm text-muted-foreground">Covers up to 2500 sq ft</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Wifi className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold">Smart App Control</p>
                  <p className="text-sm text-muted-foreground">Schedule & monitor from anywhere</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mb-6">
              <div className="flex items-center border border-border rounded-lg">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-accent/10 transition-colors"
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-border">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-accent/10 transition-colors"
                >
                  +
                </button>
              </div>
              <Button variant="hero" size="lg" className="flex-1">
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            <Card className="glass-card">
              <CardContent className="p-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <Shield className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-xs font-medium">1 Year Warranty</p>
                  </div>
                  <div>
                    <Check className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-xs font-medium">Free Delivery</p>
                  </div>
                  <div>
                    <Battery className="h-6 w-6 text-primary mx-auto mb-2" />
                    <p className="text-xs font-medium">EMI Available</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Tabs Section */}
        <Tabs defaultValue="specifications" className="mb-16">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="specifications">Specifications</TabsTrigger>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="specifications" className="mt-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-border/50 last:border-0">
                      <span className="text-muted-foreground">{spec.label}</span>
                      <span className="font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="features" className="mt-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {product.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="mt-8">
            <div className="space-y-6">
              {reviews.map((review, index) => (
                <Card key={index} className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold">{review.user}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="flex gap-1">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                            ))}
                          </div>
                          <span className="text-sm text-muted-foreground">{review.date}</span>
                        </div>
                      </div>
                      <Badge variant="secondary">Verified Purchase</Badge>
                    </div>
                    <p className="text-muted-foreground">{review.text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Footer />
    </div>
  );
};

export default ProductDetail;
