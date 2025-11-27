import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingBag, Tag } from "lucide-react";
import model1 from "@/assets/vacuum-model-1.jpg";
import { motion } from "framer-motion";

const Cart = () => {
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "SterilySense X1 Pro",
      price: 49999,
      quantity: 1,
      image: model1,
      inStock: true
    }
  ]);

  const [promoCode, setPromoCode] = useState("");

  const updateQuantity = (id: number, delta: number) => {
    setCartItems(items =>
      items.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (id: number) => {
    setCartItems(items => items.filter(item => item.id !== id));
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = 0;
  const shipping = subtotal > 50000 ? 0 : 500;
  const total = subtotal - discount + shipping;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Shopping Cart</h1>

        {cartItems.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <ShoppingBag className="h-24 w-24 text-muted-foreground mx-auto mb-6" />
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Add some products to get started!</p>
            <Button asChild variant="hero" size="lg">
              <Link to="/products">Browse Products</Link>
            </Button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="glass-card">
                    <CardContent className="p-6">
                      <div className="flex gap-6">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-32 h-32 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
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
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="h-5 w-5 text-destructive" />
                            </Button>
                          </div>

                          <div className="flex justify-between items-end mt-4">
                            <div className="flex items-center border border-border rounded-lg">
                              <button 
                                onClick={() => updateQuantity(item.id, -1)}
                                className="px-3 py-2 hover:bg-accent/10 transition-colors"
                              >
                                <Minus className="h-4 w-4" />
                              </button>
                              <span className="px-6 py-2 border-x border-border font-medium">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => updateQuantity(item.id, 1)}
                                className="px-3 py-2 hover:bg-accent/10 transition-colors"
                              >
                                <Plus className="h-4 w-4" />
                              </button>
                            </div>

                            <div className="text-right">
                              <p className="text-2xl font-bold">
                                ₹{(item.price * item.quantity).toLocaleString()}
                              </p>
                              <p className="text-sm text-muted-foreground">
                                ₹{item.price.toLocaleString()} each
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <Card className="glass-card sticky top-20">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="font-medium">₹{subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Discount</span>
                      <span className="font-medium text-green-600 dark:text-green-400">
                        -₹{discount.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="font-medium">
                        {shipping === 0 ? (
                          <Badge variant="secondary" className="bg-green-500/10 text-green-600 dark:text-green-400">
                            FREE
                          </Badge>
                        ) : (
                          `₹${shipping}`
                        )}
                      </span>
                    </div>
                    <div className="border-t border-border pt-3">
                      <div className="flex justify-between">
                        <span className="font-semibold">Total</span>
                        <span className="text-2xl font-bold">₹{total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {shipping > 0 && (
                    <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
                      <p className="text-sm text-accent">
                        Add ₹{(50000 - subtotal).toLocaleString()} more for FREE shipping!
                      </p>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Promo Code</label>
                    <div className="flex gap-2">
                      <Input 
                        placeholder="Enter code"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                      />
                      <Button variant="outline">
                        <Tag className="h-4 w-4 mr-2" />
                        Apply
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button className="w-full" variant="hero" size="lg">
                      Proceed to Checkout
                    </Button>
                    <Button asChild className="w-full" variant="outline">
                      <Link to="/products">Continue Shopping</Link>
                    </Button>
                  </div>

                  <div className="text-center text-xs text-muted-foreground">
                    Estimated delivery: 3-5 business days
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default Cart;
