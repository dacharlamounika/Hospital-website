import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Star,
  Search,
  Calendar,
  Award,
  Users,
  Clock,
  MapPin,
  Phone,
  Filter
} from "lucide-react";
import { Link } from "react-router-dom";

const DoctorsPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");

  const doctors = [
    {
      id: 1,
      name: "Dr. Sarah Johnson",
      specialty: "Cardiologist",
      department: "cardiology",
      qualification: "MD, FACC",
      experience: "15+ Years",
      rating: 4.9,
      reviews: 156,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
      availability: "Mon-Fri: 9AM-5PM",
      languages: ["English", "Spanish"],
      specializations: ["Heart Surgery", "Interventional Cardiology", "Preventive Cardiology"],
      education: ["Harvard Medical School", "Johns Hopkins Residency"],
      featured: true
    },
    {
      id: 2,
      name: "Dr. Michael Chen",
      specialty: "Orthopedic Surgeon", 
      department: "orthopedics",
      qualification: "MD, MS Ortho",
      experience: "12+ Years",
      rating: 4.8,
      reviews: 203,
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
      availability: "Mon-Thu: 8AM-4PM",
      languages: ["English", "Mandarin"],
      specializations: ["Joint Replacement", "Sports Medicine", "Spine Surgery"],
      education: ["Stanford University", "Mayo Clinic Fellowship"],
      featured: true
    },
    {
      id: 3,
      name: "Dr. Emily Rodriguez",
      specialty: "Neurologist",
      department: "neurology", 
      qualification: "MD, PhD",
      experience: "18+ Years",
      rating: 4.9,
      reviews: 187,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF5K1DKhp2qo61vZXSwh_eKdwnJvA_xwF09Q&s",
      availability: "Tue-Sat: 10AM-6PM",
      languages: ["English", "Spanish", "Portuguese"],
      specializations: ["Brain Surgery", "Stroke Treatment", "Epilepsy"],
      education: ["Yale Medical School", "Mass General Residency"],
      featured: true
    },
    {
      id: 4,
      name: "Dr. David Kumar",
      specialty: "Pediatrician",
      department: "pediatrics",
      qualification: "MD, FAAP",
      experience: "10+ Years", 
      rating: 4.7,
      reviews: 142,
      image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face",
      availability: "Mon-Fri: 8AM-6PM",
      languages: ["English", "Hindi"],
      specializations: ["Newborn Care", "Childhood Development", "Vaccinations"],
      education: ["AIIMS Delhi", "Boston Children's Fellowship"],
      featured: false
    },
    {
      id: 5,
      name: "Dr. Jennifer Williams",
      specialty: "Emergency Medicine",
      department: "emergency",
      qualification: "MD, FACEP",
      experience: "14+ Years",
      rating: 4.8,
      reviews: 276,
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face",
      availability: "24/7 Emergency",
      languages: ["English"],
      specializations: ["Trauma Care", "Critical Care", "Emergency Surgery"],
      education: ["UCLA Medical School", "UCSF Emergency Medicine"],
      featured: true
    },
    {
      id: 6,
      name: "Dr. Robert Thompson",
      specialty: "Internal Medicine",
      department: "internal",
      qualification: "MD, FACP",
      experience: "20+ Years",
      rating: 4.6,
      reviews: 198,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhXmzag6Kz5Swzy4-vGfVmdiHcKYu8VRDgnA&s",
      availability: "Mon-Fri: 9AM-5PM",
      languages: ["English"],
      specializations: ["Diabetes Care", "Hypertension", "Preventive Medicine"],
      education: ["University of Pennsylvania", "Cleveland Clinic"],
      featured: false
    },
    {
      id: 7,
      name: "Dr. Lisa Park",
      specialty: "Ophthalmologist",
      department: "ophthalmology",
      qualification: "MD, MS",
      experience: "11+ Years",
      rating: 4.7,
      reviews: 134,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyiptYjFMI0ieFpplKE3EAvs8pk1RwJ8yrYA&s",
      availability: "Mon-Wed-Fri: 9AM-4PM",
      languages: ["English", "Korean"],
      specializations: ["Cataract Surgery", "Retinal Disease", "LASIK"],
      education: ["Duke University", "Wills Eye Hospital"],
      featured: false
    },
    {
      id: 8,
      name: "Dr. Ahmed Hassan",
      specialty: "ENT Specialist",
      department: "ent",
      qualification: "MD, DLO",
      experience: "13+ Years",
      rating: 4.5,
      reviews: 167,
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSj_b6EZrwzZDLD0GJ-2SfaNQHJnL493CC4UA&s",
      availability: "Tue-Thu-Sat: 10AM-5PM",
      languages: ["English", "Arabic"],
      specializations: ["Sinus Surgery", "Hearing Loss", "Voice Disorders"],
      education: ["Cairo University", "Royal College London"],
      featured: false
    }
  ];

  const departments = [
    { value: "all", label: "All Departments" },
    { value: "cardiology", label: "Cardiology" },
    { value: "neurology", label: "Neurology" },
    { value: "orthopedics", label: "Orthopedics" },
    { value: "pediatrics", label: "Pediatrics" },
    { value: "emergency", label: "Emergency Medicine" },
    { value: "internal", label: "Internal Medicine" },
    { value: "ophthalmology", label: "Ophthalmology" },
    { value: "ent", label: "ENT" }
  ];

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || doctor.department === selectedDepartment;
    return matchesSearch && matchesDepartment;
  });

  const featuredDoctors = doctors.filter(doctor => doctor.featured);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-light/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Meet Our Expert Doctors
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Our team of highly qualified medical professionals is dedicated to providing exceptional healthcare services.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Expert Doctors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">14</div>
                <div className="text-sm text-muted-foreground">Specialties</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">4.8</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Availability</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-card border-b">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1 max-w-2xl">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctors by name or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
                <SelectTrigger className="w-full sm:w-64">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue placeholder="Filter by department" />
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
            <div className="text-sm text-muted-foreground">
              Showing {filteredDoctors.length} doctors
            </div>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      {selectedDepartment === "all" && searchTerm === "" && (
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Featured Doctors
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Meet our highly acclaimed medical specialists
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredDoctors.map((doctor) => (
                <Card key={doctor.id} className="group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-2 border-primary/10">
                  <CardContent className="p-6">
                    <div className="text-center">
                      <Badge variant="default" className="mb-4">Featured</Badge>
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                        <img 
                          src={doctor.image} 
                          alt={doctor.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                        />
                      </div>
                      <h3 className="text-xl font-bold mb-1 text-foreground">{doctor.name}</h3>
                      <p className="text-primary font-medium mb-1">{doctor.specialty}</p>
                      <p className="text-sm text-muted-foreground mb-3">{doctor.qualification}</p>
                      
                      <div className="flex items-center justify-center gap-2 mb-4">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm font-medium">{doctor.rating}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">({doctor.reviews} reviews)</span>
                      </div>
                      
                      <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                        <div className="flex items-center justify-center gap-1">
                          <Award className="h-4 w-4" />
                          <span>{doctor.experience}</span>
                        </div>
                        <div className="flex items-center justify-center gap-1">
                          <Clock className="h-4 w-4" />
                          <span>{doctor.availability}</span>
                        </div>
                      </div>
                      
                      <Link to="/book-appointment">
                        <Button variant="medical" className="w-full">
                          <Calendar className="h-4 w-4" />
                          Book Appointment
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Doctors */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              {selectedDepartment === "all" && searchTerm === "" ? "All Doctors" : "Search Results"}
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find the right doctor for your healthcare needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.map((doctor) => (
              <Card key={doctor.id} className="group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full overflow-hidden">
                      <img 
                        src={doctor.image} 
                        alt={doctor.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform"
                      />
                    </div>
                    <h3 className="text-lg font-semibold mb-1 text-foreground">{doctor.name}</h3>
                    <p className="text-primary font-medium mb-1">{doctor.specialty}</p>
                    <p className="text-xs text-muted-foreground mb-3">{doctor.qualification}</p>
                    
                    <div className="flex items-center justify-center gap-1 mb-3">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-medium">{doctor.rating}</span>
                      <span className="text-xs text-muted-foreground">({doctor.reviews})</span>
                    </div>
                    
                    <div className="space-y-1 mb-4 text-xs text-muted-foreground">
                      <div className="flex items-center justify-center gap-1">
                        <Award className="h-3 w-3" />
                        <span>{doctor.experience}</span>
                      </div>
                      {doctor.featured && (
                        <Badge variant="default" className="text-xs">Featured</Badge>
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Link to="/book-appointment">
                        <Button variant="medical" size="sm" className="w-full">
                          Book Appointment
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm" className="w-full text-xs">
                        View Profile
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {filteredDoctors.length === 0 && (
            <div className="text-center py-12">
              <Users className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-foreground mb-2">No doctors found</h3>
              <p className="text-muted-foreground">Try adjusting your search criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-light text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Schedule Your Appointment?
          </h2>
          <p className="text-xl mb-8 opacity-95 max-w-2xl mx-auto">
            Our expert doctors are here to provide you with the best possible care. Book your appointment today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/book-appointment">
              <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                <Calendar className="h-5 w-5" />
                Book Appointment
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" size="lg" className="bg-white/20 border-white/30 text-white hover:bg-white/30">
                <Phone className="h-5 w-5" />
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default DoctorsPage;