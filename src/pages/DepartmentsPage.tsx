import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Heart,
  Brain,
  Bone,
  Baby,
  Eye,
  Ear,
  Zap,
  Scissors,
  Stethoscope,
  Shield,
  Activity,
  Microscope,
  Pill,
  UserCheck,
  ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";

const DepartmentsPage = () => {
  const departments = [
    {
      icon: Heart,
      title: "Cardiology",
      description: "Comprehensive heart and cardiovascular care with advanced diagnostic and treatment options.",
      services: ["Cardiac Catheterization", "Echocardiography", "Stress Testing", "Heart Surgery"],
      doctors: 8,
      featured: true
    },
    {
      icon: Brain,
      title: "Neurology",
      description: "Expert neurological care for brain, spine, and nervous system disorders.",
      services: ["Brain Surgery", "Stroke Treatment", "Epilepsy Care", "Neuroimaging"],
      doctors: 6,
      featured: true
    },
    {
      icon: Bone,
      title: "Orthopedics",
      description: "Advanced treatment for bone, joint, and musculoskeletal conditions.",
      services: ["Joint Replacement", "Sports Medicine", "Spine Surgery", "Trauma Care"],
      doctors: 10,
      featured: true
    },
    {
      icon: Baby,
      title: "Pediatrics",
      description: "Specialized healthcare services for children from infancy through adolescence.",
      services: ["Newborn Care", "Vaccination", "Growth Monitoring", "Pediatric Surgery"],
      doctors: 7,
      featured: false
    },
    {
      icon: Shield,
      title: "Emergency Medicine",
      description: "24/7 emergency care with advanced life support and trauma services.",
      services: ["Trauma Care", "Critical Care", "Ambulance Service", "Emergency Surgery"],
      doctors: 12,
      featured: true
    },
    {
      icon: Stethoscope,
      title: "Internal Medicine",
      description: "Comprehensive primary care and management of adult medical conditions.",
      services: ["Health Checkups", "Chronic Disease Management", "Preventive Care", "Consultations"],
      doctors: 9,
      featured: false
    },
    {
      icon: Eye,
      title: "Ophthalmology",
      description: "Complete eye care services from routine exams to complex eye surgeries.",
      services: ["Cataract Surgery", "Retinal Treatment", "Glaucoma Care", "LASIK"],
      doctors: 5,
      featured: false
    },
    {
      icon: Ear,
      title: "ENT (Otolaryngology)",
      description: "Treatment of ear, nose, throat, and related head and neck disorders.",
      services: ["Hearing Tests", "Sinus Surgery", "Throat Surgery", "Voice Disorders"],
      doctors: 4,
      featured: false
    },
    {
      icon: Scissors,
      title: "General Surgery",
      description: "Wide range of surgical procedures using minimally invasive techniques.",
      services: ["Laparoscopic Surgery", "Hernia Repair", "Gallbladder Surgery", "Appendectomy"],
      doctors: 8,
      featured: false
    },
    {
      icon: Activity,
      title: "Radiology",
      description: "Advanced imaging services for accurate diagnosis and treatment planning.",
      services: ["MRI", "CT Scan", "Ultrasound", "X-Ray"],
      doctors: 6,
      featured: false
    },
    {
      icon: Microscope,
      title: "Pathology",
      description: "Comprehensive laboratory services for accurate disease diagnosis.",
      services: ["Blood Tests", "Tissue Analysis", "Microbiology", "Histopathology"],
      doctors: 4,
      featured: false
    },
    {
      icon: Pill,
      title: "Pharmacy",
      description: "Full-service pharmacy with medication counseling and drug information.",
      services: ["Prescription Filling", "Drug Counseling", "Clinical Pharmacy", "IV Preparations"],
      doctors: 3,
      featured: false
    },
    {
      icon: UserCheck,
      title: "Dermatology",
      description: "Complete skin care services for medical and cosmetic conditions.",
      services: ["Skin Cancer Screening", "Acne Treatment", "Cosmetic Procedures", "Allergy Testing"],
      doctors: 3,
      featured: false
    },
    {
      icon: Zap,
      title: "Oncology",
      description: "Comprehensive cancer care with advanced treatment options.",
      services: ["Chemotherapy", "Radiation Therapy", "Cancer Surgery", "Palliative Care"],
      doctors: 5,
      featured: true
    }
  ];

  const featuredDepartments = departments.filter(dept => dept.featured);
  const allDepartments = departments;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-light/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Our Medical Departments
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Comprehensive healthcare services across multiple specialties with expert medical professionals and advanced technology.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-lg mx-auto">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">14</div>
                <div className="text-sm text-muted-foreground">Departments</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Specialists</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Emergency Care</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Departments */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Featured Departments
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our flagship medical departments offering world-class care
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredDepartments.map((department, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary/10">
                <CardHeader className="text-center pb-4">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                    <department.icon className="h-10 w-10 text-primary-foreground" />
                  </div>
                  <Badge variant="default" className="w-fit mx-auto mb-2">Featured</Badge>
                  <CardTitle className="text-xl text-foreground">{department.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground mb-4 text-center">{department.description}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-sm text-foreground mb-2">Key Services:</h4>
                    <div className="flex flex-wrap gap-1">
                      {department.services.map((service, serviceIndex) => (
                        <Badge key={serviceIndex} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="text-sm text-muted-foreground">
                      {department.doctors} Specialists
                    </div>
                    <Link to="/book-appointment">
                      <Button variant="medical" size="sm">
                        Book Appointment
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* All Departments */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              All Medical Departments
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete range of medical services for comprehensive healthcare
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {allDepartments.map((department, index) => (
              <Card key={index} className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <department.icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-foreground">{department.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{department.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-muted-foreground">
                        {department.doctors} Doctors
                      </div>
                      {department.featured && (
                        <Badge variant="default" className="text-xs">Featured</Badge>
                      )}
                    </div>
                    
                    <Link to="/doctors" className="block mt-4">
                      <Button variant="outline" size="sm" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                        View Doctors
                      </Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Need Medical Assistance?
          </h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Our expert medical team is ready to provide you with the best possible care. Book an appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-appointment">
              <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                Book Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DepartmentsPage;