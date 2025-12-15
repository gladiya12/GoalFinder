import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Award, BookOpen, MapPin } from "lucide-react";

const COURSE_INFO: Record<string, { name: string; description: string; stream: string }> = {
  "btech-cse": {
    name: "B.Tech Computer Science",
    description: "Learn programming, AI, software development",
    stream: "PCM",
  },
  "btech-ece": {
    name: "B.Tech Electronics",
    description: "Electronics, circuits, embedded systems",
    stream: "PCM",
  },
  "btech-mech": {
    name: "B.Tech Mechanical",
    description: "Machines, manufacturing, design",
    stream: "PCM",
  },
  mbbs: {
    name: "MBBS",
    description: "Become a medical doctor",
    stream: "PCB",
  },
  bds: {
    name: "BDS",
    description: "Dental surgeon",
    stream: "PCB",
  },
  nursing: {
    name: "B.Sc Nursing",
    description: "Healthcare and patient care",
    stream: "PCB",
  },
  bcom: {
    name: "B.Com",
    description: "Commerce, accounting, finance",
    stream: "Commerce",
  },
  bba: {
    name: "BBA",
    description: "Business administration and management",
    stream: "Commerce/Any",
  },
  pcm: {
    name: "PCM (Science)",
    description: "Physics, Chemistry, Mathematics stream after 10th",
    stream: "After 10th",
  },
  pcb: {
    name: "PCB (Science)",
    description: "Physics, Chemistry, Biology stream after 10th",
    stream: "After 10th",
  },
  commerce: {
    name: "Commerce",
    description: "Business, Accounts, Economics after 10th",
    stream: "After 10th",
  },
  arts: {
    name: "Arts/Humanities",
    description: "History, Literature, Social Sciences after 10th",
    stream: "After 10th",
  },
};

const Results = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const recommendations = location.state?.recommendations || [];

  useEffect(() => {
    if (recommendations.length === 0) {
      navigate("/quiz");
    }
  }, [recommendations, navigate]);

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card shadow-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold">Quiz Results</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </nav>

      <main className="container max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full mb-4">
            <Award className="h-5 w-5" />
            <span className="text-sm font-medium">Quiz Completed!</span>
          </div>
          <h1 className="text-4xl font-bold mb-4">Your Recommended Paths</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Based on your answers, here are the top career paths that match your interests
            and strengths
          </p>
        </div>

        <div className="space-y-6">
          {recommendations.map(([courseId, score]: [string, number], index: number) => {
            const course = COURSE_INFO[courseId];
            if (!course) return null;

            return (
              <Card
                key={courseId}
                className="shadow-hover hover:shadow-glow transition-all cursor-pointer"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <Badge
                          variant="secondary"
                          className="bg-gradient-hero text-primary-foreground"
                        >
                          #{index + 1} Match
                        </Badge>
                        <Badge variant="outline">{course.stream}</Badge>
                      </div>
                      <CardTitle className="text-2xl">{course.name}</CardTitle>
                      <CardDescription className="text-base mt-2">
                        {course.description}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-primary">
                        {Math.round(score * 10)}%
                      </div>
                      <p className="text-xs text-muted-foreground">Match Score</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="default"
                      className="bg-gradient-hero"
                      onClick={() => navigate("/colleges", { state: { courseId } })}
                    >
                      <MapPin className="h-4 w-4 mr-2" />
                      Find Colleges
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => navigate("/roadmaps", { state: { courseId } })}
                    >
                      <BookOpen className="h-4 w-4 mr-2" />
                      View Roadmap
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="mt-12 bg-accent border-accent-foreground/20">
          <CardHeader>
            <CardTitle>Next Steps</CardTitle>
            <CardDescription>Continue your journey</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => navigate("/colleges")}
            >
              <MapPin className="h-4 w-4 mr-2" />
              Explore Government Colleges
            </Button>
            <Button
              variant="outline"
              className="w-full justify-start"
              onClick={() => navigate("/chatbot")}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Chat with GoalBot for More Guidance
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Results;