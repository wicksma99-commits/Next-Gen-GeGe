import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Users, Briefcase, BookOpen, Star, ChevronRight, X } from "lucide-react";

const STEPS = [
  {
    icon: Star,
    title: "Welcome to GeGe!",
    description: "Your ultimate student companion for learning, connecting, and growing together.",
    color: "text-highlight-500",
  },
  {
    icon: Users,
    title: "Join Study Circles",
    description: "Connect with students from your institution, department, or interests. Share notes and study together.",
    color: "text-brand-900",
  },
  {
    icon: Briefcase,
    title: "Find Opportunities",
    description: "Discover scholarships, internships, jobs, and competitions tailored for students.",
    color: "text-emerald-500",
  },
  {
    icon: BookOpen,
    title: "Learn & Contribute",
    description: "Ask questions, share resources, and help others. Earn rewards while building your knowledge.",
    color: "text-cyan-600",
  },
];

export default function OnboardingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem("gege_onboarding_seen");
    if (!hasSeenOnboarding) {
      setIsOpen(true);
    }
  }, []);

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    localStorage.setItem("gege_onboarding_seen", "true");
    setIsOpen(false);
  };

  const handleSkip = () => {
    handleComplete();
  };

  const step = STEPS[currentStep];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="sr-only">Welcome to GeGe</DialogTitle>
        </DialogHeader>

        <div className="text-center">
          <div className={`w-16 h-16 rounded-2xl bg-current/10 ${step.color} grid place-items-center mx-auto mb-4`}>
            <step.icon size={32} />
          </div>

          <h2 className="text-xl font-bold text-heading mb-2">{step.title}</h2>
          <p className="text-muted-foreground text-sm leading-relaxed mb-6">{step.description}</p>

          {/* Progress dots */}
          <div className="flex justify-center gap-2 mb-6">
            {STEPS.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === currentStep ? "bg-highlight-500" : "bg-muted"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={handleSkip}
              className="flex-1"
            >
              Skip
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1 bg-highlight-500 hover:bg-highlight-600"
            >
              {currentStep === STEPS.length - 1 ? "Get Started" : "Next"}
              <ChevronRight size={16} className="ml-1" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}