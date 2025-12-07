import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { 
  Bot, 
  MessageCircle, 
  Send, 
  AlertTriangle, 
  Info,
  User,
  Stethoscope,
  Calendar,
  ArrowRight
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: number;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
}

const AISymptomChecker = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI health assistant. I can help you understand your symptoms and guide you to the right department. Please describe your symptoms or health concerns.",
      timestamp: new Date()
    }
  ]);
  const [currentMessage, setCurrentMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [recommendedDepartment, setRecommendedDepartment] = useState<any>(null);
  const { toast } = useToast();

  const departments = {
    cardiology: {
      name: "Cardiology",
      description: "Heart and cardiovascular health",
      doctors: ["Dr. Sarah Johnson", "Dr. Michael Chen"],
      urgency: "medium"
    },
    neurology: {
      name: "Neurology", 
      description: "Brain and nervous system disorders",
      doctors: ["Dr. Emily Rodriguez"],
      urgency: "medium"
    },
    orthopedics: {
      name: "Orthopedics",
      description: "Bone, joint, and muscle issues",
      doctors: ["Dr. David Kumar"],
      urgency: "low"
    },
    emergency: {
      name: "Emergency Department",
      description: "Immediate medical attention required",
      doctors: ["Emergency Team"],
      urgency: "high"
    },
    pediatrics: {
      name: "Pediatrics",
      description: "Healthcare for children and infants",
      doctors: ["Dr. Lisa Wong"],
      urgency: "medium"
    },
    generalMedicine: {
      name: "General Medicine",
      description: "Primary healthcare and general health concerns",
      doctors: ["Dr. Robert Miller"],
      urgency: "low"
    }
  };

  const analyzeSymptoms = (symptoms: string) => {
    const lowerSymptoms = symptoms.toLowerCase();
    
    // Emergency keywords
    if (lowerSymptoms.includes('chest pain') || 
        lowerSymptoms.includes('difficulty breathing') ||
        lowerSymptoms.includes('severe pain') ||
        lowerSymptoms.includes('bleeding') ||
        lowerSymptoms.includes('unconscious')) {
      return departments.emergency;
    }
    
    // Cardiology keywords
    if (lowerSymptoms.includes('heart') || 
        lowerSymptoms.includes('palpitation') ||
        lowerSymptoms.includes('blood pressure')) {
      return departments.cardiology;
    }
    
    // Neurology keywords
    if (lowerSymptoms.includes('headache') || 
        lowerSymptoms.includes('dizziness') ||
        lowerSymptoms.includes('seizure') ||
        lowerSymptoms.includes('memory')) {
      return departments.neurology;
    }
    
    // Orthopedics keywords
    if (lowerSymptoms.includes('back pain') || 
        lowerSymptoms.includes('joint') ||
        lowerSymptoms.includes('fracture') ||
        lowerSymptoms.includes('muscle')) {
      return departments.orthopedics;
    }
    
    // Pediatrics keywords
    if (lowerSymptoms.includes('child') || 
        lowerSymptoms.includes('baby') ||
        lowerSymptoms.includes('infant')) {
      return departments.pediatrics;
    }
    
    // Default to general medicine
    return departments.generalMedicine;
  };

  const generateResponse = (userMessage: string) => {
    const department = analyzeSymptoms(userMessage);
    setRecommendedDepartment(department);
    
    let response = `Based on your symptoms, I recommend consulting with our ${department.name} department. `;
    
    if (department.urgency === 'high') {
      response += "⚠️ These symptoms may require immediate attention. Please visit our Emergency Department immediately or call +1-234-567-8911.";
    } else if (department.urgency === 'medium') {
      response += "I suggest scheduling an appointment within the next few days to discuss your concerns with a specialist.";
    } else {
      response += "You can schedule a routine appointment with one of our doctors for evaluation.";
    }
    
    response += `\n\nWould you like me to help you book an appointment with ${department.name}?`;
    
    return response;
  };

  const sendMessage = () => {
    if (!currentMessage.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      type: 'user',
      content: currentMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setCurrentMessage("");
    setIsTyping(true);

    // Simulate AI processing time
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        type: 'bot',
        content: generateResponse(currentMessage),
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            AI Symptom Checker
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get instant guidance from our AI assistant to understand your symptoms and find the right medical care.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  AI Health Assistant
                </CardTitle>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <AlertTriangle className="h-4 w-4" />
                  This is not a substitute for professional medical advice
                </div>
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          message.type === 'user'
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {message.type === 'bot' && <Bot className="h-4 w-4 mt-1 text-primary" />}
                          {message.type === 'user' && <User className="h-4 w-4 mt-1" />}
                          <div className="flex-1">
                            <p className="whitespace-pre-wrap">{message.content}</p>
                            <span className="text-xs opacity-70 mt-1 block">
                              {message.timestamp.toLocaleTimeString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="bg-muted p-3 rounded-lg">
                        <div className="flex items-center gap-2">
                          <Bot className="h-4 w-4 text-primary" />
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                            <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input */}
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Describe your symptoms..."
                    value={currentMessage}
                    onChange={(e) => setCurrentMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="min-h-[60px] resize-none"
                  />
                  <Button 
                    onClick={sendMessage}
                    disabled={!currentMessage.trim() || isTyping}
                    variant="medical"
                    size="sm"
                    className="px-4"
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recommendations */}
          <div className="space-y-6">
            {recommendedDepartment && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recommended Department</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-primary">{recommendedDepartment.name}</h4>
                      <p className="text-sm text-muted-foreground">{recommendedDepartment.description}</p>
                    </div>
                    
                    <div>
                      <Badge 
                        variant={
                          recommendedDepartment.urgency === 'high' ? 'destructive' :
                          recommendedDepartment.urgency === 'medium' ? 'default' : 'secondary'
                        }
                      >
                        {recommendedDepartment.urgency === 'high' ? 'Urgent' :
                         recommendedDepartment.urgency === 'medium' ? 'Priority' : 'Routine'}
                      </Badge>
                    </div>

                    <div>
                      <p className="text-sm font-medium mb-2">Available Doctors:</p>
                      {recommendedDepartment.doctors.map((doctor: string, index: number) => (
                        <div key={index} className="text-sm text-muted-foreground">{doctor}</div>
                      ))}
                    </div>

                    <Button variant="medical" size="sm" className="w-full">
                      <Calendar className="h-4 w-4" />
                      Book Appointment
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Disclaimer */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-start gap-2">
                  <Info className="h-4 w-4 text-primary mt-1" />
                  <div className="text-sm">
                    <p className="font-medium mb-1">Important Disclaimer</p>
                    <p className="text-muted-foreground">
                      This AI assistant provides general guidance only and should not replace professional medical advice. 
                      Always consult with qualified healthcare professionals for proper diagnosis and treatment.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Emergency Contact */}
            <Card className="bg-emergency-bg border-emergency">
              <CardContent className="p-4">
                <div className="text-center">
                  <AlertTriangle className="h-6 w-6 text-emergency mx-auto mb-2" />
                  <p className="font-medium text-emergency mb-2">Medical Emergency?</p>
                  <p className="text-sm text-muted-foreground mb-3">
                    For life-threatening emergencies, call immediately:
                  </p>
                  <Button variant="destructive" size="sm" className="w-full">
                    Call +1-234-567-8911
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISymptomChecker;