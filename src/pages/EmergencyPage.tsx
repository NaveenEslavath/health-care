import { AlertTriangle, Phone, MapPin, Clock, Users, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";

export default function EmergencyPage() {
  const emergencyServices = [
    {
      title: "Call 100",
      description: "For life-threatening emergencies",
      action: "Call Now",
      phone: "100",
      urgent: true
    },
    {
      title: "Emergency Room",
      description: "24/7 emergency medical care",
      action: "Get Directions",
      phone: "+91 98987 64123-EMERGENCY",
      urgent: true
    },
    {
      title: "Poison Control",
      description: "24/7 poison emergency hotline",
      action: "Call Now",
      phone: "1811-222-1222",
      urgent: false
    },
    {
      title: "Mental Health Crisis",
      description: "24/7 mental health support",
      action: "Call Now",
      phone: "1963",
      urgent: false
    }
  ];

  const emergencyTips = [
    {
      title: "Heart Attack",
      symptoms: ["Chest pain or discomfort", "Shortness of breath", "Nausea", "Cold sweats"],
      action: "Call 108 immediately. Chew aspirin if not allergic."
    },
    {
      title: "Stroke",
      symptoms: ["Face drooping", "Arm weakness", "Speech difficulty", "Time critical"],
      action: "Remember FAST. Call 108 immediately."
    },
    {
      title: "Severe Bleeding",
      symptoms: ["Heavy, uncontrolled bleeding", "Deep wounds", "Spurting blood"],
      action: "Apply direct pressure. Elevate if possible. Call 104."
    },
    {
      title: "Difficulty Breathing",
      symptoms: ["Severe shortness of breath", "Wheezing", "Blue lips/face"],
      action: "Sit upright. Use inhaler if prescribed. Call 100."
    }
  ];

  const handleEmergencyCall = (phone: string) => {
    if (typeof window !== 'undefined') {
      window.location.href = `tel:${phone}`;
    }
  };

  return (
    <div className="min-h-screen pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Emergency Alert */}
        <Alert className="border-red-200 bg-red-50 mb-8">
          <AlertTriangle className="h-5 w-5 text-red-600" />
          <AlertDescription className="text-red-800 font-medium">
            <strong>MEDICAL EMERGENCY:</strong> If you are experiencing a life-threatening emergency, 
            call 911 immediately or go to your nearest emergency room. Do not use this website for emergency care.
          </AlertDescription>
        </Alert>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-6 text-red-600">Emergency Services</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Quick access to emergency resources and important medical information when every second counts.
          </p>
        </div>

        {/* Emergency Contacts */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {emergencyServices.map((service, index) => (
            <Card 
              key={index} 
              className={`p-6 text-center hover:shadow-glow transition-all ${
                service.urgent ? 'border-red-200 bg-red-50/50' : 'glass-card'
              }`}
            >
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                service.urgent ? 'bg-red-600' : 'bg-gradient-hero'
              }`}>
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <Button
                variant={service.urgent ? "destructive" : "hero"}
                size="sm"
                className="w-full"
                onClick={() => handleEmergencyCall(service.phone)}
              >
                {service.action}
              </Button>
              <p className="text-sm text-muted-foreground mt-2 font-mono">{service.phone}</p>
            </Card>
          ))}
        </div>

        {/* Hospital Information */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <Card className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <MapPin className="w-8 h-8 text-primary" />
              <h2 className="text-2xl font-bold">HealthCare Pro Emergency Department</h2>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Address:</h3>
                <p className="text-muted-foreground">
                HNO:4-6-/12,Financial District, HYD 506365  <br />
                Telangana India
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Emergency Phone:</h3>
                <p className="text-muted-foreground font-mono">+91 98978 12344-EMERGENCY</p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Available Services:</h3>
                <ul className="text-muted-foreground space-y-1">
                  <li>• 24/7 Emergency Care</li>
                  <li>• Trauma Center Level II</li>
                  <li>• Cardiac Emergency Unit</li>
                  <li>• Pediatric Emergency Care</li>
                </ul>
              </div>
              <Button variant="outline" className="w-full">
                <MapPin className="w-4 h-4 mr-2" />
                Get Directions
              </Button>
            </div>
          </Card>

          <Card className="glass-card p-8">
            <div className="flex items-center gap-3 mb-6">
              <Clock className="w-8 h-8 text-primary" />
              <h2 className="text-2xl font-bold">Current Wait Times</h2>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="font-medium">Emergency Room</span>
                <span className="text-green-600 font-bold">15 min</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <span className="font-medium">Urgent Care</span>
                <span className="text-yellow-600 font-bold">25 min</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Trauma Bay</span>
                <span className="text-blue-600 font-bold">Immediate</span>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                * Wait times are estimates and may vary based on severity of cases
              </p>
            </div>
          </Card>
        </div>

        {/* Emergency Tips */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-8">Emergency Recognition & Response</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {emergencyTips.map((tip, index) => (
              <Card key={index} className="glass-card p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="w-6 h-6 text-red-600" />
                  <h3 className="text-xl font-bold">{tip.title}</h3>
                </div>
                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Symptoms:</h4>
                  <ul className="text-muted-foreground space-y-1">
                    {tip.symptoms.map((symptom, idx) => (
                      <li key={idx}>• {symptom}</li>
                    ))}
                  </ul>
                </div>
                <div className="p-3 bg-red-50 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-1">Action:</h4>
                  <p className="text-red-700">{tip.action}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <Card className="glass-card p-6 mt-12 border-yellow-200 bg-yellow-50/50">
          <h3 className="font-semibold text-yellow-800 mb-2">Important Disclaimer</h3>
          <p className="text-yellow-700 text-sm">
            This information is for educational purposes only and should not replace professional medical advice. 
            In case of a medical emergency, always call 911 or go to the nearest emergency room immediately. 
            Do not delay seeking professional medical help based on information found on this website.
          </p>
        </Card>
      </div>
    </div>
  );
}