import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  MapPin,
  FileText,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const BookAppointmentPage = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    address: "",
    department: "",
    doctor: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    insuranceProvider: "",
    previousPatient: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const departments = [
    { value: "cardiology", label: "Cardiology" },
    { value: "neurology", label: "Neurology" },
    { value: "orthopedics", label: "Orthopedics" },
    { value: "pediatrics", label: "Pediatrics" },
    { value: "emergency", label: "Emergency Medicine" },
    { value: "internal", label: "Internal Medicine" },
    { value: "ophthalmology", label: "Ophthalmology" },
    { value: "ent", label: "ENT" },
    { value: "general", label: "General Consultation" }
  ];

  const doctors = {
    cardiology: [
      { value: "dr-sarah-johnson", label: "Dr. Sarah Johnson" },
      { value: "dr-michael-brown", label: "Dr. Michael Brown" }
    ],
    neurology: [
      { value: "dr-emily-rodriguez", label: "Dr. Emily Rodriguez" },
      { value: "dr-james-wilson", label: "Dr. James Wilson" }
    ],
    orthopedics: [
      { value: "dr-michael-chen", label: "Dr. Michael Chen" },
      { value: "dr-lisa-martinez", label: "Dr. Lisa Martinez" }
    ],
    pediatrics: [
      { value: "dr-david-kumar", label: "Dr. David Kumar" },
      { value: "dr-anna-smith", label: "Dr. Anna Smith" }
    ],
    emergency: [
      { value: "dr-jennifer-williams", label: "Dr. Jennifer Williams" },
      { value: "dr-robert-davis", label: "Dr. Robert Davis" }
    ],
    internal: [
      { value: "dr-robert-thompson", label: "Dr. Robert Thompson" },
      { value: "dr-maria-garcia", label: "Dr. Maria Garcia" }
    ],
    ophthalmology: [
      { value: "dr-lisa-park", label: "Dr. Lisa Park" },
      { value: "dr-ahmed-hassan", label: "Dr. Ahmed Hassan" }
    ],
    ent: [
      { value: "dr-ahmed-hassan", label: "Dr. Ahmed Hassan" },
      { value: "dr-jennifer-lee", label: "Dr. Jennifer Lee" }
    ],
    general: [
      { value: "dr-general-1", label: "Dr. John Anderson" },
      { value: "dr-general-2", label: "Dr. Sarah Davis" }
    ]
  };

  const timeSlots = [
    "09:00 AM", "09:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM"
  ];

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
    const requiredFields = ['firstName', 'lastName', 'email', 'phone', 'department', 'appointmentDate', 'appointmentTime'];
    const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);

    if (missingFields.length > 0) {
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
      setIsSubmitted(true);
      toast({
        title: "Appointment Booked Successfully!",
        description: "We'll send you a confirmation email shortly.",
        variant: "default",
      });
    }, 2000);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-success-bg to-primary/5 flex items-center justify-center">
        <div className="container mx-auto px-4">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8 text-center">
              <div className="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-success-foreground" />
              </div>
              <h1 className="text-3xl font-bold text-foreground mb-4">
                Appointment Booked Successfully!
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Your appointment has been scheduled. We'll send you a confirmation email with all the details.
              </p>
              
              <div className="bg-muted/30 rounded-lg p-6 mb-6 text-left">
                <h3 className="font-semibold text-foreground mb-4">Appointment Details:</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Patient:</span>
                    <span className="font-medium">{formData.firstName} {formData.lastName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Department:</span>
                    <span className="font-medium">{departments.find(d => d.value === formData.department)?.label}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Doctor:</span>
                    <span className="font-medium">{formData.doctor ? doctors[formData.department as keyof typeof doctors]?.find(d => d.value === formData.doctor)?.label : "To be assigned"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Date & Time:</span>
                    <span className="font-medium">{formData.appointmentDate} at {formData.appointmentTime}</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <Button variant="medical" size="lg" onClick={() => window.location.href = "/"}>
                  Return to Homepage
                </Button>
                <p className="text-sm text-muted-foreground">
                  Need to make changes? Call us at +1-234-567-8900
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-muted/30">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Book Your Appointment
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Schedule a consultation with our expert medical professionals. We're here to provide you with the best healthcare services.
          </p>
        </div>

        {/* Appointment Form */}
        <div className="max-w-4xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-6 w-6 text-primary" />
                Appointment Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <User className="h-5 w-5 text-primary" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => handleInputChange('firstName', e.target.value)}
                        placeholder="Enter your first name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => handleInputChange('lastName', e.target.value)}
                        placeholder="Enter your last name"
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
                        placeholder="Enter your email"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        placeholder="Enter your phone number"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="dateOfBirth">Date of Birth</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <Select value={formData.gender} onValueChange={(value) => handleInputChange('gender', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Appointment Details */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary" />
                    Appointment Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="department">Department *</Label>
                      <Select value={formData.department} onValueChange={(value) => handleInputChange('department', value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept.value} value={dept.value}>
                              {dept.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="doctor">Preferred Doctor (Optional)</Label>
                      <Select 
                        value={formData.doctor} 
                        onValueChange={(value) => handleInputChange('doctor', value)}
                        disabled={!formData.department}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select doctor" />
                        </SelectTrigger>
                        <SelectContent>
                          {formData.department && doctors[formData.department as keyof typeof doctors]?.map((doctor) => (
                            <SelectItem key={doctor.value} value={doctor.value}>
                              {doctor.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="appointmentDate">Preferred Date *</Label>
                      <Input
                        id="appointmentDate"
                        type="date"
                        value={formData.appointmentDate}
                        onChange={(e) => handleInputChange('appointmentDate', e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="appointmentTime">Preferred Time *</Label>
                      <Select value={formData.appointmentTime} onValueChange={(value) => handleInputChange('appointmentTime', value)} required>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              {time}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-primary" />
                    Additional Information
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="reason">Reason for Visit</Label>
                      <Textarea
                        id="reason"
                        value={formData.reason}
                        onChange={(e) => handleInputChange('reason', e.target.value)}
                        placeholder="Please describe your symptoms or reason for the appointment"
                        rows={3}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                        <Input
                          id="insuranceProvider"
                          value={formData.insuranceProvider}
                          onChange={(e) => handleInputChange('insuranceProvider', e.target.value)}
                          placeholder="Enter your insurance provider"
                        />
                      </div>
                      <div>
                        <Label htmlFor="previousPatient">Are you a previous patient?</Label>
                        <Select value={formData.previousPatient} onValueChange={(value) => handleInputChange('previousPatient', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Select option" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="yes">Yes</SelectItem>
                            <SelectItem value="no">No</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="address">Address</Label>
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        placeholder="Enter your full address"
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                {/* Important Notice */}
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Important Notice</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Please arrive 15 minutes before your appointment time</li>
                        <li>• Bring a valid ID and insurance card</li>
                        <li>• You will receive a confirmation email within 24 hours</li>
                        <li>• For emergencies, please call +1-234-567-8911 or visit our emergency department</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    type="submit"
                    variant="medical"
                    size="lg"
                    disabled={isSubmitting}
                    className="px-8"
                  >
                    {isSubmitting ? (
                      <>
                        <Clock className="h-5 w-5 animate-spin" />
                        Booking Appointment...
                      </>
                    ) : (
                      <>
                        <Calendar className="h-5 w-5" />
                        Book Appointment
                      </>
                    )}
                  </Button>
                  <Button type="button" variant="outline" size="lg" className="px-8">
                    <Phone className="h-5 w-5" />
                    Call to Book: +1-234-567-8900
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookAppointmentPage;