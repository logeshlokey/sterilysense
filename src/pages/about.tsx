import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Building2,
  Star,
  Target,
  Cpu,
  ShieldCheck,
  Factory,
  MapPin,
  Phone,
  Mail,
  Users,
  Trophy,
  BadgeCheck,
  Lightbulb,
} from "lucide-react";

const About = () => {
  const values = [
    { icon: Lightbulb, title: "Innovation First", desc: "We design next-gen smart home robotics." },
    { icon: ShieldCheck, title: "Trusted Quality", desc: "Premium materials & strict QC process." },
    { icon: Users, title: "Customer-Centric", desc: "We listen, learn & evolve from your feedback." },
  ];

  const tech = [
    { title: "AI Path Mapping", desc: "Laser-guided SLAM 3.0 navigation for accuracy." },
    { title: "Smart Dirt Detection", desc: "Adaptive suction based on dirt density." },
    { title: "Self-Maintenance", desc: "Auto-clean dock, filter reminders, health tracking." },
    { title: "Secure Cloud App", desc: "Encrypted device-to-cloud communication." },
  ];

  const certifications = [
    { icon: Trophy, title: "ISO 9001 Certified", desc: "Quality management excellence." },
    { icon: BadgeCheck, title: "RoHS Compliant", desc: "Environmentally safe manufacturing." },
    { icon: ShieldCheck, title: "CE Certified", desc: "European safety & performance standard." },
    { icon: Factory, title: "Global Manufacturing", desc: "Smart factories with automation." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-background to-accent/10">
        <div className="container mx-auto px-4 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold mb-4"
          >
            About <span className="text-gradient">SterilySense</span>
          </motion.h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Engineering intelligent cleaning robots that transform everyday living.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-20">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge className="mb-4 bg-accent/20 text-accent border-accent/30">
              Our Journey
            </Badge>
            <h2 className="text-4xl font-bold mb-4">Company Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              SterilySense began with a simple mission — to make smart cleaning effortless
              for every home. From a small robotics lab to a global smart-tech brand,
              we constantly push boundaries in automation, AI navigation, and intelligent
              home robotics.
            </p>

            <p className="text-muted-foreground mt-4">
              Today, our robot cleaners are trusted across India and worldwide,
              offering unmatched precision, durability, and modern design.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Card className="glass-card">
              <CardContent className="p-6 text-center">
                <Building2 className="h-16 w-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Founded in 2018</h3>
                <p className="text-muted-foreground">
                  A leading name in smart home robotics & automation.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Our Mission & Values</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              We craft intelligent robots focused on efficiency, user comfort, and reliability.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover-glow cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-muted-foreground">{value.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SterilySense */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Why Choose SterilySense?</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              A perfect combination of intelligence, efficiency, and long-lasting performance.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="glass-card">
              <CardContent className="p-6">
                <Target className="h-10 w-10 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">Precision Engineering</h3>
                <p className="text-muted-foreground">
                  Every SterilySense robot is engineered with grade-A components to ensure
                  stability, suction power, and 10-year lifespan capability.
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card">
              <CardContent className="p-6">
                <Star className="h-10 w-10 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">Top Rated Experience</h3>
                <p className="text-muted-foreground">
                  Thousands of 5-star reviews reflect the trust and satisfaction of customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Robot Tech */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold">Our Robot Technology</h2>
            <p className="text-muted-foreground">
              Industry-leading features that power every SterilySense model.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {tech.map((t, index) => (
              <Card key={index} className="glass-card hover-glow">
                <CardContent className="p-6">
                  <Cpu className="h-8 w-8 text-primary mb-4" />
                  <h4 className="font-semibold mb-2">{t.title}</h4>
                  <p className="text-muted-foreground text-sm">{t.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-8 text-center">Certifications</h2>

          <div className="grid md:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <Card key={idx} className="glass-card text-center hover-glow">
                <CardContent className="p-6">
                  <cert.icon className="h-12 w-12 text-primary mx-auto mb-3" />
                  <h3 className="font-semibold mb-1">{cert.title}</h3>
                  <p className="text-muted-foreground text-sm">{cert.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Office Info */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold mb-6">Our Office & Support</h2>

          <Card className="glass-card">
            <CardContent className="p-6 grid md:grid-cols-3 gap-8">
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Office Address
                </h3>
                <p className="text-muted-foreground text-sm">
                  SterilySense Innovations Pvt. Ltd.<br />
                  ground Floor-F001, MT Block,<br />
                  KCG Tech, chennai – 600091.
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Phone className="h-5 w-5 text-primary" />
                  Customer Support
                </h3>
                <p className="text-muted-foreground text-sm">
                  +91 123456789<br />
                  Mon–Sat, 9 AM – 7 PM
                </p>
              </div>

              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  Email Us
                </h3>
                <p className="text-muted-foreground text-sm">
                  support@sterilysense.com<br />
                  info@sterilysense.com
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="text-center" style={{ marginTop: "80px" }}>
           <Button size="lg" variant="hero" asChild>
  <Link to="/support">Contact Support Team</Link>
</Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
