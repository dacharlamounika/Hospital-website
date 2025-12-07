import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  MapPin, 
  Clock, 
  DollarSign, 
  Users, 
  Star, 
  Search,
  Upload,
  Briefcase,
  GraduationCap,
  Heart,
  Award
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const CareersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDepartment, setSelectedDepartment] = useState("all");
  const [selectedJobType, setSelectedJobType] = useState("all");
  const [applicationData, setApplicationData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    position: "",
    experience: "",
    coverLetter: "",
    resume: null as File | null
  });
  const { toast } = useToast();

  const departments = [
    { id: "all", name: "All Departments" },
    { id: "medical", name: "Medical Staff" },
    { id: "nursing", name: "Nursing" },
    { id: "administrative", name: "Administrative" },
    { id: "support", name: "Support Staff" },
    { id: "technical", name: "Technical" }
  ];

  const jobTypes = [
    { id: "all", name: "All Types" },
    { id: "full-time", name: "Full Time" },
    { id: "part-time", name: "Part Time" },
    { id: "contract", name: "Contract" },
    { id: "internship", name: "Internship" }
  ];

  const jobOpenings = [
    {
      id: 1,
      title: "Registered Nurse - ICU",
      department: "nursing",
      type: "full-time",
      location: "Main Campus",
      salary: "$65,000 - $85,000",
      experience: "2+ years ICU experience required",
      description: "Join our dedicated ICU team providing critical care to patients in our state-of-the-art intensive care unit.",
      requirements: ["RN License", "BLS Certification", "ACLS Preferred", "2+ years ICU experience"],
      benefits: ["Health Insurance", "401k Matching", "Paid Time Off", "Tuition Reimbursement"],
      posted: "2024-01-15",
      urgent: true
    },
    {
      id: 2,
      title: "Cardiologist",
      department: "medical",
      type: "full-time",
      location: "Cardiology Department",
      salary: "$300,000 - $450,000",
      experience: "Board certified cardiologist",
      description: "Seeking a board-certified cardiologist to join our growing cardiology practice.",
      requirements: ["MD Degree", "Board Certification", "State Medical License", "Fellowship Training"],
      benefits: ["Competitive Salary", "Medical Benefits", "Malpractice Coverage", "Research Opportunities"],
      posted: "2024-01-12",
      urgent: false
    },
    {
      id: 3,
      title: "Medical Technologist",
      department: "technical",
      type: "full-time",
      location: "Laboratory",
      salary: "$55,000 - $70,000",
      experience: "1+ years laboratory experience",
      description: "Perform complex laboratory tests and analyses to support patient diagnosis and treatment.",
      requirements: ["Bachelor's Degree", "MT Certification", "Laboratory Experience", "Attention to Detail"],
      benefits: ["Health Insurance", "Retirement Plan", "Professional Development", "Flexible Schedule"],
      posted: "2024-01-10",
      urgent: false
    },
    {
      id: 4,
      title: "Patient Services Representative",
      department: "administrative",
      type: "part-time",
      location: "Front Desk",
      salary: "$15 - $18/hour",
      experience: "Customer service experience preferred",
      description: "Provide excellent customer service to patients and families, handle scheduling and administrative tasks.",
      requirements: ["High School Diploma", "Customer Service Skills", "Computer Proficiency", "Communication Skills"],
      benefits: ["Flexible Hours", "Employee Discounts", "Training Provided", "Growth Opportunities"],
      posted: "2024-01-08",
      urgent: false
    },
    {
      id: 5,
      title: "Physical Therapist",
      department: "medical",
      type: "full-time",
      location: "Rehabilitation Center",
      salary: "$70,000 - $90,000",
      experience: "Licensed Physical Therapist",
      description: "Help patients recover mobility and manage pain through therapeutic interventions.",
      requirements: ["DPT Degree", "State License", "Clinical Experience", "Strong Communication"],
      benefits: ["Competitive Salary", "Health Benefits", "Continuing Education", "Team Environment"],
      posted: "2024-01-05",
      urgent: false
    },
    {
      id: 6,
      title: "Medical Intern",
      department: "medical",
      type: "internship",
      location: "Various Departments",
      salary: "Unpaid - Academic Credit",
      experience: "Medical student in good standing",
      description: "Gain hands-on experience in various medical departments under supervision of experienced physicians.",
      requirements: ["Medical Student", "Good Academic Standing", "Basic Medical Knowledge", "Professional Attitude"],
      benefits: ["Learning Experience", "Mentorship", "Networking", "Potential Job Offer"],
      posted: "2024-01-03",
      urgent: false
    }
  ];

  const benefits = [
    {
      icon: Heart,
      title: "Comprehensive Health Coverage",
      description: "Medical, dental, and vision insurance for you and your family"
    },
    {
      icon: DollarSign,
      title: "Competitive Compensation",
      description: "Market-competitive salaries with performance bonuses"
    },
    {
      icon: GraduationCap,
      title: "Professional Development",
      description: "Continuing education support and tuition reimbursement"
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description: "Flexible scheduling and generous paid time off"
    },
    {
      icon: Award,
      title: "Recognition Programs",
      description: "Employee recognition and career advancement opportunities"
    },
    {
      icon: Users,
      title: "Collaborative Environment",
      description: "Work with dedicated healthcare professionals in a team setting"
    }
  ];

  const filteredJobs = jobOpenings.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === "all" || job.department === selectedDepartment;
    const matchesType = selectedJobType === "all" || job.type === selectedJobType;
    return matchesSearch && matchesDepartment && matchesType;
  });

  const handleApplicationSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!applicationData.firstName || !applicationData.lastName || !applicationData.email || !applicationData.position) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Application Submitted",
      description: "Thank you for your interest! We'll review your application and contact you soon.",
    });

    // Reset form
    setApplicationData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      position: "",
      experience: "",
      coverLetter: "",
      resume: null
    });
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Join Our Healthcare Team
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Build a rewarding career in healthcare. Make a difference in patients' lives while growing professionally in a supportive environment.
          </p>
        </div>

        {/* Benefits Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center mb-8">Why Work With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <benefit.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                  <p className="text-muted-foreground">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Job Search and Filters */}
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-center mb-8">Current Openings</h2>
          
          <div className="bg-card p-6 rounded-lg mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input 
                  placeholder="Search positions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <select 
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>{dept.name}</option>
                ))}
              </select>
              
              <select 
                value={selectedJobType}
                onChange={(e) => setSelectedJobType(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background"
              >
                {jobTypes.map(type => (
                  <option key={type.id} value={type.id}>{type.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Job Listings */}
          <div className="space-y-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        {job.urgent && <Badge variant="destructive">Urgent</Badge>}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {job.type.charAt(0).toUpperCase() + job.type.slice(1).replace('-', ' ')}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign className="h-4 w-4" />
                          {job.salary}
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary">
                      {departments.find(d => d.id === job.department)?.name}
                    </Badge>
                  </div>

                  <p className="text-muted-foreground mb-4">{job.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <h4 className="font-semibold mb-2">Requirements:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {job.requirements.map((req, index) => (
                          <li key={index}>• {req}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Benefits:</h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        {job.benefits.map((benefit, index) => (
                          <li key={index}>• {benefit}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Posted: {job.posted}</span>
                    <Button 
                      variant="medical"
                      onClick={() => setApplicationData({...applicationData, position: job.title})}
                    >
                      <Briefcase className="h-4 w-4" />
                      Apply Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Application Form */}
        <section>
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Submit Your Application</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleApplicationSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input 
                      id="firstName"
                      value={applicationData.firstName}
                      onChange={(e) => setApplicationData({...applicationData, firstName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input 
                      id="lastName"
                      value={applicationData.lastName}
                      onChange={(e) => setApplicationData({...applicationData, lastName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input 
                      id="email"
                      type="email"
                      value={applicationData.email}
                      onChange={(e) => setApplicationData({...applicationData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input 
                      id="phone"
                      type="tel"
                      value={applicationData.phone}
                      onChange={(e) => setApplicationData({...applicationData, phone: e.target.value})}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="position">Position Applied For *</Label>
                  <select 
                    id="position"
                    value={applicationData.position}
                    onChange={(e) => setApplicationData({...applicationData, position: e.target.value})}
                    className="w-full px-3 py-2 border border-border rounded-md bg-background"
                    required
                  >
                    <option value="">Select a position</option>
                    {jobOpenings.map(job => (
                      <option key={job.id} value={job.title}>{job.title}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <Label htmlFor="experience">Years of Experience</Label>
                  <Input 
                    id="experience"
                    placeholder="e.g., 3 years"
                    value={applicationData.experience}
                    onChange={(e) => setApplicationData({...applicationData, experience: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="coverLetter">Cover Letter</Label>
                  <Textarea 
                    id="coverLetter"
                    placeholder="Tell us why you're interested in this position..."
                    value={applicationData.coverLetter}
                    onChange={(e) => setApplicationData({...applicationData, coverLetter: e.target.value})}
                    className="min-h-[120px]"
                  />
                </div>

                <div>
                  <Label htmlFor="resume">Resume/CV</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                    <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                    <p className="text-sm text-muted-foreground">
                      Click to upload or drag and drop your resume (PDF, DOC, DOCX)
                    </p>
                    <Input 
                      type="file"
                      accept=".pdf,.doc,.docx"
                      className="mt-2"
                      onChange={(e) => setApplicationData({...applicationData, resume: e.target.files?.[0] || null})}
                    />
                  </div>
                </div>

                <Button type="submit" variant="medical" size="lg" className="w-full">
                  Submit Application
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default CareersPage;