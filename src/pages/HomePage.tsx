import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Brain,
  Bone,
  Baby,
  Shield,
  Stethoscope,
  Calendar,
  Phone,
  Star,
  ArrowRight,
  Clock,
  Award,
  Users,
  Activity
} from "lucide-react";
import hospitalHero from "@/assets/hospital-hero.jpg";
import InsuranceSection from "@/components/InsuranceSection";
import AISymptomChecker from "@/components/AISymptomChecker";
import HealthKnowledgeHub from "@/components/HealthKnowledgeHub";

const HomePage = () => {
  const services = [
    {
      icon: Heart,
      title: "Cardiology",
      description: "Advanced heart care with state-of-the-art technology"
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Comprehensive bone and joint treatment"
    },
    {
      icon: Brain,
      title: "Neurology",
      description: "Expert neurological care and brain surgery"
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Specialized healthcare for children and infants"
    },
    {
      icon: Shield,
      title: "Emergency",
      description: "24/7 emergency medical services"
    },
    {
      icon: Stethoscope,
      title: "General Medicine",
      description: "Comprehensive healthcare for all ages"
    }
  ];

  const doctors = [
    {
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      experience: "15+ Years",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      rating: 4.9
    },
    {
      name: "Dr. Michael Chen",
      specialty: "Orthopedic Surgeon",
      experience: "12+ Years", 
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
      rating: 4.8
    },
    {
      name: "Dr. Emily Rodriguez",
      specialty: "Neurologist",
      experience: "18+ Years",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF5K1DKhp2qo61vZXSwh_eKdwnJvA_xwF09Q&s",
      rating: 4.9
    },
    {
      name: "Dr. David Kumar",
      specialty: "Pediatrician",
      experience: "10+ Years",
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&h=300&fit=crop&crop=face",
      rating: 4.7
    }
  ];

  const testimonials = [
    {
      name: "Jennifer Williams",
      text: "The care I received at Lifecare was exceptional. The staff was professional and caring throughout my treatment.",
      rating: 5,
      treatment: "Cardiac Surgery"
    },
    {
      name: "Robert Miller", 
      text: "Outstanding service and world-class medical facilities. I felt confident in the hands of their expert team.",
      rating: 5,
      treatment: "Orthopedic Surgery"
    },
    {
      name: "Maria Garcia",
      text: "The pediatric team was amazing with my daughter. They made her feel comfortable during a difficult time.",
      rating: 5,
      treatment: "Pediatric Care"
    }
  ];

  const stats = [
    { number: "25+", label: "Years of Service", icon: Award },
    { number: "50+", label: "Expert Doctors", icon: Users },
    { number: "10k+", label: "Happy Patients", icon: Heart },
    { number: "24/7", label: "Emergency Care", icon: Activity }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${hospitalHero})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60"></div>
        </div>
        
        <div className="relative z-10 container mx-auto px-4 text-center text-primary-foreground">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Your Health is Our
            <span className="block text-white">Priority</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-95">
            Providing world-class healthcare services with compassion, excellence, and cutting-edge medical technology
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-appointment">
              <Button variant="medical" size="lg" className="text-lg px-8 py-4">
                <Calendar className="h-5 w-5" />
                Book Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="text-lg px-8 py-4 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20">
                <Phone className="h-5 w-5" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-3xl font-bold text-primary mb-2">{stat.number}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Medical Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive healthcare services delivered by expert medical professionals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <service.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Link to="/departments">
                    <Button variant="outline" size="sm" className="group-hover:bg-primary group-hover:text-primary-foreground">
                      Learn More
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Expert Doctors
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our team of experienced healthcare professionals is dedicated to providing you with the best medical care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {doctors.map((doctor, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6 text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                    />
                  </div>
                  <h3 className="text-lg font-semibold mb-1 text-foreground">{doctor.name}</h3>
                  <p className="text-primary font-medium mb-1">{doctor.specialty}</p>
                  <p className="text-sm text-muted-foreground mb-3">{doctor.experience}</p>
                  <div className="flex items-center justify-center gap-1 mb-4">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-medium">{doctor.rating}</span>
                  </div>
                  <Link to="/book-appointment">
                    <Button variant="medical" size="sm" className="w-full">
                      Book Appointment
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link to="/doctors">
              <Button variant="outline" size="lg">
                View All Doctors
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Patient Testimonials */}
      <section className="py-16 bg-gradient-to-br from-primary/5 to-primary-light/5">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Patients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real stories from patients who have experienced our care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div className="border-t pt-4">
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <Badge variant="secondary" className="mt-1">{testimonial.treatment}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* New Enhanced Sections */}
      <InsuranceSection />
      <AISymptomChecker />
      <HealthKnowledgeHub />

      {/* Emergency Contact Banner */}
      <section className="py-12 bg-emergency text-emergency-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Medical Emergency? We're Here 24/7
            </h2>
            <p className="text-lg mb-6 opacity-95">
              Our emergency department is equipped with advanced life-support systems and staffed by experienced emergency physicians
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex items-center gap-2 text-xl font-bold">
                <Phone className="h-6 w-6" />
                Emergency: +1-234-567-8911
              </div>
              <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                <Clock className="h-5 w-5" />
                View Emergency Services
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;