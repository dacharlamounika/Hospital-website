import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Clock, MapPin, Users, Activity, X } from "lucide-react";

const EmergencyBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [waitTimes, setWaitTimes] = useState({
    emergency: 12,
    opd: 25,
    bedAvailability: 8
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setWaitTimes(prev => ({
        emergency: Math.max(5, prev.emergency + Math.floor(Math.random() * 6) - 3),
        opd: Math.max(15, prev.opd + Math.floor(Math.random() * 10) - 5),
        bedAvailability: Math.max(0, Math.min(15, prev.bedAvailability + Math.floor(Math.random() * 4) - 2))
      }));
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="bg-emergency text-emergency-foreground border-b">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6">

            {/* Real-time Status */}
            <div className="hidden md:flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span className="text-sm">ER Wait: {waitTimes.emergency} min</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span className="text-sm">OPD Wait: {waitTimes.opd} min</span>
              </div>
              <div className="flex items-center gap-1">
                <Activity className="h-4 w-4" />
                <span className="text-sm">Available Beds: {waitTimes.bedAvailability}</span>
                <Badge 
                  variant={waitTimes.bedAvailability > 5 ? "default" : "destructive"}
                  className="ml-1 text-xs"
                >
                  {waitTimes.bedAvailability > 5 ? "Available" : "Limited"}
                </Badge>
              </div>
            </div>
          </div>

          <button 
            onClick={() => setIsVisible(false)}
            className="text-white/70 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmergencyBanner;