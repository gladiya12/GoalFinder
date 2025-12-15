import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { ArrowLeft, ArrowRight, GraduationCap, Target, CheckCircle2 } from "lucide-react";

// Questions for 10th Graduated students
const QUESTIONS_10TH = [
  {
    id: "interest_area",
    question: "Which area interests you the most?",
    options: [
      { value: "science", label: "Science - Experiments, discoveries, how things work" },
      { value: "arts", label: "Arts - Languages, history, creativity" },
      { value: "commerce", label: "Commerce - Money, business, trade" },
      { value: "technical", label: "Technical/Diploma - Hands-on skills, practical work" },
    ],
  },
  {
    id: "learning_preference",
    question: "How do you prefer to learn?",
    options: [
      { value: "theory", label: "Theory-based - Reading books, understanding concepts" },
      { value: "practical", label: "Practical-based - Doing experiments, hands-on work" },
    ],
  },
  {
    id: "career_goal",
    question: "What type of job attracts you?",
    options: [
      { value: "government", label: "Government job - Stable salary, job security" },
      { value: "private", label: "Private job - Growth opportunities, higher salary" },
      { value: "skill_based", label: "Skill-based work - Freelancing, own business" },
    ],
  },
  {
    id: "study_duration",
    question: "How long are you willing to study after 10th?",
    options: [
      { value: "short", label: "Short-term (2-3 years) - Diploma, ITI" },
      { value: "long", label: "Long-term (5+ years) - Degree, professional courses" },
    ],
  },
  {
    id: "work_preference",
    question: "What type of work environment do you prefer?",
    options: [
      { value: "desk", label: "Desk work - Office, computer-based" },
      { value: "field", label: "Field work - Travel, outdoor activities" },
      { value: "mixed", label: "Mixed - Both desk and field work" },
    ],
  },
];

// Questions for 12th Graduated students
const QUESTIONS_12TH = [
  {
    id: "stream_studied",
    question: "Which stream did you study in 12th?",
    options: [
      { value: "science_pcm", label: "Science (PCM) - Physics, Chemistry, Maths" },
      { value: "science_pcb", label: "Science (PCB) - Physics, Chemistry, Biology" },
      { value: "commerce", label: "Commerce - Accounts, Business Studies" },
      { value: "arts", label: "Arts/Humanities - History, Political Science, Languages" },
    ],
  },
  {
    id: "interest_type",
    question: "What type of work interests you?",
    options: [
      { value: "technical", label: "Technical - Engineering, coding, machines" },
      { value: "analytical", label: "Analytical - Data, research, finance" },
      { value: "creative", label: "Creative - Design, writing, media" },
      { value: "social", label: "Social service - Teaching, healthcare, helping others" },
    ],
  },
  {
    id: "career_preference",
    question: "What is your career preference?",
    options: [
      { value: "government", label: "Government job - Stability, security" },
      { value: "private", label: "Private sector - Corporate jobs, startups" },
      { value: "higher_studies", label: "Higher studies - Masters, PhD, research" },
    ],
  },
  {
    id: "learning_style",
    question: "What is your learning style preference?",
    options: [
      { value: "exam_oriented", label: "Exam-oriented - Competitive exams, certifications" },
      { value: "skill_oriented", label: "Skill-oriented - Practical skills, projects" },
    ],
  },
  {
    id: "work_environment",
    question: "Preferred work environment?",
    options: [
      { value: "office", label: "Office - Desk job, 9-5 schedule" },
      { value: "field", label: "Field - Travel, outdoor work" },
      { value: "mixed", label: "Mixed - Combination of both" },
    ],
  },
];

// Career recommendations based on answers
const generateRecommendations = (qualification: string, answers: Record<string, string>) => {
  const recommendations: Array<{
    stream: string;
    course: string;
    careers: string[];
    reason: string;
    roadmap: string[];
  }> = [];

  if (qualification === "10th") {
    const { interest_area, learning_preference, career_goal, study_duration } = answers;

    if (interest_area === "science" && study_duration === "long") {
      recommendations.push({
        stream: "Science (PCM/PCB)",
        course: "11th-12th Science → Engineering/Medical",
        careers: ["Software Engineer", "Doctor", "Data Scientist", "Research Scientist"],
        reason: "Your interest in science and willingness for long-term study makes you ideal for professional courses.",
        roadmap: ["Complete 11th-12th in Science", "Prepare for JEE/NEET", "Join B.Tech/MBBS", "Internships & Placement"],
      });
    }

    if (interest_area === "technical" || (learning_preference === "practical" && study_duration === "short")) {
      recommendations.push({
        stream: "Diploma/ITI",
        course: "Polytechnic Diploma / ITI Course",
        careers: ["Technician", "Electrician", "Mechanic", "Supervisor"],
        reason: "Your preference for practical work and short-term study fits perfectly with diploma courses.",
        roadmap: ["Join Polytechnic/ITI after 10th", "Complete 2-3 year course", "Campus placement or apprenticeship", "Work & grow in industry"],
      });
    }

    if (interest_area === "commerce") {
      recommendations.push({
        stream: "Commerce",
        course: "11th-12th Commerce → B.Com/BBA",
        careers: ["Accountant", "Bank Manager", "Business Owner", "Financial Analyst"],
        reason: "Your interest in business and commerce opens doors to finance and management careers.",
        roadmap: ["Complete 11th-12th Commerce", "Pursue B.Com/BBA", "Learn Tally, GST, Banking", "Join banks or start business"],
      });
    }

    if (interest_area === "arts") {
      recommendations.push({
        stream: "Arts/Humanities",
        course: "11th-12th Arts → BA/Government Exams",
        careers: ["Teacher", "Lawyer", "Civil Servant", "Journalist"],
        reason: "Arts stream is perfect for government exams and creative careers.",
        roadmap: ["Complete 11th-12th Arts", "Pursue BA in your interest", "Prepare for UPSC/TNPSC", "Join government service"],
      });
    }

    if (career_goal === "government") {
      recommendations.push({
        stream: "Government Jobs Path",
        course: "Any stream + Competitive Exam Prep",
        careers: ["Group-1/2/4 Officer", "Police", "Railways", "Bank Clerk"],
        reason: "Your preference for stable government jobs can be achieved through competitive exams.",
        roadmap: ["Complete 12th in any stream", "Start exam preparation", "Apply for TNPSC/SSC/RRB", "Clear exam & join service"],
      });
    }
  } else {
    // 12th Graduated
    const { stream_studied, interest_type, career_preference, learning_style } = answers;

    if (stream_studied === "science_pcm") {
      if (interest_type === "technical") {
        recommendations.push({
          stream: "Engineering",
          course: "B.Tech/B.E. in CSE/ECE/Mechanical",
          careers: ["Software Developer", "Data Scientist", "AI Engineer", "Core Engineer"],
          reason: "PCM with technical interest is perfect for engineering careers.",
          roadmap: ["Join B.Tech in top college", "Learn programming & projects", "Do internships", "Campus placement in IT/Core"],
        });
      }
      if (interest_type === "analytical") {
        recommendations.push({
          stream: "Science & Research",
          course: "B.Sc + M.Sc / Integrated courses",
          careers: ["Researcher", "Data Analyst", "Lab Scientist", "Professor"],
          reason: "Your analytical mindset suits research and data-driven careers.",
          roadmap: ["Join B.Sc in Physics/Maths/Stats", "Pursue M.Sc", "Apply for research positions", "PhD for academic career"],
        });
      }
    }

    if (stream_studied === "science_pcb") {
      recommendations.push({
        stream: "Medical & Healthcare",
        course: "MBBS/BDS/Nursing/Pharmacy",
        careers: ["Doctor", "Dentist", "Nurse", "Pharmacist"],
        reason: "PCB stream opens doors to all healthcare professions.",
        roadmap: ["Prepare for NEET", "Join MBBS/BDS/Nursing", "Complete internship", "Start practice or join hospital"],
      });
      if (interest_type === "social") {
        recommendations.push({
          stream: "Allied Health",
          course: "B.Sc Nursing / Physiotherapy / Lab Tech",
          careers: ["Staff Nurse", "Physiotherapist", "Lab Technician", "Healthcare Manager"],
          reason: "Your social service interest with PCB is ideal for allied health careers.",
          roadmap: ["Join B.Sc Nursing/Allied Health", "Complete clinical training", "Get registered", "Work in hospitals/clinics"],
        });
      }
    }

    if (stream_studied === "commerce") {
      recommendations.push({
        stream: "Commerce & Business",
        course: "B.Com / BBA / CA / CMA",
        careers: ["Chartered Accountant", "Business Manager", "Banker", "Tax Consultant"],
        reason: "Commerce background is perfect for finance and business roles.",
        roadmap: ["Join B.Com/BBA", "Pursue CA/CMA for better prospects", "Internship in firms", "Join corporate or start practice"],
      });
      if (career_preference === "government") {
        recommendations.push({
          stream: "Banking & Government",
          course: "B.Com + Bank/Govt Exam Prep",
          careers: ["Bank PO", "SSC Officer", "Income Tax Officer", "Auditor"],
          reason: "Commerce with government preference is ideal for banking exams.",
          roadmap: ["Complete B.Com", "Prepare for IBPS/SBI/SSC", "Clear written & interview", "Join as officer"],
        });
      }
    }

    if (stream_studied === "arts") {
      recommendations.push({
        stream: "Humanities & Government",
        course: "BA + UPSC/TNPSC Preparation",
        careers: ["IAS/IPS Officer", "Teacher", "Lawyer", "Social Worker"],
        reason: "Arts stream is excellent for civil services and law.",
        roadmap: ["Complete BA in relevant subject", "Start UPSC/TNPSC prep", "Clear prelims & mains", "Join as civil servant"],
      });
      if (interest_type === "creative") {
        recommendations.push({
          stream: "Media & Communication",
          course: "BA in Journalism / Mass Comm / Design",
          careers: ["Journalist", "Content Writer", "Graphic Designer", "Video Editor"],
          reason: "Your creative interest suits media and design careers.",
          roadmap: ["Join BA in Journalism/Design", "Build portfolio", "Internships in media houses", "Freelance or join agency"],
        });
      }
    }

    if (career_preference === "higher_studies") {
      recommendations.push({
        stream: "Research & Academia",
        course: "Masters + PhD / Research Programs",
        careers: ["Professor", "Researcher", "Scientist", "Policy Analyst"],
        reason: "Your interest in higher studies leads to academic and research careers.",
        roadmap: ["Complete undergraduate", "Clear entrance exams (GATE/NET)", "Join M.Tech/M.Sc/MA", "PhD & research positions"],
      });
    }
  }

  // Return top 3 unique recommendations
  return recommendations.slice(0, 3);
};

