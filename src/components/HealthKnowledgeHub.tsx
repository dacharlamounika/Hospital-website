import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  BookOpen, 
  Search, 
  Calendar, 
  User, 
  Heart, 
  Brain, 
  Shield, 
  Baby,
  ArrowRight,
  Clock
} from "lucide-react";

const HealthKnowledgeHub = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Topics", icon: BookOpen },
    { id: "cardiology", name: "Heart Health", icon: Heart },
    { id: "neurology", name: "Brain Health", icon: Brain },
    { id: "pediatrics", name: "Child Care", icon: Baby },
    { id: "prevention", name: "Prevention", icon: Shield }
  ];

  const articles = [
    {
      id: 1,
      title: "10 Heart-Healthy Foods to Include in Your Diet",
      excerpt: "Discover the best foods for cardiovascular health and learn how to incorporate them into your daily meals.",
      description: "Maintaining optimal heart health requires a balanced diet rich in specific nutrients that support cardiovascular function. In this comprehensive guide, we explore 10 essential food groups that form the foundation of a heart-healthy eating plan. Fatty fish like salmon and mackerel provide omega-3 fatty acids that reduce inflammation and lower triglyceride levels. Nuts and seeds offer healthy monounsaturated fats, fiber, and plant sterols that help manage cholesterol. Whole grains like oats and quinoa contain soluble fiber that binds to cholesterol in the digestive system, preventing its absorption. Dark leafy greens are packed with vitamin K, which helps protect arteries and promote proper blood clotting. Berries and citrus fruits provide powerful antioxidants that combat oxidative stress in blood vessels. Legumes such as lentils and chickpeas are excellent sources of plant-based protein and fiber that support heart health. Avocados contain heart-healthy monounsaturated fats and potassium, which helps control blood pressure. Olive oil, especially extra virgin, is rich in monounsaturated fats and antioxidants that protect against heart disease. Tomatoes are loaded with lycopene, a potent antioxidant that may reduce heart disease risk. Dark chocolate with high cocoa content contains flavonoids that can improve blood flow and lower blood pressure. We'll provide detailed portion recommendations, preparation methods to preserve nutrients, and easy ways to incorporate these foods into every meal. Learn how to read nutrition labels to make heart-smart choices at the grocery store. Discover simple cooking techniques that maintain nutritional value while enhancing flavor. We'll also discuss common dietary pitfalls to avoid and how to make sustainable changes to your eating habits. The article includes a sample 7-day meal plan with heart-healthy recipes for breakfast, lunch, dinner, and snacks. You'll find practical tips for dining out while maintaining heart-healthy choices. We'll explain the science behind how these foods work synergistically to support cardiovascular health. The guide also covers how to combine these foods for maximum benefit and how to adapt the diet for specific health conditions. Learn about the role of hydration in heart health and which beverages to choose or avoid. We'll provide guidance on how to gradually transition to a heart-healthy diet and maintain it long-term. The article concludes with success stories from individuals who transformed their heart health through dietary changes and expert advice on when to consult a healthcare professional.",
      category: "cardiology",
      author: "Dr. Sarah Johnson",
      readTime: "15 min read",
      publishDate: "2024-01-15",
      image: "https://plus.unsplash.com/premium_photo-1664302148512-ddea30cd2a92?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8aGVhbHRoeSUyMGRpZXR8ZW58MHx8MHx8fDA%3D",      featured: true
    },
    {
      id: 2,
      title: "Understanding Diabetes: Prevention and Management",
      excerpt: "Comprehensive guide to diabetes prevention, early detection, and effective management strategies.",
      description: "Diabetes is a complex metabolic disorder that affects how your body processes blood sugar (glucose), and understanding its mechanisms is crucial for effective management. This comprehensive guide begins by explaining the fundamental differences between Type 1, Type 2, and gestational diabetes, including their distinct causes and risk factors. We delve into the latest scientific understanding of insulin resistance and beta-cell dysfunction, providing clear explanations of the underlying biological processes. The prevention section offers evidence-based strategies including detailed dietary approaches like the plate method and carbohydrate counting, along with specific exercise recommendations tailored for different fitness levels. For those already managing diabetes, we provide an in-depth look at blood glucose monitoring techniques, including continuous glucose monitors and traditional testing methods. The article covers the full spectrum of treatment options, from oral medications to various insulin therapies, explaining how each works, potential side effects, and how to manage them. We discuss the importance of regular health screenings for diabetes-related complications, including eye exams, foot care, and kidney function tests. The guide includes practical advice for managing blood sugar during illness, travel, and special occasions. We explore the psychological aspects of living with diabetes, addressing stress management and mental health considerations. The article provides specific guidance for different life stages, from childhood through older adulthood. You'll find detailed information about the relationship between diabetes and other health conditions like cardiovascular disease, neuropathy, and kidney disease. We include a comprehensive section on meal planning with sample menus and recipes that are both diabetes-friendly and delicious. The guide explains how to interpret and respond to blood sugar patterns, including how to prevent and treat both hyperglycemia and hypoglycemia. We cover the latest technological advancements in diabetes care, including insulin pumps, hybrid closed-loop systems, and mobile health applications. The article provides specific recommendations for different populations, including pregnant women, children, and the elderly. You'll find practical tips for dining out, managing diabetes at work or school, and handling social situations. We discuss the importance of building a healthcare team and how to effectively communicate with your providers. The guide includes a comprehensive resource section with organizations, support groups, and educational materials. We also address common myths and misconceptions about diabetes and provide evidence-based clarifications. The article concludes with inspiring success stories and practical steps readers can take immediately to improve their diabetes management.",
      category: "prevention",
      author: "Dr. Michael Chen",
      readTime: "20 min read",
      publishDate: "2024-01-12",
      image: "https://cdn.squats.in/kc_articles/aa2a863b3137630f8a766fc67407b083.jpeg",
      featured: false
    },
    {
      id: 3,
      title: "Childhood Vaccination Schedule: What Parents Need to Know",
      excerpt: "Essential information about childhood vaccines, schedules, and importance for child health.",
      description: "Childhood vaccinations are one of the most effective public health interventions, protecting children from potentially life-threatening diseases. This comprehensive guide begins by explaining how vaccines work, detailing the science behind immunization and how it stimulates the body's immune response. We provide a month-by-month breakdown of the CDC-recommended vaccination schedule from birth through 18 years, including explanations of each vaccine's purpose and the diseases they prevent. The article addresses common parental concerns about vaccine safety, thoroughly examining the extensive research supporting vaccine efficacy and debunking common myths with scientific evidence. We discuss the concept of herd immunity and how community vaccination protects vulnerable populations who cannot be vaccinated. The guide includes detailed information about potential side effects, differentiating between common, mild reactions and rare, more serious complications. We provide practical strategies for preparing children of different ages for vaccinations, including age-appropriate ways to explain the process and reduce anxiety. The article covers special considerations for children with chronic health conditions, allergies, or compromised immune systems. We explain the importance of maintaining accurate vaccination records and how to access them when needed. The guide includes information about combination vaccines and how they reduce the number of shots needed. We discuss the role of boosters in maintaining immunity and the science behind why some vaccines require multiple doses. The article provides guidance on what to do if your child misses a scheduled vaccination and how to get back on track. We cover travel vaccinations and additional immunizations that may be recommended for international travel. The guide includes a section on vaccine-preventable disease outbreaks and the importance of maintaining high vaccination rates. We provide resources for accessing low-cost or free vaccinations for families without insurance. The article discusses the role of schools and childcare facilities in enforcing vaccination requirements. We include a comprehensive FAQ section addressing the most common questions parents have about childhood immunizations. The guide concludes with information about ongoing vaccine research and development, including promising new vaccines in the pipeline.",
      category: "pediatrics",
      author: "Dr. Emily Rodriguez",
      readTime: "18 min read",
      publishDate: "2024-01-10",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBB6Chl8LLlmUCea3D67bnw12Eqa8VfcAuew&s",
      featured: false
    },
    {
      id: 4,
      title: "Mental Health Awareness: Recognizing the Signs",
      excerpt: "Learn to identify signs of mental health issues and understand when to seek professional help.",
      description: "Mental health is a critical component of overall well-being, yet it often doesn't receive the same attention as physical health. This comprehensive guide begins by explaining the spectrum of mental health, from optimal psychological well-being to various mental health conditions. We explore in detail the early warning signs of common mental health disorders including depression, anxiety disorders, bipolar disorder, PTSD, and schizophrenia. The article provides a nuanced understanding of how these conditions manifest differently across various age groups, from children to older adults. We discuss the biological, psychological, and social factors that contribute to mental health challenges, helping readers understand the complex interplay of genetics, brain chemistry, and life experiences. The guide includes a detailed section on how to differentiate between normal emotional responses and symptoms that may indicate a more serious condition requiring professional attention. We provide practical, evidence-based strategies for approaching conversations about mental health with loved ones who may be struggling. The article covers the full range of treatment options available, including psychotherapy approaches (CBT, DBT, psychodynamic therapy), medication management, and emerging treatments like TMS and ketamine therapy. We explore the role of lifestyle factors in mental health, including sleep hygiene, nutrition, exercise, and stress management techniques. The guide includes a comprehensive resource section with information about crisis hotlines, support groups, and how to find qualified mental health professionals. We address common barriers to seeking help, such as stigma, cost, and accessibility, and provide practical solutions for overcoming these challenges. The article features a detailed section on self-care strategies and building resilience, including mindfulness practices, setting healthy boundaries, and developing coping mechanisms. We discuss the importance of social connections and community support in maintaining mental wellness. The guide includes a special section on workplace mental health, providing strategies for creating supportive environments and managing work-related stress. We provide guidance on how to support children and adolescents with mental health concerns, including how to communicate with schools and access appropriate resources. The article covers the latest research on the mind-body connection and how physical health conditions can impact mental well-being. We include a comprehensive list of mental health apps and digital resources that can provide additional support. The guide concludes with information about mental health advocacy and how to get involved in reducing stigma and improving access to care in your community.",
      category: "neurology",
      author: "Dr. David Kumar",
      readTime: "22 min read",
      publishDate: "2024-01-08",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1GoJKdIDl0sE3CodVX51ZGRxh4aoCdzNWBLJ-XLSL4maauq4bnm2CoJPyT3o6KKEwAWY&usqp=CAU",
      featured: false
    },
    {
      id: 5,
      title: "The Importance of Regular Health Checkups",
      excerpt: "Why preventive care matters and how regular checkups can help detect health issues early.",
      description: "Regular health checkups are a fundamental aspect of maintaining optimal health and preventing serious medical conditions. This comprehensive guide begins by explaining the critical role of preventive care in detecting potential health issues before symptoms develop. We provide a detailed breakdown of recommended health screenings organized by age groups (20s, 30s, 40s, 50s, 60+), gender-specific recommendations, and risk-based assessments. The article covers essential components of a thorough physical examination, including vital sign measurements, body mass index (BMI) calculations, and body composition analysis. We explain the importance of blood tests such as complete blood count (CBC), comprehensive metabolic panel, lipid profile, and hemoglobin A1C, detailing what each test measures and what the results mean. The guide includes a comprehensive section on cancer screenings, discussing the latest guidelines for mammograms, colonoscopies, Pap smears, prostate exams, and skin cancer checks. We provide specific recommendations for cardiovascular health assessments, including blood pressure monitoring, cholesterol panels, and advanced cardiac testing when indicated. The article covers essential vaccinations for adults, including flu shots, Tdap boosters, shingles, and pneumonia vaccines, with detailed schedules for each. We discuss the importance of vision and hearing tests, including when to get baseline tests and how often to repeat them. The guide includes a special section on bone density testing and osteoporosis prevention, particularly important for postmenopausal women. We provide practical advice on how to prepare for your annual physical, including what information to bring, questions to ask your doctor, and how to maximize your limited appointment time. The article covers the role of genetic testing and family history in preventive care, helping readers understand their personal risk factors. We discuss the importance of mental health screenings and when to seek specialized care for conditions like depression and anxiety. The guide includes a comprehensive section on lifestyle assessments, covering nutrition, physical activity, sleep habits, stress management, and substance use. We provide detailed information about specialized screenings for individuals with specific risk factors, such as family history of certain diseases or occupational exposures. The article covers the latest advancements in preventive medicine, including personalized health assessments and predictive analytics. We discuss how to understand and interpret your health metrics, with clear explanations of what's considered normal versus concerning. The guide includes a comprehensive resource section with printable checklists, health tracking tools, and questions to ask your healthcare provider. We provide guidance on how to advocate for your health and ensure you receive appropriate preventive care, even with time-constrained medical appointments. The article concludes with information about health maintenance organizations and insurance coverage for preventive services, helping readers navigate the financial aspects of regular checkups.",
      category: "prevention",
      author: "Dr. Sarah Johnson",
      readTime: "25 min read",
      publishDate: "2024-01-05",
      image: "https://www.lilavaticlinic.com/wp-content/uploads/2024/04/blog_3-1024x684.jpg",
      featured: true
    }
  ];

  const faqs = [
    {
      question: "What should I bring to my first appointment?",
      answer: "Please bring a valid ID, insurance card, list of current medications, and any previous medical records or test results."
    },
    {
      question: "How far in advance should I schedule appointments?",
      answer: "For routine appointments, we recommend scheduling 1-2 weeks in advance. For specialists, it may be 2-4 weeks depending on availability."
    },
    {
      question: "Do you accept walk-in patients?",
      answer: "We accept walk-ins for urgent care needs, but appointments are preferred to minimize wait times. Emergency cases are always prioritized."
    },
    {
      question: "What are your visiting hours?",
      answer: "General visiting hours are 8:00 AM to 8:00 PM daily. ICU visiting hours are 10:00 AM to 12:00 PM and 4:00 PM to 6:00 PM."
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticles = articles.filter(article => article.featured);

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Health Knowledge Hub
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Stay informed with expert health advice, medical insights, and wellness tips from our healthcare professionals.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search health articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "medical" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className="flex items-center gap-2"
              >
                <category.icon className="h-4 w-4" />
                {category.name}
              </Button>
            ))}
          </div>
        </div>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && selectedCategory === "all" && !searchTerm && (
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6">Featured Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {featuredArticles.map((article) => (
                <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-video overflow-hidden">
                    <img 
                      src={article.image} 
                      alt={article.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </div>
                  <CardContent className="p-6">
                    <Badge className="mb-3">Featured</Badge>
                    <h4 className="text-xl font-semibold mb-2 line-clamp-2">{article.title}</h4>
                    <p className="text-muted-foreground mb-4 line-clamp-3">{article.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                      <div className="flex items-center gap-2">
                        <User className="h-4 w-4" />
                        {article.author}
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4" />
                        {article.readTime}
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="w-full"
                      onClick={() => {
                        navigate('/article', { state: { article } });
                        window.scrollTo(0, 0);
                      }}
                    >
                      Read Article
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* All Articles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredArticles.map((article) => (
            <Card key={article.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform"
                />
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Badge variant="secondary">
                    {categories.find(cat => cat.id === article.category)?.name}
                  </Badge>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    {article.publishDate}
                  </div>
                </div>
                <h4 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h4>
                <p className="text-muted-foreground mb-4 line-clamp-2">{article.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    {article.author}
                  </div>
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {article.readTime}
                  </span>
                </div>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={() => {
                    navigate('/article', { state: { article } });
                    window.scrollTo(0, 0);
                  }}
                >
                  Read Article
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQs Section */}
        <Card>
          <CardHeader>
            <CardTitle>Frequently Asked Questions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="border-b pb-4 last:border-b-0">
                  <h4 className="font-semibold mb-2">{faq.question}</h4>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HealthKnowledgeHub;