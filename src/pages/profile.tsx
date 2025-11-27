// src/pages/Profile.tsx
import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch"; // optional if available
import { motion } from "framer-motion";
import {
  User,
  LogIn,
  MapPin,
  CreditCard,
  FileText,
  Box,
  ShieldCheck,
  Gift,
  Bell,
  Edit2,
  EyeOff,
  Download,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

type Address = {
  id: number;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
  phone: string;
  isDefault?: boolean;
};

type Order = {
  id: string;
  date: string;
  status: "Delivered" | "Processing" | "Shipped" | "Cancelled";
  total: number;
  items: { name: string; qty: number; price: number; image?: string }[];
};

const Profile = () => {
  // Simulated auth state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("john.doe@example.com");
  const [password, setPassword] = useState("••••••••");
  const [mobile, setMobile] = useState("+91 98765 43210");

  // Addresses
  const [addresses, setAddresses] = useState<Address[]>([
    {
      id: 1,
      line1: "Flat 402, Orchid Towers",
      line2: "MG Road, Near Central Mall",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
      phone: "+91 98765 43210",
      isDefault: true,
    },
  ]);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  // Orders
  const [orders, setOrders] = useState<Order[]>([
    {
      id: "SS-1001",
      date: "2025-10-02",
      status: "Delivered",
      total: 49999,
      items: [{ name: "SterilySense X1 Pro", qty: 1, price: 49999 }],
    },
    {
      id: "SS-1007",
      date: "2025-11-10",
      status: "Processing",
      total: 29999,
      items: [{ name: "SterilySense X2 Mini", qty: 1, price: 29999 }],
    },
  ]);

  // Warranties
  const [warranties] = useState([
    {
      id: "W-SS-1001",
      product: "SterilySense X1 Pro",
      purchaseDate: "2024-11-25",
      validTill: "2026-11-24",
      invoiceUrl: "#",
    },
  ]);

  // Rewards
  const [points, setPoints] = useState(1200);
  const [tier, setTier] = useState("Gold");

  // Other UI states
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [showEditAccount, setShowEditAccount] = useState(false);
  const [newAddress, setNewAddress] = useState<Partial<Address>>({});

  // Handlers
  const handleLogin = () => setIsLoggedIn(true); // replace with real auth
  const handleLogout = () => setIsLoggedIn(false);
  const addAddress = () => {
    const nextId = Math.max(0, ...addresses.map(a => a.id)) + 1;
    const addr: Address = {
      id: nextId,
      line1: newAddress.line1 || "",
      line2: newAddress.line2 || "",
      city: newAddress.city || "",
      state: newAddress.state || "",
      pincode: newAddress.pincode || "",
      phone: newAddress.phone || mobile,
      isDefault: addresses.length === 0,
    };
    setAddresses(prev => [...prev, addr]);
    setNewAddress({});
  };
  const removeAddress = (id: number) => setAddresses(prev => prev.filter(a => a.id !== id));
  const setDefaultAddress = (id: number) =>
    setAddresses(prev => prev.map(a => ({ ...a, isDefault: a.id === id })));
  const downloadInvoice = (orderId: string) => {
    // noop: replace with real download logic
    alert(`Downloading invoice for ${orderId}`);
  };
  const registerWarranty = (product: string) => {
    alert(`Register warranty for ${product}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">My Profile</h1>

        {/* TOP: Login / Profile Card */}
        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Account</CardTitle>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {!isLoggedIn ? (
                  <>
                    <p className="text-sm text-muted-foreground">
                      You are not logged in. Sign in to access orders, warranty & rewards.
                    </p>
                    <Input
                      placeholder="Email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="mb-2"
                    />
                    <Input
                      placeholder="Password"
                      type="password"
                      value={""}
                      onChange={() => {}}
                      className="mb-2"
                    />
                    <Button onClick={handleLogin} className="w-full" variant="hero">
                      <LogIn className="mr-2 h-4 w-4" /> Login with Email
                    </Button>
                    <div className="text-center text-sm text-muted-foreground mt-2">
                      Or <Button asChild variant="link" size="sm"><Link to="/auth/google">Continue with Google</Link></Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <div className="font-semibold">John Doe</div>
                        <div className="text-sm text-muted-foreground">{email}</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Mobile</span>
                        <span>{mobile}</span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Password</span>
                        <span>•••••••• <Button size="sm" variant="ghost" onClick={() => setShowEditAccount(true)}>Change</Button></span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button variant="outline" onClick={() => alert("Go to account settings")}>Edit Profile</Button>
                      <Button className="ml-auto" variant="destructive" onClick={handleLogout}>Logout</Button>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Rewards */}
            <motion.div className="mt-6" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Your Rewards</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold">{points}</div>
                      <div className="text-sm text-muted-foreground">Reward Points</div>
                    </div>
                    <div className="text-right">
                      <Badge className="bg-accent/10 text-accent">{tier} Member</Badge>
                      <div className="text-xs text-muted-foreground mt-2">Redeem for discounts & accessories</div>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <Button onClick={() => alert("Redeem flow")} className="w-full">Redeem</Button>
                    <Button variant="outline" onClick={() => alert("View reward history")}>History</Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Notifications */}
            <motion.div className="mt-6" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Notifications</CardTitle>
                </CardHeader>
                <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <div className="font-semibold">Push & Email</div>
                    <div className="text-sm text-muted-foreground">Order updates, offers & warranty alerts</div>
                  </div>
                  {/* If you don't have a Switch component, replace with a button */}
                  <Switch
                    checked={notificationsEnabled}
                    onCheckedChange={(v: any) => setNotificationsEnabled(!!v)}
                  />
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          {/* MIDDLE: Addresses & Orders */}
          <div className="lg:col-span-2 space-y-6">
            {/* Addresses */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Delivery Addresses</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {addresses.map(addr => (
                      <div key={addr.id} className="flex items-start justify-between p-4 border border-border rounded-lg">
                        <div>
                          <div className="font-semibold">{addr.line1}</div>
                          {addr.line2 && <div className="text-sm text-muted-foreground">{addr.line2}</div>}
                          <div className="text-sm text-muted-foreground">{addr.city}, {addr.state} - {addr.pincode}</div>
                          <div className="text-sm text-muted-foreground">Phone: {addr.phone}</div>
                          {addr.isDefault && <Badge className="mt-2">Default</Badge>}
                        </div>

                        <div className="flex flex-col gap-2">
                          <Button size="sm" variant="outline" onClick={() => { setEditingAddress(addr); setNewAddress(addr); }}>Edit</Button>
                          <Button size="sm" variant="outline" onClick={() => setDefaultAddress(addr.id)}>Set Default</Button>
                          <Button size="sm" variant="destructive" onClick={() => removeAddress(addr.id)}>
                            <Trash2 className="mr-2 h-4 w-4" /> Remove
                          </Button>
                        </div>
                      </div>
                    ))}

                    {/* Add / Edit Address Form */}
                    <div className="p-4 border border-border rounded-lg">
                      <div className="grid md:grid-cols-2 gap-3">
                        <Input placeholder="Address line 1" value={newAddress.line1 || ""} onChange={(e) => setNewAddress({ ...newAddress, line1: e.target.value })} />
                        <Input placeholder="Address line 2" value={newAddress.line2 || ""} onChange={(e) => setNewAddress({ ...newAddress, line2: e.target.value })} />
                        <Input placeholder="City" value={newAddress.city || ""} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} />
                        <Input placeholder="State" value={newAddress.state || ""} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} />
                        <Input placeholder="Pincode" value={newAddress.pincode || ""} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} />
                        <Input placeholder="Phone" value={newAddress.phone || mobile} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} />
                      </div>

                      <div className="mt-3 flex gap-2">
                        <Button onClick={addAddress}>Add / Save Address</Button>
                        <Button variant="outline" onClick={() => setNewAddress({})}>Clear</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Orders */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Your Orders</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {orders.map((o) => (
                    <div key={o.id} className="p-4 border border-border rounded-lg flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{o.items[0].name}</div>
                        <div className="text-sm text-muted-foreground">Order {o.id} • {o.date}</div>
                        <div className="text-sm mt-1">
                          <Badge className="mr-2">{o.status}</Badge>
                          <span className="text-sm text-muted-foreground">₹{o.total.toLocaleString()}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end gap-2">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={() => downloadInvoice(o.id)}>
                            <Download className="mr-2 h-4 w-4" /> Invoice
                          </Button>
                          <Button size="sm" asChild>
                            <Link to={`/order/${o.id}`}>Track</Link>
                          </Button>
                        </div>
                        <div className="text-xs text-muted-foreground">{o.status === "Delivered" ? "Delivered" : "Expected in 3-7 days"}</div>
                      </div>
                    </div>
                  ))}

                  {orders.length === 0 && (
                    <div className="text-center py-6">
                      <Box className="mx-auto mb-4" />
                      <div className="font-semibold">No orders yet</div>
                      <p className="text-sm text-muted-foreground">Shop now and your orders will appear here.</p>
                      <div className="mt-4">
                        <Button asChild variant="hero"><Link to="/products">Shop Products</Link></Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>

            {/* Warranty & Bills */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle>Warranty & Bills</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {warranties.map(w => (
                    <div key={w.id} className="p-4 border border-border rounded-lg flex items-center justify-between">
                      <div>
                        <div className="font-semibold">{w.product}</div>
                        <div className="text-sm text-muted-foreground">Purchased: {w.purchaseDate}</div>
                        <div className="text-sm text-muted-foreground">Valid till: {w.validTill}</div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" onClick={() => downloadInvoice(w.id)}>
                          <FileText className="mr-2 h-4 w-4" /> Bill
                        </Button>
                        <Button size="sm" onClick={() => registerWarranty(w.product)}>Register</Button>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>

            {/* Saved Payments & Service History */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Saved Payment Methods</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="font-semibold">Visa **** 4242</div>
                        <div className="text-sm text-muted-foreground">Expires 09/27</div>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">Edit</Button>
                        <Button size="sm" variant="destructive">Remove</Button>
                      </div>
                    </div>

                    <Button onClick={() => alert("Add card flow")} variant="outline">Add Payment Method</Button>
                  </CardContent>
                </Card>

                <Card className="glass-card">
                  <CardHeader>
                    <CardTitle>Service & Repair History</CardTitle>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="text-sm text-muted-foreground">
                      No service records found.
                    </div>
                    <div className="mt-4">
                      <Button asChild variant="outline" size="sm"><Link to="/support">Request Repair</Link></Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
