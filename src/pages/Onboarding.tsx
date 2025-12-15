import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight } from "lucide-react";

const INTERESTS = [
  "Technology & Computers",
  "Medical & Healthcare",
  "Business & Finance",
  "Arts & Design",
  "Engineering & Machines",
  "Government Jobs",
  "Teaching & Education",
  "Law & Justice",
  "Agriculture",
  "Sports & Fitness",
];

const STRENGTHS = [
  "Logical Thinking",
  "Creativity",
  "Communication",
  "Problem Solving",
  "Hands-on Work",
  "Leadership",
  "Research",
  "Teamwork",
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string>("");

  const [formData, setFormData] = useState({
    current_class: "",
    board: "",
    marks_10th: "",
    marks_11th: "",
    marks_12th: "",
    district: "",
    state: "",
    preferred_medium: "",
    max_annual_fees: "",
    college_preference: "",
    interests: [] as string[],
    strengths: [] as string[],
  });

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    setUserId(session.user.id);

    // Load existing profile if any
    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (profileData) {
      setFormData({
        current_class: profileData.current_class || "",
        board: profileData.board || "",
        marks_10th: profileData.marks_10th?.toString() || "",
        marks_11th: profileData.marks_11th?.toString() || "",
        marks_12th: profileData.marks_12th?.toString() || "",
        district: profileData.district || "",
        state: profileData.state || "",
        preferred_medium: profileData.preferred_medium || "",
        max_annual_fees: profileData.max_annual_fees?.toString() || "",
        college_preference: profileData.college_preference || "",
        interests: profileData.interests || [],
        strengths: profileData.strengths || [],
      });
    }
  };

  const handleInterestToggle = (interest: string) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter((i) => i !== interest)
        : [...prev.interests, interest],
    }));
  };

  const handleStrengthToggle = (strength: string) => {
    setFormData((prev) => ({
      ...prev,
      strengths: prev.strengths.includes(strength)
        ? prev.strengths.filter((s) => s !== strength)
        : [...prev.strengths, strength],
    }));
  };

  const handleNext = () => {
    if (step === 1 && !formData.current_class) {
      toast.error("Please select your current class");
      return;
    }
    if (step === 2 && formData.interests.length === 0) {
      toast.error("Please select at least one interest");
      return;
    }
    if (step === 3 && !formData.district) {
      toast.error("Please enter your location");
      return;
    }
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const { error } = await supabase
        .from("profiles")
        .update({
          current_class: formData.current_class,
          board: formData.board || null,
          marks_10th: formData.marks_10th ? parseFloat(formData.marks_10th) : null,
          marks_11th: formData.marks_11th ? parseFloat(formData.marks_11th) : null,
          marks_12th: formData.marks_12th ? parseFloat(formData.marks_12th) : null,
          district: formData.district,
          state: formData.state,
          preferred_medium: formData.preferred_medium || null,
          max_annual_fees: formData.max_annual_fees ? parseInt(formData.max_annual_fees) : null,
          college_preference: formData.college_preference || null,
          interests: formData.interests,
          strengths: formData.strengths,
        })
        .eq("id", userId);

      if (error) throw error;

      toast.success("Profile updated successfully!");
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-8 px-4">
      <div className="container max-w-2xl mx-auto">
        <Card className="shadow-hover">
          <CardHeader>
            <CardTitle className="text-2xl">Complete Your Profile</CardTitle>
            <CardDescription>
              Step {step} of 4 - Let's personalize your experience
            </CardDescription>
          </CardHeader>
          <CardContent>
            {step === 1 && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="current_class">Current Status *</Label>
                  <Select
                    value={formData.current_class}
                    onValueChange={(value) =>
                      setFormData({ ...formData, current_class: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your current class" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10th">10th Standard</SelectItem>
                      <SelectItem value="11th">11th Standard</SelectItem>
                      <SelectItem value="12th">12th Standard</SelectItem>
                      <SelectItem value="completed_12th">Completed 12th</SelectItem>
                      <SelectItem value="diploma">Diploma</SelectItem>
                      <SelectItem value="working">Working</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="board">Board</Label>
                  <Select
                    value={formData.board}
                    onValueChange={(value) => setFormData({ ...formData, board: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select your board" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CBSE">CBSE</SelectItem>
                      <SelectItem value="ICSE">ICSE</SelectItem>
                      <SelectItem value="State Board">State Board</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="marks_10th">10th Marks (%)</Label>
                    <Input
                      id="marks_10th"
                      type="number"
                      placeholder="85"
                      value={formData.marks_10th}
                      onChange={(e) =>
                        setFormData({ ...formData, marks_10th: e.target.value })
                      }
                      min="0"
                      max="100"
                      step="0.01"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="marks_11th">11th Marks (%)</Label>
                    <Input
                      id="marks_11th"
                      type="number"
                      placeholder="80"
                      value={formData.marks_11th}
                      onChange={(e) =>
                        setFormData({ ...formData, marks_11th: e.target.value })
                      }
                      min="0"
                      max="100"
                      step="0.01"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="marks_12th">12th Marks (%)</Label>
                    <Input
                      id="marks_12th"
                      type="number"
                      placeholder="90"
                      value={formData.marks_12th}
                      onChange={(e) =>
                        setFormData({ ...formData, marks_12th: e.target.value })
                      }
                      min="0"
                      max="100"
                      step="0.01"
                    />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <div>
                  <Label className="text-base mb-4 block">
                    What are you interested in? (Select all that apply) *
                  </Label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {INTERESTS.map((interest) => (
                      <div key={interest} className="flex items-center space-x-2">
                        <Checkbox
                          id={interest}
                          checked={formData.interests.includes(interest)}
                          onCheckedChange={() => handleInterestToggle(interest)}
                        />
                        <label
                          htmlFor={interest}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {interest}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-base mb-4 block">
                    What are your strengths? (Select all that apply)
                  </Label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {STRENGTHS.map((strength) => (
                      <div key={strength} className="flex items-center space-x-2">
                        <Checkbox
                          id={strength}
                          checked={formData.strengths.includes(strength)}
                          onCheckedChange={() => handleStrengthToggle(strength)}
                        />
                        <label
                          htmlFor={strength}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                        >
                          {strength}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="district">District *</Label>
                    <Input
                      id="district"
                      placeholder="Enter your district"
                      value={formData.district}
                      onChange={(e) =>
                        setFormData({ ...formData, district: e.target.value })
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="state">State *</Label>
                    <Input
                      id="state"
                      placeholder="Enter your state"
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferred_medium">Preferred Medium</Label>
                  <Select
                    value={formData.preferred_medium}
                    onValueChange={(value) =>
                      setFormData({ ...formData, preferred_medium: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select medium" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="English">English</SelectItem>
                      <SelectItem value="Hindi">Hindi</SelectItem>
                      <SelectItem value="Regional">Regional Language</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="max_annual_fees">
                    Maximum Annual Fees Budget (₹)
                  </Label>
                  <Input
                    id="max_annual_fees"
                    type="number"
                    placeholder="50000"
                    value={formData.max_annual_fees}
                    onChange={(e) =>
                      setFormData({ ...formData, max_annual_fees: e.target.value })
                    }
                    min="0"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="college_preference">College Preference</Label>
                  <Select
                    value={formData.college_preference}
                    onValueChange={(value) =>
                      setFormData({ ...formData, college_preference: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select preference" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="govt_only">Government Only</SelectItem>
                      <SelectItem value="govt_first">Government First</SelectItem>
                      <SelectItem value="any">Any (Govt + Private)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-6">
                <div className="bg-accent rounded-lg p-6 text-center">
                  <h3 className="text-xl font-semibold mb-2">
                    You're all set! 🎉
                  </h3>
                  <p className="text-muted-foreground">
                    Your profile is complete. Click finish to start exploring your career
                    options.
                  </p>
                </div>
              </div>
            )}

            <div className="flex justify-between mt-8">
              <Button
                variant="outline"
                onClick={() => step > 1 && setStep(step - 1)}
                disabled={step === 1 || loading}
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back
              </Button>

              {step < 4 ? (
                <Button onClick={handleNext} className="bg-gradient-hero">
                  Next
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="bg-gradient-hero"
                >
                  {loading ? "Saving..." : "Finish"}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;