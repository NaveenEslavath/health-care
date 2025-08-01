import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import DoctorCard from "@/components/doctors/DoctorCard";
import DoctorSearch from "@/components/doctors/DoctorSearch";
import { doctors } from "@/data/doctors";
import { ArrowRight, Heart, Shield, Clock, Users, Star, Calendar } from "lucide-react";

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations");
  const [availableOnly, setAvailableOnly] = useState(false);

  // Filter doctors based on search criteria
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialization = selectedSpecialization === "All Specializations" ||
                                 doctor.specialization === selectedSpecialization;
    const matchesAvailability = !availableOnly || doctor.isAvailable;

    return matchesSearch && matchesSpecialization && matchesAvailability;
  });

  const featuredDoctors = doctors.filter(doctor => doctor.rating >= 4.8).slice(0, 3);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-20 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4 animate-fade-in">
                <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                  Your Health,
                  <span className="bg-gradient-hero bg-clip-text text-transparent"> Our Priority</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Book appointments with top-rated doctors, get expert medical advice, 
                  and take control of your health journey with our comprehensive healthcare platform.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/doctors">
                  <Button variant="hero" size="xl" className="group">
                    Find Doctors
                    <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button variant="outline" size="xl" className="gap-2">
                  <Heart className="w-5 h-5 text-destructive" />
                  Emergency Care
                </Button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 pt-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Expert Doctors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">50k+</div>
                  <div className="text-sm text-muted-foreground">Happy Patients</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Support</div>
                </div>
              </div>
            </div>

            {/* Hero Image/Animation */}
            <div className="relative">
              <div className="float-animation">
                <div className="glass-card p-8 rounded-3xl shadow-elevated">
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">Quick Appointment</div>
                        <div className="text-sm text-muted-foreground">Book in under 2 minutes</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-success rounded-full flex items-center justify-center">
                        <Shield className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">Verified Doctors</div>
                        <div className="text-sm text-muted-foreground">All certified professionals</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <Clock className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold">Instant Confirmation</div>
                        <div className="text-sm text-muted-foreground">Get confirmed immediately</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-4">Find Your Doctor</h2>
            <p className="text-muted-foreground">
              Search through our extensive network of qualified healthcare professionals
            </p>
          </div>

          <DoctorSearch
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedSpecialization={selectedSpecialization}
            setSelectedSpecialization={setSelectedSpecialization}
            availableOnly={availableOnly}
            setAvailableOnly={setAvailableOnly}
          />

          {/* Quick Results */}
          {searchTerm && (
            <div className="mt-8">
              <h3 className="text-xl font-semibold mb-4">
                Search Results ({filteredDoctors.length} doctors found)
              </h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.slice(0, 6).map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
              {filteredDoctors.length > 6 && (
                <div className="text-center mt-6">
                  <Link to="/doctors">
                    <Button variant="outline">View All Results</Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Top Rated Doctors</h2>
            <p className="text-muted-foreground">
              Meet our highest-rated healthcare professionals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>

          <div className="text-center mt-8">
            <Link to="/doctors">
              <Button variant="hero" size="lg">
                View All Doctors
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose HealthCare Pro?</h2>
            <p className="text-muted-foreground">
              Experience healthcare like never before with our innovative platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="glass-card hover-scale">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Expert Doctors</h3>
                <p className="text-sm text-muted-foreground">
                  Connect with board-certified specialists
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card hover-scale">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Easy Booking</h3>
                <p className="text-sm text-muted-foreground">
                  Schedule appointments in just a few clicks
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card hover-scale">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Secure & Private</h3>
                <p className="text-sm text-muted-foreground">
                  Your health data is protected and confidential
                </p>
              </CardContent>
            </Card>

            <Card className="glass-card hover-scale">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold mb-2">Quality Care</h3>
                <p className="text-sm text-muted-foreground">
                  Receive top-notch medical care and attention
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}