const Quiz = () => {
  const navigate = useNavigate();
  const [qualification, setQualification] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any>(null);

  const questions = qualification === "10th" ? QUESTIONS_10TH : QUESTIONS_12TH;

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      navigate("/auth");
      return;
    }

    const { data: profileData } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    if (profileData) {
      setProfile(profileData);
    }
  };

  const handleQualificationSelect = (value: string) => {
    setQualification(value);
    setCurrentQuestion(0);
    setAnswers({});
  };

  const handleAnswer = (value: string) => {
    setAnswers({ ...answers, [questions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (!answers[questions[currentQuestion].id]) {
      toast.error("Please select an answer");
      return;
    }
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResults();
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else {
      // Go back to qualification selection
      setQualification(null);
    }
  };

  const calculateResults = async () => {
    setLoading(true);

    try {
      const recommendations = generateRecommendations(qualification!, answers);

      // Update profile
      if (profile) {
        await supabase
          .from("profiles")
          .update({ quiz_completed: true })
          .eq("id", profile.id);
      }

      toast.success("Quiz completed! Here are your recommendations.");
      navigate("/results", { 
        state: { 
          recommendations,
          qualification 
        } 
      });
    } catch (error: any) {
      toast.error("Failed to save results");
    } finally {
      setLoading(false);
    }
  };

  const progress = qualification ? ((currentQuestion + 1) / questions.length) * 100 : 0;

  // Qualification Selection Screen
  if (!qualification) {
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
            <Button variant="outline" size="sm" onClick={() => navigate("/dashboard")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Button>
          </div>
        </nav>

        <main className="container max-w-2xl mx-auto px-4 py-12">
          <div className="mb-8 text-center">
            <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-4">
              <Target className="h-5 w-5 text-accent-foreground" />
              <span className="text-sm font-medium text-accent-foreground">
                Career Discovery Quiz
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-2">Find Your Perfect Career Path</h1>
            <p className="text-muted-foreground">
              Answer a few simple questions to discover the best career options for you
            </p>
          </div>

          <Card className="shadow-hover">
            <CardHeader>
              <CardTitle className="text-xl text-center">
                What is your current qualification?
              </CardTitle>
              <CardDescription className="text-center">
                Select one option to continue
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div
                className="flex items-center gap-4 p-6 rounded-xl border-2 hover:border-primary hover:bg-accent/50 transition-all cursor-pointer group"
                onClick={() => handleQualificationSelect("10th")}
              >
                <div className="bg-primary/10 rounded-full p-3 group-hover:bg-primary/20 transition-colors">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">10th Graduated</h3>
                  <p className="text-sm text-muted-foreground">
                    I have completed my 10th standard and looking for guidance
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>

              <div
                className="flex items-center gap-4 p-6 rounded-xl border-2 hover:border-primary hover:bg-accent/50 transition-all cursor-pointer group"
                onClick={() => handleQualificationSelect("12th")}
              >
                <div className="bg-primary/10 rounded-full p-3 group-hover:bg-primary/20 transition-colors">
                  <CheckCircle2 className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">12th Graduated</h3>
                  <p className="text-sm text-muted-foreground">
                    I have completed my 12th standard and looking for career options
                  </p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  // Quiz Questions Screen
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
          <Button variant="outline" size="sm" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </nav>

      <main className="container max-w-3xl mx-auto px-4 py-12">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-accent px-4 py-2 rounded-full mb-4">
            <Target className="h-5 w-5 text-accent-foreground" />
            <span className="text-sm font-medium text-accent-foreground">
              {qualification === "10th" ? "After 10th" : "After 12th"} Career Quiz
            </span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Find Your Perfect Path</h1>
          <p className="text-muted-foreground">
            Answer honestly - there are no right or wrong answers
          </p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Progress</span>
            <span>
              {currentQuestion + 1} of {questions.length}
            </span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-hero transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <Card className="shadow-hover">
          <CardHeader>
            <CardTitle className="text-xl">
              {questions[currentQuestion].question}
            </CardTitle>
            <CardDescription>Select the option that best describes you</CardDescription>
          </CardHeader>
          <CardContent>
            <RadioGroup
              value={answers[questions[currentQuestion].id] || ""}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {questions[currentQuestion].options.map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                    answers[questions[currentQuestion].id] === option.value
                      ? "border-primary bg-primary/5"
                      : "hover:border-primary/50 hover:bg-accent"
                  }`}
                  onClick={() => handleAnswer(option.value)}
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label
                    htmlFor={option.value}
                    className="flex-1 cursor-pointer font-medium"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrevious}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {currentQuestion === 0 ? "Change Qualification" : "Previous"}
          </Button>

          <Button
            onClick={handleNext}
            disabled={loading}
            className="bg-gradient-hero"
          >
            {loading ? (
              "Calculating..."
            ) : currentQuestion === questions.length - 1 ? (
              "See Results"
            ) : (
              <>
                Next
                <ArrowRight className="h-4 w-4 ml-2" />
              </>
            )}
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Quiz;
