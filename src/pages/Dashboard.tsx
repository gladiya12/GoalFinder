import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { GraduationCap, LogOut, MapPin, BookOpen, MessageSquare, Target } from "lucide-react";

const Dashboard = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    // Fetch profile
    const { data: profileData, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (error) {
      console.error("Error fetching profile:", error);
    } else {
      setProfile(profileData);
      
      // Redirect to onboarding if profile incomplete
      if (!profileData.current_class) {
        navigate("/onboarding");
      }
    }

    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card shadow-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-hero rounded-lg p-2">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">GoalFinder</span>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back, {profile?.full_name || "Student"}!
          </h1>
          <p className="text-muted-foreground">
            Continue your journey to finding the perfect career path
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card
            className="cursor-pointer hover:shadow-hover transition-shadow"
            onClick={() => navigate("/quiz")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-primary/10 rounded-lg p-3">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle>Career Quiz</CardTitle>
                  <CardDescription>
                    {profile?.quiz_completed
                      ? "Retake the quiz"
                      : "Discover your perfect path"}
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Answer questions about your interests and strengths to get personalized
                recommendations.
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-hover transition-shadow"
            onClick={() => navigate("/colleges")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-secondary/10 rounded-lg p-3">
                  <MapPin className="h-6 w-6 text-secondary" />
                </div>
                <div>
                  <CardTitle>College Finder</CardTitle>
                  <CardDescription>Find govt colleges</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Search for government and private colleges based on your preferences and
                budget.
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-hover transition-shadow"
            onClick={() => navigate("/roadmaps")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-success/10 rounded-lg p-3">
                  <BookOpen className="h-6 w-6 text-success" />
                </div>
                <div>
                  <CardTitle>Career Roadmaps</CardTitle>
                  <CardDescription>View step-by-step paths</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Explore detailed roadmaps for different careers from 12th to your dream
                job.
              </p>
            </CardContent>
          </Card>

          <Card
            className="cursor-pointer hover:shadow-hover transition-shadow"
            onClick={() => navigate("/chatbot")}
          >
            <CardHeader>
              <div className="flex items-center gap-3">
                <div className="bg-accent rounded-lg p-3">
                  <MessageSquare className="h-6 w-6 text-accent-foreground" />
                </div>
                <div>
                  <CardTitle>Ask GoalBot</CardTitle>
                  <CardDescription>Get instant answers</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Chat with our AI assistant to clarify doubts about streams, courses, and
                colleges.
              </p>
            </CardContent>
          </Card>
        </div>

        {profile?.current_class && (
          <Card className="mt-8 bg-gradient-card border-primary/20">
            <CardHeader>
              <CardTitle>Your Profile</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Current Class</p>
                  <p className="font-medium">{profile.current_class}</p>
                </div>
                {profile.district && (
                  <div>
                    <p className="text-sm text-muted-foreground">Location</p>
                    <p className="font-medium">
                      {profile.district}, {profile.state}
                    </p>
                  </div>
                )}
                {profile.college_preference && (
                  <div>
                    <p className="text-sm text-muted-foreground">College Preference</p>
                    <p className="font-medium capitalize">
                      {profile.college_preference.replace("_", " ")}
                    </p>
                  </div>
                )}
              </div>
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => navigate("/onboarding")}
              >
                Update Profile
              </Button>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default Dashboard;