import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageSquare,
  Send,
  CheckCircle,
  AlertTriangle,
  Navigation,
  Car,
  Bus,
  Plane
} from "lucide-react";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate required fields
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message Sent Successfully!",
        description: "We'll get back to you within 24 hours.",
        variant: "default",
      });
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
    }, 2000);
  };

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone Numbers",
      details: [
        { label: "Main Hospital", value: "+1-234-567-8900" },
        { label: "Emergency", value: "+1-234-567-8911", urgent: true },
        { label: "Appointments", value: "+1-234-567-8902" }
      ]
    },
    {
      icon: Mail,
      title: "Email Addresses",
      details: [
        { label: "General Inquiries", value: "info@lifecarehospital.com" },
        { label: "Appointments", value: "appointments@lifecarehospital.com" },
        { label: "Patient Services", value: "patients@lifecarehospital.com" }
      ]
    },
    {
      icon: MapPin,
      title: "Hospital Address",
      details: [
        { label: "Address", value: "123 Medical Center Boulevard" },
        { label: "City", value: "Healthcare City, HC 12345" },
        { label: "Country", value: "United States" }
      ]
    },
    {
      icon: Clock,
      title: "Operating Hours",
      details: [
        { label: "Monday - Friday", value: "6:00 AM - 10:00 PM" },
        { label: "Saturday - Sunday", value: "8:00 AM - 8:00 PM" },
        { label: "Emergency", value: "24/7 Available", urgent: true }
      ]
    }
  ];

  const directions = [
    {
      icon: Car,
      title: "By Car",
      description: "Free parking available. Take exit 15 from Highway 101, follow Medical Center signs."
    },
    {
      icon: Bus,
      title: "Public Transport",
      description: "Bus routes 45, 67, and 89 stop directly at the hospital. Metro Blue Line - Medical Center Station."
    },
    {
      icon: Plane,
      title: "From Airport",
      description: "25 minutes by taxi or rideshare. Airport shuttle service available every hour."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-light/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Contact Lifecare Hospital
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              We're here to help you with any questions or concerns. Reach out to us anytime.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Emergency Care</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">&lt;24h</div>
                <div className="text-sm text-muted-foreground">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Patient Satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="py-8 bg-emergency text-emergency-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center md:text-left">
            <AlertTriangle className="h-8 w-8 animate-pulse" />
            <div>
              <h3 className="text-xl font-bold">Medical Emergency?</h3>
              <p className="text-sm opacity-95">Call immediately or visit our emergency department</p>
            </div>
            <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
              <Phone className="h-5 w-5" />
              +1-234-567-8911
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Get in Touch</h2>
                <p className="text-lg text-muted-foreground">
                  Our patient services team is available to assist you with appointments, 
                  medical records, billing questions, and general inquiries.
                </p>
              </div>

              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center flex-shrink-0">
                          <info.icon className="h-6 w-6 text-primary-foreground" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-3">{info.title}</h3>
                          <div className="space-y-2">
                            {info.details.map((detail, detailIndex) => (
                              <div key={detailIndex} className="flex justify-between items-center">
                                <span className="text-sm text-muted-foreground">{detail.label}:</span>
                                <span className={`text-sm font-medium ${
                                  detail.urgent ? 'text-emergency font-bold' : 'text-foreground'
                                }`}>
                                  {detail.value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="h-6 w-6 text-primary" />
                    Send us a Message
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Full Name *</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="email">Email Address *</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="Enter your email address"
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        placeholder="What is this regarding?"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Please describe your inquiry or concern..."
                        rows={5}
                        required
                      />
                    </div>
                    
                    <Button
                      type="submit"
                      variant="medical"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full"
                    >
                      {isSubmitting ? (
                        <>
                          <MessageSquare className="h-5 w-5 animate-pulse" />
                          Sending Message...
                        </>
                      ) : (
                        <>
                          <Send className="h-5 w-5" />
                          Send Message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map & Directions */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find Us & Directions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Located in the heart of Healthcare City with easy access and ample parking
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map */}
            <div>
              <Card>
                <CardContent className="p-0">
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-primary-light/20 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                      <h3 className="text-xl font-semibold text-foreground mb-2">Interactive Map</h3>
                      <p className="text-muted-foreground mb-4">
                        123 Medical Center Boulevard<br />
                        Healthcare City, HC 12345
                      </p>
                      <Button variant="medical">
                        <Navigation className="h-4 w-4" />
                        Get Directions
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Directions */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-foreground">How to Get Here</h3>
              {directions.map((direction, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center flex-shrink-0">
                        <direction.icon className="h-6 w-6 text-primary-foreground" />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-2">{direction.title}</h4>
                        <p className="text-muted-foreground">{direction.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {/* Parking Info */}
              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center flex-shrink-0">
                      <Car className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-2">Parking Information</h4>
                      <ul className="text-muted-foreground space-y-1">
                        <li>• Free parking available for patients and visitors</li>
                        <li>• Covered parking garage with 500+ spaces</li>
                        <li>• Accessible parking near main entrance</li>
                        <li>• Valet service available for patients with mobility issues</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Quick answers to common questions about our services and facilities
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  What insurance plans do you accept?
                </h3>
                <p className="text-muted-foreground">
                  We accept most major insurance plans including Medicare, Medicaid, Blue Cross Blue Shield, 
                  Aetna, UnitedHealth, and many others. Please call to verify your specific plan.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  How do I schedule an appointment?
                </h3>
                <p className="text-muted-foreground">
                  You can schedule appointments online through our booking system, call our appointment line 
                  at +1-234-567-8902, or visit our registration desk in person.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  What should I bring to my appointment?
                </h3>
                <p className="text-muted-foreground">
                  Please bring a valid photo ID, insurance card, list of current medications, 
                  and any relevant medical records from other healthcare providers.
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-3">
                  Do you offer telemedicine services?
                </h3>
                <p className="text-muted-foreground">
                  Yes, we offer virtual consultations for many non-emergency conditions. 
                  Ask about telemedicine options when scheduling your appointment.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;