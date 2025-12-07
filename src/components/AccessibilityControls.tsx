import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Accessibility,
  Plus,
  Minus,
  MessageCircle,
  Phone
} from "lucide-react";

const AccessibilityControls = () => {
  const [fontSize, setFontSize] = useState(100);

  const increaseFontSize = () => {
    if (fontSize < 150) {
      const newSize = fontSize + 10;
      setFontSize(newSize);
      document.documentElement.style.fontSize = `${newSize}%`;
    }
  };

  const decreaseFontSize = () => {
    if (fontSize > 80) {
      const newSize = fontSize - 10;
      setFontSize(newSize);
      document.documentElement.style.fontSize = `${newSize}%`;
    }
  };

  return (
    <Card className="fixed bottom-4 left-4 z-50 shadow-lg">
      <CardContent className="p-3">
        <div className="flex items-center gap-2">
          <Accessibility className="h-4 w-4 text-primary" />
          <span className="text-xs font-medium">Font Size:</span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={decreaseFontSize}
            disabled={fontSize <= 80}
            className="h-6 w-6 p-0"
          >
            <Minus className="h-3 w-3" />
          </Button>
          <span className="text-xs min-w-[2rem] text-center">{fontSize}%</span>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={increaseFontSize}
            disabled={fontSize >= 150}
            className="h-6 w-6 p-0"
          >
            <Plus className="h-3 w-3" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccessibilityControls;