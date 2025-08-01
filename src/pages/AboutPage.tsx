import { Award, Users, Heart, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AboutPage() {
  const stats = [
    { icon: Users, value: "50+", label: "Expert Doctors" },
    { icon: Heart, value: "10K+", label: "Happy Patients" },
    { icon: Award, value: "15+", label: "Years Experience" },
    { icon: Shield, value: "24/7", label: "Emergency Care" }
  ];

  const values = [
    {
      title: "Excellence in Care",
      description: "We provide world-class medical services with cutting-edge technology and compassionate care."
    },
    {
      title: "Patient-Centered",
      description: "Your health and comfort are our top priorities. We listen, understand, and care."
    },
    {
      title: "Innovation",
      description: "We continuously adopt the latest medical advances to provide you with the best treatment options."
    },
    {
      title: "Accessibility",
      description: "Quality healthcare should be accessible to everyone. We make it easy to get the care you need."
    }
  ];

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-6 gradient-text">About HealthCare Pro</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are dedicated to providing exceptional healthcare services with a patient-first approach, 
            combining medical excellence with compassionate care to improve lives in our community.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <Card key={index} className="glass-card p-6 text-center hover:shadow-glow transition-all">
              <stat.icon className="w-8 h-8 text-primary mx-auto mb-3" />
              <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </Card>
          ))}
        </div>

        {/* Mission Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              At HealthCare Pro, we believe that quality healthcare is a fundamental right. Our mission is to 
              provide comprehensive, accessible, and compassionate medical services that improve the health 
              and well-being of our patients and community.
            </p>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We strive to create a healthcare environment where patients feel heard, respected, and cared for, 
              while ensuring that our medical professionals have the tools and support they need to deliver 
              exceptional care.
            </p>
          </div>
          <div className="relative">
            <div className="w-full h-80 bg-gradient-hero rounded-2xl shadow-glow flex items-center justify-center">
              <Heart className="w-24 h-24 text-white" />
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="glass-card p-6 hover:shadow-glow transition-all">
                <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center glass-card p-12 rounded-2xl">
          <h2 className="text-3xl font-bold mb-4">Ready to Experience Quality Care?</h2>
          <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied patients who trust HealthCare Pro for their medical needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="hero" size="lg">
              Book Appointment
            </Button>
            <Button variant="outline" size="lg">
              View Our Doctors
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}