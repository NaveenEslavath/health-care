import { Link } from "react-router-dom";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Clock, DollarSign } from "lucide-react";
import { Doctor } from "@/data/doctors";

interface DoctorCardProps {
  doctor: Doctor;
}

export default function DoctorCard({ doctor }: DoctorCardProps) {
  return (
    <Card className="group glass-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 animate-fade-in">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {/* Doctor Image */}
          <div className="relative">
            <img
              src={doctor.image}
              alt={doctor.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-primary/20 group-hover:border-primary/40 transition-colors"
            />
            {doctor.isAvailable && (
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-secondary rounded-full border-2 border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full pulse-glow"></div>
              </div>
            )}
          </div>

          {/* Doctor Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors">
                  {doctor.name}
                </h3>
                <p className="text-muted-foreground text-sm">{doctor.specialization}</p>
              </div>
              <Badge 
                variant={doctor.isAvailable ? "secondary" : "outline"}
                className={doctor.isAvailable ? "bg-secondary/20 text-secondary" : ""}
              >
                {doctor.isAvailable ? "Available" : "Busy"}
              </Badge>
            </div>

            <div className="mt-3 space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="font-medium">{doctor.rating}</span>
                <span className="text-muted-foreground">• {doctor.experience} years exp</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span className="truncate">{doctor.location}</span>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <DollarSign className="w-4 h-4" />
                <span>${doctor.consultationFee} consultation fee</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter className="px-6 pb-6 pt-0">
        <div className="flex gap-2 w-full">
          <Link to={`/doctor/${doctor.id}`} className="flex-1">
            <Button variant="outline" className="w-full hover:bg-accent">
              View Profile
            </Button>
          </Link>
          <Link to={`/book/${doctor.id}`} className="flex-1">
            <Button 
              variant="medical" 
              className="w-full"
              disabled={!doctor.isAvailable}
            >
              <Clock className="w-4 h-4 mr-1" />
              Book Now
            </Button>
          </Link>
        </div>
      </CardFooter>
    </Card>
  );
}