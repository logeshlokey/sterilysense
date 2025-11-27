import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Wrench, 
  Shield, 
  FileText, 
  HelpCircle,
  MessageSquare
} from "lucide-react";

const Support = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    model: "",
    issue: "",
    attachment: null as File | null
  });

  const troubleshootingGuides = [
    { title: "Robot Not Charging", desc: "Check charging pins, dock alignment, and power source." },
    { title: "Weak Suction Power", desc: "Clean dustbin, filter, and brush rollers regularly." },
    { title: "Navigation Issues", desc: "Reset mapping data and ensure sensors are clean." },
    { title: "App Not Connecting", desc: "Check WiFi, restart the robot, and reconnect from the app." }
  ];

  const handleFile = (e: any) => {
    setFormData({ ...formData, attachment: e.target.files[0] });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="container mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-10">Customer Support</h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* LEFT SIDE - Contact Options */}
          <div className="space-y-6 lg:col-span-1">

            {/* Live Chat */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="glass-card hover-glow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                    <MessageCircle className="h-6 w-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Live Chat</h3>
                    <p className="text-sm text-muted-foreground">
                      Get instant support from our team
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Email Support */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="glass-card hover-glow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-sm text-muted-foreground">support@sterilysense.com</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Phone Support */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="glass-card hover-glow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <Phone className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-sm text-muted-foreground">+91 7305714848</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* WhatsApp */}
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <Card className="glass-card hover-glow cursor-pointer">
                <CardContent className="p-6 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-400/20 flex items-center justify-center">
                    <MessageSquare className="h-6 w-6 text-green-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold">WhatsApp</h3>
                    <p className="text-sm text-muted-foreground">Chat with our support team</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

          </div>

          {/* MIDDLE - Repair Request Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2"
          >
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Repair Request Form</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">

                <Input 
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />

                <Input 
                  placeholder="Email Address"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />

                <Input 
                  placeholder="Robot Model (Ex: X1 Pro, X2 Elite)"
                  value={formData.model}
                  onChange={(e) => setFormData({ ...formData, model: e.target.value })}
                />

                <Textarea 
                  placeholder="Describe your issue"
                  rows={4}
                  value={formData.issue}
                  onChange={(e) => setFormData({ ...formData, issue: e.target.value })}
                />

                <Input type="file" onChange={handleFile} />

                <Button className="w-full" variant="hero" size="lg">
                  Submit Request
                </Button>

              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Warranty Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Warranty Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-muted-foreground">
                All SterilySense robot vacuums come with a 
                <strong> 1-year standard warranty</strong> covering:
              </p>

              <ul className="list-disc ml-6 space-y-1 text-sm">
                <li>Motor & battery replacement</li>
                <li>Sensor malfunction repairs</li>
                <li>Free software updates & optimizations</li>
              </ul>

              <Badge variant="secondary" className="bg-accent/20 text-accent mt-3">
                Extended Warranty Available
              </Badge>
            </CardContent>
          </Card>
        </motion.div>

        {/* Troubleshooting Section */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold mb-6">Troubleshooting Guides</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {troubleshootingGuides.map((guide, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover-glow cursor-pointer">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <HelpCircle className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold">{guide.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{guide.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default Support;
