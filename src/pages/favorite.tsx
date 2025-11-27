import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Trash2, ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
import model1 from "@/assets/vacuum-model-1.jpg";

const favorite = () => {
  const [favItems, setFavItems] = useState([
    {
      id: 1,
      name: "SterilySense X1 Pro",
      price: 49999,
      image: model1,
      inStock: true,
    },
    {
      id: 2,
      name: "SterilySense X2 Mini",
      price: 29999,
      image: model1,
      inStock: false,
    },
  ]);

  const removeFav = (id: number) => {
    setFavItems(items => items.filter(item => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Favorite Items</h1>

        {favItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">No favorites yet</h2>
            <p className="text-muted-foreground mb-8">
              Add products to your favorites to see them here!
            </p>
            <Button asChild variant="hero" size="lg">
              <Link to="/products">Browse Products</Link>
            </Button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-3 space-y-4">
              {favItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card">
                    <CardContent className="p-6 flex gap-6">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-32 h-32 object-cover rounded-lg"
                      />

                      <div className="flex-1 flex flex-col justify-between">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="text-xl font-semibold mb-1">{item.name}</h3>
                            {item.inStock ? (
                              <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400">
                                In Stock
                              </Badge>
                            ) : (
                              <Badge variant="secondary">Out of Stock</Badge>
                            )}
                          </div>

                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => removeFav(item.id)}
                          >
                            <Trash2 className="h-5 w-5 text-destructive" />
                          </Button>
                        </div>

                        <div className="flex justify-between items-end mt-4">
                          <p className="text-2xl font-bold">₹{item.price.toLocaleString()}</p>
                          <Button asChild variant="outline" size="sm">
                            <Link to="/cart">Add to Cart</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default favorite;
