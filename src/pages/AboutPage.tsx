import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Award,
  Heart,
  Users,
  Target,
  Shield,
  Star,
  CheckCircle,
  Calendar
} from "lucide-react";

const AboutPage = () => {
  const achievements = [
    { year: "1995", title: "Hospital Founded", description: "Established as a leading healthcare provider" },
    { year: "2005", title: "JCI Accreditation", description: "Received international quality certification" },
    { year: "2015", title: "Advanced Technology", description: "Introduced state-of-the-art medical equipment" },
    { year: "2020", title: "Telemedicine Launch", description: "Pioneered remote healthcare services" },
    { year: "2024", title: "Excellence Award", description: "Recognized for outstanding patient care" }
  ];

  const certifications = [
    { name: "Joint Commission International (JCI)", icon: Shield },
    { name: "ISO 9001:2015 Quality Management", icon: Award },
    { name: "NABH Accreditation", icon: Star },
    { name: "Green Healthcare Certification", icon: CheckCircle }
  ];

  const values = [
    {
      icon: Heart,
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and dignity"
    },
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for the highest standards in medical care and service"
    },
    {
      icon: Users,
      title: "Patient-Centered",
      description: "Our patients are at the center of everything we do"
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "We maintain the highest safety standards in all our practices"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-primary-light/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              About Lifecare Multi-Speciality Hospital
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Dedicated to providing exceptional healthcare services with compassion, innovation, and excellence since 1995.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">25+</div>
                <div className="text-sm text-muted-foreground">Years of Service</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">Expert Doctors</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">15</div>
                <div className="text-sm text-muted-foreground">Departments</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">10k+</div>
                <div className="text-sm text-muted-foreground">Happy Patients</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mb-6">
                  <Target className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Mission</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To provide comprehensive, compassionate, and high-quality healthcare services that improve the health and well-being of our community. We are committed to delivering patient-centered care using advanced medical technology and evidence-based practices.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-light to-primary rounded-full flex items-center justify-center mb-6">
                  <Heart className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-4">Our Vision</h2>
                <p className="text-muted-foreground leading-relaxed">
                  To be the leading multi-speciality hospital in the region, recognized for excellence in medical care, innovation in treatment, and dedication to improving the health outcomes of every patient we serve.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide our commitment to exceptional healthcare
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Message */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                  <div className="lg:col-span-1">
                    <div className="w-48 h-48 mx-auto rounded-full overflow-hidden">
                      <img 
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlcQa9X-H2xeyv5cybk3baV7xMB5PsCy7KuQ&s" 
                        alt="Dr. Robert Anderson, CEO"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold text-foreground mb-4">Message from Our CEO</h2>
                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      "At Lifecare Multi-Speciality Hospital, we believe that healthcare is not just about treating illness, but about promoting wellness and enhancing the quality of life for our patients and their families."
                    </p>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      "Our dedicated team of healthcare professionals works tirelessly to provide personalized, evidence-based care using the latest medical technologies and best practices. We are committed to continuous improvement and innovation in everything we do."
                    </p>
                    <div>
                      <p className="font-semibold text-foreground">Dr. Robert Anderson, MD</p>
                      <p className="text-primary">Chief Executive Officer</p>
                      <p className="text-sm text-muted-foreground">25+ Years in Healthcare Leadership</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Journey of Excellence
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Key milestones in our commitment to providing exceptional healthcare
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-center gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center">
                      <Calendar className="h-8 w-8 text-primary-foreground" />
                    </div>
                  </div>
                  <Card className="flex-1">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4 mb-2">
                        <Badge variant="default" className="text-sm">{achievement.year}</Badge>
                        <h3 className="text-xl font-semibold text-foreground">{achievement.title}</h3>
                      </div>
                      <p className="text-muted-foreground">{achievement.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Accreditations */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Accreditations & Certifications
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our commitment to quality is recognized by leading healthcare organizations
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary-light rounded-full flex items-center justify-center mx-auto mb-4">
                    <cert.icon className="h-8 w-8 text-primary-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground">{cert.name}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;