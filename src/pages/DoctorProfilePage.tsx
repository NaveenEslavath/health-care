import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { doctors } from "@/data/doctors";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Calendar, 
  Clock, 
  DollarSign, 
  GraduationCap,
  Languages,
  Award,
  Phone,
  Mail
} from "lucide-react";

export default function DoctorProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Doctor Not Found</h1>
          <Button onClick={() => navigate("/doctors")}>
            Back to Doctors
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Profile */}
          <div className="lg:col-span-2 space-y-6">
            {/* Doctor Header */}
            <Card className="glass-card shadow-elevated">
              <CardContent className="p-8">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Doctor Image */}
                  <div className="relative">
                    <img
                      src={doctor.image}
                      alt={doctor.name}
                      className="w-32 h-32 rounded-2xl object-cover border-4 border-primary/20"
                    />
                    {doctor.isAvailable && (
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-secondary rounded-full border-4 border-white flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full pulse-glow"></div>
                      </div>
                    )}
                  </div>

                  {/* Doctor Info */}
                  <div className="flex-1 space-y-4">
                    <div>
                      <h1 className="text-3xl font-bold text-foreground">{doctor.name}</h1>
                      <p className="text-xl text-primary font-medium">{doctor.specialization}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <MapPin className="w-4 h-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{doctor.location}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <div className="flex items-center gap-2">
                        <Star className="w-5 h-5 text-yellow-400 fill-current" />
                        <span className="font-semibold">{doctor.rating}</span>
                        <span className="text-muted-foreground">Rating</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-primary" />
                        <span className="font-semibold">{doctor.experience}</span>
                        <span className="text-muted-foreground">Years Experience</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-secondary" />
                        <span className="font-semibold">${doctor.consultationFee}</span>
                        <span className="text-muted-foreground">Consultation</span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Badge 
                        variant={doctor.isAvailable ? "secondary" : "outline"}
                        className={doctor.isAvailable ? "bg-secondary/20 text-secondary" : ""}
                      >
                        {doctor.isAvailable ? "Available" : "Currently Busy"}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* About */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>About Dr. {doctor.name.split(' ')[1]}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">{doctor.about}</p>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" />
                  Education & Qualifications
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {doctor.education.map((edu, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                      <span className="text-muted-foreground">{edu}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Languages */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-5 h-5 text-primary" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {doctor.languages.map((language) => (
                    <Badge key={language} variant="outline">
                      {language}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="glass-card shadow-card">
              <CardHeader>
                <CardTitle className="text-center">Book Appointment</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Link to={`/book/${doctor.id}`}>
                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full"
                    disabled={!doctor.isAvailable}
                  >
                    <Calendar className="w-4 h-4 mr-2" />
                    {doctor.isAvailable ? "Book Now" : "Not Available"}
                  </Button>
                </Link>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button variant="outline" size="sm" className="gap-1">
                    <Phone className="w-3 h-3" />
                    Call
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1">
                    <Mail className="w-3 h-3" />
                    Email
                  </Button>
                </div>

                <div className="text-center text-sm text-muted-foreground">
                  Response within 24 hours
                </div>
              </CardContent>
            </Card>

            {/* Available Slots */}
            {doctor.isAvailable && doctor.availableSlots.length > 0 && (
              <Card className="glass-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Available Slots
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {doctor.availableSlots.slice(0, 3).map((slot) => (
                      <div key={slot.date} className="border-l-2 border-primary pl-4">
                        <div className="font-medium">
                          {new Date(slot.date).toLocaleDateString('en-US', {
                            weekday: 'long',
                            month: 'short',
                            day: 'numeric'
                          })}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {slot.times.length} slots available
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {slot.times.slice(0, 2).join(', ')}
                          {slot.times.length > 2 && '...'}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Link to={`/book/${doctor.id}`} className="block mt-4">
                    <Button variant="outline" size="sm" className="w-full">
                      View All Slots
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {/* Contact Info */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Location</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{doctor.location}</span>
                  </div>
                  <Button variant="outline" size="sm" className="w-full">
                    Get Directions
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}