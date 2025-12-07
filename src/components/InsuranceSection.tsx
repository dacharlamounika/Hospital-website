import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Shield, CheckCircle, AlertCircle, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const InsuranceSection = () => {
  const [verificationData, setVerificationData] = useState({
    policyNumber: "",
    memberName: "",
    dateOfBirth: ""
  });
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const { toast } = useToast();

  const acceptedInsurers = [
    { name: "Aetna", logo: "🏥", coverage: "Full Coverage" },
    { name: "Blue Cross Blue Shield", logo: "🛡️", coverage: "Full Coverage" },
    { name: "Cigna", logo: "💊", coverage: "Full Coverage" },
    { name: "United Healthcare", logo: "🏥", coverage: "Full Coverage" },
    { name: "Humana", logo: "💗", coverage: "Full Coverage" },
    { name: "Kaiser Permanente", logo: "🏥", coverage: "Full Coverage" },
    { name: "Anthem", logo: "🛡️", coverage: "Full Coverage" },
    { name: "Medicare", logo: "🏛️", coverage: "Partial Coverage" },
    { name: "Medicaid", logo: "🏛️", coverage: "Full Coverage" },
    { name: "Tricare", logo: "⭐", coverage: "Full Coverage" }
  ];

  const handleVerification = async () => {
    if (!verificationData.policyNumber || !verificationData.memberName) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive"
      });
      return;
    }

    setIsVerifying(true);
    
    // Simulate API call
    setTimeout(() => {
      const mockResult = {
        isValid: Math.random() > 0.2, // 80% success rate
        memberName: verificationData.memberName,
        policyNumber: verificationData.policyNumber,
        plan: "Premium Healthcare Plan",
        copay: "$25",
        deductible: "$500",
        coveragePercentage: "80%",
        effectiveDate: "2024-01-01",
        expirationDate: "2024-12-31"
      };
      
      setVerificationResult(mockResult);
      setIsVerifying(false);
      
      toast({
        title: mockResult.isValid ? "Verification Successful" : "Verification Failed",
        description: mockResult.isValid 
          ? "Your insurance is active and covers our services" 
          : "Please contact your insurance provider or our billing department",
        variant: mockResult.isValid ? "default" : "destructive"
      });
    }, 2000);
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Insurance & Coverage
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We accept most major insurance plans. Verify your coverage instantly or browse our accepted providers.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Insurance Verification */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-primary" />
                Instant Insurance Verification
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="policyNumber">Policy Number *</Label>
                <Input 
                  id="policyNumber"
                  placeholder="Enter your policy number"
                  value={verificationData.policyNumber}
                  onChange={(e) => setVerificationData({...verificationData, policyNumber: e.target.value})}
                />
              </div>
              
              <div>
                <Label htmlFor="memberName">Member Name *</Label>
                <Input 
                  id="memberName"
                  placeholder="Enter member full name"
                  value={verificationData.memberName}
                  onChange={(e) => setVerificationData({...verificationData, memberName: e.target.value})}
                />
              </div>
              
              <div>
                <Label htmlFor="dateOfBirth">Date of Birth</Label>
                <Input 
                  id="dateOfBirth"
                  type="date"
                  value={verificationData.dateOfBirth}
                  onChange={(e) => setVerificationData({...verificationData, dateOfBirth: e.target.value})}
                />
              </div>

              <Button 
                onClick={handleVerification} 
                disabled={isVerifying}
                className="w-full"
                variant="medical"
              >
                <Search className="h-4 w-4" />
                {isVerifying ? "Verifying..." : "Verify Coverage"}
              </Button>

              {verificationResult && (
                <div className={`p-4 rounded-lg ${verificationResult.isValid ? 'bg-success-bg' : 'bg-destructive/10'}`}>
                  <div className="flex items-center gap-2 mb-3">
                    {verificationResult.isValid ? (
                      <CheckCircle className="h-5 w-5 text-success" />
                    ) : (
                      <AlertCircle className="h-5 w-5 text-destructive" />
                    )}
                    <span className="font-semibold">
                      {verificationResult.isValid ? "Coverage Verified" : "Verification Failed"}
                    </span>
                  </div>
                  
                  {verificationResult.isValid && (
                    <div className="space-y-2 text-sm">
                      <p><strong>Plan:</strong> {verificationResult.plan}</p>
                      <p><strong>Copay:</strong> {verificationResult.copay}</p>
                      <p><strong>Deductible:</strong> {verificationResult.deductible}</p>
                      <p><strong>Coverage:</strong> {verificationResult.coveragePercentage}</p>
                      <p><strong>Valid Until:</strong> {verificationResult.expirationDate}</p>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Accepted Insurance Providers */}
          <Card>
            <CardHeader>
              <CardTitle>Accepted Insurance Providers</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                {acceptedInsurers.map((insurer, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{insurer.logo}</span>
                      <span className="font-medium">{insurer.name}</span>
                    </div>
                    <Badge 
                      variant={insurer.coverage === "Full Coverage" ? "default" : "secondary"}
                    >
                      {insurer.coverage}
                    </Badge>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Don't see your insurance provider? Contact our billing department at 
                  <strong className="text-primary"> +1-234-567-8900</strong> for assistance.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default InsuranceSection;