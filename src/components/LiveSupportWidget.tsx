import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MessageCircle,
  Phone,
  X,
  Send
} from "lucide-react";

const LiveSupportWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-20 right-4 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          variant="medical"
          size="lg"
          className="rounded-full h-14 w-14 shadow-lg animate-pulse hover:animate-none"
        >
          {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
        </Button>
      </div>

      {/* Chat Widget */}
      {isOpen && (
        <Card className="fixed bottom-36 right-4 z-50 w-80 shadow-xl">
          <CardContent className="p-4">
            <div className="space-y-4">
              <div className="text-center">
                <h3 className="font-semibold text-foreground mb-2">
                  Need Immediate Help?
                </h3>
                <p className="text-sm text-muted-foreground">
                  Our patient support team is available 24/7
                </p>
              </div>
              
              <div className="space-y-3">
                <Button 
                  variant="medical" 
                  className="w-full justify-start"
                  onClick={() => window.open('tel:+12345678900')}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Call: +1-234-567-8900
                </Button>
                
                <Button 
                  variant="emergency" 
                  className="w-full justify-start"
                  onClick={() => window.open('tel:+12345678911')}
                >
                  <Phone className="h-4 w-4 mr-2" />
                  Emergency: +1-234-567-8911
                </Button>
                
                <Button 
                  variant="outline" 
                  className="w-full justify-start"
                  onClick={() => window.open('https://wa.me/12345678900', '_blank')}
                >
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp Chat
                </Button>
              </div>
              
              <div className="text-xs text-muted-foreground text-center">
                Average response time: &lt; 2 minutes
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default LiveSupportWidget;