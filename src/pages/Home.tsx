import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-vacuum.jpg";
import model1 from "@/assets/vacuum-model-1.jpg";
import model2 from "@/assets/vacuum-model-2.jpg";
import model3 from "@/assets/vacuum-model-3.jpg";
import { 
  Zap, 
  Wifi, 
  Shield, 
  MapPin, 
  Star, 
  CheckCircle, 
  Clock, 
  Award,
  Truck
} from "lucide-react";

const Home = () => {
  const products = [
    {
      id: 1,
      name: "SterilySense X1 Pro",
      price: 19999,
      image: model1,
      features: ["5000Pa Suction", "Auto-Empty", "Laser Nav"],
      rating: 4.8,
      badge: "Best Seller"
    },
    {
      id: 2,
      name: "SterilySense X2 Elite",
      price: 6999,
      image: model2,
      features: ["7000Pa Suction", "Self-Empty Dock", "AI Mapping"],
      rating: 4.9,
      badge: "Premium"
    },
    {
      id: 3,
      name: "SterilySense X3 Max",
      price: 11999,
      image: model3,
      features: ["4000Pa Suction", "Smart App", "Multi-Floor"],
      rating: 4.7,
      badge: "Popular"
    }
  ];

  const features = [
    { icon: MapPin, title: "Auto-Mapping", desc: "AI-powered room detection" },
    { icon: Zap, title: "Laser Navigation", desc: "Precise path planning" },
    { icon: Wifi, title: "Smart App Control", desc: "Control from anywhere" },
    { icon: Shield, title: "Anti-Bump Tech", desc: "Protects furniture" }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      rating: 5,
      text: "Best investment for my home! The mapping feature is incredibly accurate.",
      location: "Mumbai"
    },
    {
      name: "Rahul Verma",
      rating: 5,
      text: "Cleans every corner perfectly. The app control is super convenient.",
      location: "Delhi"
    },
    {
      name: "Anita Desai",
      rating: 5,
      text: "Worth every rupee! My floors have never been this clean.",
      location: "Bangalore"
    }
  ];

  const trustBadges = [
    { icon: Shield, title: "Secure Payment", desc: "100% Safe & Encrypted" },
    { icon: Award, title: "1-Year Warranty", desc: "Complete Protection" },
    { icon: Clock, title: "24/7 Support", desc: "Always Here to Help" },
    { icon: Truck, title: "Fast Delivery", desc: "Pan-India Shipping" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-accent/10"></div>
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">
                Next-Gen Cleaning Technology
              </Badge>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Intelligent Cleaning.
                <br />
                <span className="text-gradient">Bacteria-Free Homes</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8">
                Experience the future of home cleaning with AI-powered navigation, 
                powerful suction, and effortless app control.
              </p>
              <div className="flex gap-4">
                <Button asChild variant="hero" size="lg">
                  <Link to="/products">Buy Now</Link>
                </Button>
                <Button asChild variant="glass" size="lg">
                  <Link to="/products">View Models</Link>
                </Button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-accent/30 blur-3xl rounded-full"></div>
              <img 
                src={heroImage} 
                alt="SterilySense Robot Vacuum" 
                className="relative z-10 w-full animate-float"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover-glow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Popular Models</h2>
            <p className="text-muted-foreground">Choose the perfect cleaning companion for your home</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="overflow-hidden hover-glow group cursor-pointer">
                  <div className="relative">
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <Badge className="absolute top-4 right-4 bg-accent">
                      {product.badge}
                    </Badge>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm font-medium">{product.rating}</span>
                      <span className="text-sm text-muted-foreground">(1,234 reviews)</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.features.map((feature, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-baseline gap-2 mb-4">
                      <span className="text-2xl font-bold">₹{product.price.toLocaleString()}</span>
                      <span className="text-sm text-muted-foreground line-through">
                        ₹{(product.price * 1.2).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button asChild className="flex-1" variant="hero">
                        <Link to={`/product/${product.id}`}>Add to Cart</Link>
                      </Button>
                      <Button variant="outline" size="icon">
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
            <p className="text-muted-foreground">Join thousands of satisfied customers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex gap-1 mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
                      ))}
                    </div>
                    <p className="text-sm mb-4">{testimonial.text}</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <badge.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold mb-1">{badge.title}</h3>
                <p className="text-sm text-muted-foreground">{badge.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
