import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, GraduationCap, CheckCircle2 } from "lucide-react";

const ROADMAPS = [
  {
    id: "btech-cse",
    title: "B.Tech Computer Science to Tech Career",
    description: "From 12th to becoming a software engineer",
    steps: [
      {
        stage: "12th Standard",
        title: "Focus on PCM",
        description: "Achieve minimum 75% in Physics, Chemistry, Math. Practice JEE Main preparation.",
        duration: "1 year",
      },
      {
        stage: "Entrance Exam",
        title: "Clear JEE Main/State CET",
        description: "Prepare for entrance exams. Target govt college cutoffs.",
        duration: "After 12th",
      },
      {
        stage: "B.Tech (Year 1-2)",
        title: "Foundation Building",
        description: "Learn programming (C, Python, Java), data structures, mathematics.",
        duration: "2 years",
      },
      {
        stage: "B.Tech (Year 3-4)",
        title: "Specialization & Projects",
        description: "Master web development, ML/AI, build projects, do internships.",
        duration: "2 years",
      },
      {
        stage: "After Degree",
        title: "Job or Higher Studies",
        description: "Software engineer jobs (₹6-15 LPA) OR pursue M.Tech/MS abroad.",
        duration: "Ongoing",
      },
    ],
  },
  {
    id: "mbbs",
    title: "MBBS to Medical Doctor",
    description: "Journey to becoming a physician",
    steps: [
      {
        stage: "12th Standard",
        title: "Focus on PCB",
        description: "Achieve 90%+ in Physics, Chemistry, Biology. NEET preparation is critical.",
        duration: "1 year",
      },
      {
        stage: "Entrance Exam",
        title: "Clear NEET",
        description: "Score well in NEET for govt medical college admission.",
        duration: "After 12th",
      },
      {
        stage: "MBBS (Year 1-3.5)",
        title: "Preclinical & Paraclinical",
        description: "Study anatomy, physiology, biochemistry, pathology, pharmacology.",
        duration: "3.5 years",
      },
      {
        stage: "MBBS (Year 3.5-5.5)",
        title: "Clinical Training",
        description: "Hospital rotations in medicine, surgery, pediatrics, etc.",
        duration: "2 years",
      },
      {
        stage: "Internship",
        title: "1 Year Compulsory Internship",
        description: "Hands-on experience in hospital departments.",
        duration: "1 year",
      },
      {
        stage: "After MBBS",
        title: "Practice or Specialization",
        description: "Start practice as MBBS doctor OR pursue MD/MS specialization.",
        duration: "Ongoing",
      },
    ],
  },
  {
    id: "bcom",
    title: "B.Com to CA/Business Career",
    description: "Commerce stream to professional success",
    steps: [
      {
        stage: "12th Standard",
        title: "Excel in Commerce",
        description: "Score 75%+ in Accounts, Economics, Business Studies.",
        duration: "1 year",
      },
      {
        stage: "B.Com (Year 1-3)",
        title: "Commerce Fundamentals",
        description: "Learn accounting, taxation, business law, economics.",
        duration: "3 years",
      },
      {
        stage: "Parallel Track",
        title: "CA Foundation (Optional)",
        description: "Start CA journey after 12th or during B.Com.",
        duration: "Concurrent",
      },
      {
        stage: "After B.Com",
        title: "Career Options",
        description: "Jobs in banking, finance, accounting OR pursue CA, MBA, M.Com.",
        duration: "Ongoing",
      },
      {
        stage: "Long Term",
        title: "Senior Roles",
        description: "Accountant, Financial Analyst, Business Owner, or CA practice.",
        duration: "Ongoing",
      },
    ],
  },
];

const Roadmaps = () => {
  const navigate = useNavigate();
  const [selectedRoadmap, setSelectedRoadmap] = useState(ROADMAPS[0]);

  return (
    <div className="min-h-screen bg-background">
      <nav className="border-b bg-card shadow-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-hero rounded-lg p-2">
              <GraduationCap className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">Career Roadmaps</span>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Career Roadmaps</h1>
          <p className="text-muted-foreground">
            Step-by-step guide from 12th to your dream career
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-2">
            {ROADMAPS.map((roadmap) => (
              <Card
                key={roadmap.id}
                className={`cursor-pointer transition-all ${
                  selectedRoadmap.id === roadmap.id
                    ? "border-primary bg-accent"
                    : "hover:border-primary/50"
                }`}
                onClick={() => setSelectedRoadmap(roadmap)}
              >
                <CardHeader className="p-4">
                  <CardTitle className="text-sm">{roadmap.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {roadmap.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="lg:col-span-3">
            <Card className="shadow-hover">
              <CardHeader>
                <CardTitle className="text-2xl">{selectedRoadmap.title}</CardTitle>
                <CardDescription>{selectedRoadmap.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {selectedRoadmap.steps.map((step, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="bg-primary/10 rounded-full p-2">
                          <CheckCircle2 className="h-6 w-6 text-primary" />
                        </div>
                        {index < selectedRoadmap.steps.length - 1 && (
                          <div className="w-0.5 h-full bg-border mt-2" />
                        )}
                      </div>
                      <div className="flex-1 pb-8">
                        <Badge variant="outline" className="mb-2">
                          {step.stage}
                        </Badge>
                        <h3 className="text-lg font-semibold mb-1">{step.title}</h3>
                        <p className="text-muted-foreground text-sm mb-2">
                          {step.description}
                        </p>
                        <span className="text-xs text-muted-foreground">
                          Duration: {step.duration}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Roadmaps;