import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Target, MapPin, BookOpen, MessageSquare } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-hero rounded-lg p-2">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">GoalFinder</span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate("/auth")}>
              Sign In
            </Button>
            <Button className="bg-gradient-hero" onClick={() => navigate("/auth")}>
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Confused After 10th or 12th?
                <span className="block text-primary mt-2">Get Your Perfect Career Path</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                Personalized guidance for Indian students. Find the right Stream, Course, and
                Colleges based on your interests and goals.
              </p>
              <Button size="lg" className="bg-gradient-hero text-lg px-8" onClick={() => navigate("/auth")}>
                Start Your Journey
              </Button>
            </div>
            <div className="relative">
              <img
                src={heroImage}
                alt="Students planning their future"
                className="rounded-2xl shadow-glow"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How GoalFinder Helps You</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Target, title: "Career Quiz", desc: "AI-powered recommendations" },
              { icon: MapPin, title: "College Finder", desc: "Focus on govt colleges" },
              { icon: BookOpen, title: "Roadmaps", desc: "Step-by-step career paths" },
              { icon: MessageSquare, title: "AI Chatbot", desc: "24/7 career guidance" },
            ].map((feature, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-gradient-hero rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <feature.icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
