import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import BookingForm from "@/components/booking/BookingForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { doctors } from "@/data/doctors";
import { ArrowLeft, CheckCircle, Calendar, Clock } from "lucide-react";

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bookingComplete, setBookingComplete] = useState(false);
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

  if (!doctor.isAvailable) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="max-w-md mx-auto glass-card shadow-elevated">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-semibold mb-2">Doctor Not Available</h2>
            <p className="text-muted-foreground mb-6">
              {doctor.name} is currently not available for appointments.
            </p>
            <div className="space-y-2">
              <Button onClick={() => navigate(`/doctor/${doctor.id}`)} className="w-full">
                View Profile
              </Button>
              <Button variant="outline" onClick={() => navigate("/doctors")} className="w-full">
                Find Other Doctors
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (bookingComplete) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="max-w-lg mx-auto glass-card shadow-elevated">
          <CardContent className="p-8 text-center">
            <div className="w-20 h-20 bg-gradient-success rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Booking Confirmed!</h2>
            <p className="text-muted-foreground mb-6">
              Your appointment with {doctor.name} has been successfully booked. 
              You will receive a confirmation email shortly.
            </p>
            <div className="space-y-3">
              <Button 
                variant="hero" 
                onClick={() => navigate("/")}
                className="w-full"
              >
                Back to Home
              </Button>
              <Button 
                variant="outline" 
                onClick={() => navigate("/doctors")}
                className="w-full"
              >
                Book Another Appointment
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="mb-6 gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>

        {/* Doctor Summary */}
        <Card className="glass-card shadow-card mb-8">
          <CardHeader>
            <CardTitle className="text-center">Appointment Booking</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4 p-4 bg-accent/30 rounded-lg">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-primary/20"
              />
              <div>
                <h3 className="font-semibold text-lg">{doctor.name}</h3>
                <p className="text-primary">{doctor.specialization}</p>
                <p className="text-sm text-muted-foreground">{doctor.location}</p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="text-center p-3 bg-primary/5 rounded-lg">
                <Clock className="w-5 h-5 text-primary mx-auto mb-1" />
                <div className="text-sm font-medium">Duration</div>
                <div className="text-xs text-muted-foreground">30 minutes</div>
              </div>
              <div className="text-center p-3 bg-secondary/5 rounded-lg">
                <div className="text-lg font-bold text-secondary">${doctor.consultationFee}</div>
                <div className="text-xs text-muted-foreground">Consultation Fee</div>
              </div>
              <div className="text-center p-3 bg-accent/20 rounded-lg">
                <div className="text-sm font-medium">Available Slots</div>
                <div className="text-xs text-muted-foreground">
                  {doctor.availableSlots.reduce((total, slot) => total + slot.times.length, 0)} slots
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Booking Form */}
        <BookingForm 
          doctor={doctor} 
          onBookingComplete={() => setBookingComplete(true)}
        />
      </div>
    </div>
  );
}