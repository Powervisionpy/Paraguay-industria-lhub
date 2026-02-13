import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLeadSchema } from "@shared/schema";
import type { InsertLead } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Factory, 
  Zap, 
  TrendingUp, 
  UserCircle 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const steps = [
  { id: 1, title: "Investment Profile", icon: Factory },
  { id: 2, title: "Technical Reqs", icon: Zap },
  { id: 3, title: "Fiscal & Timeline", icon: TrendingUp },
  { id: 4, title: "Validation", icon: UserCircle },
];

export function SmartQuiz() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const createLead = useCreateLead();

  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      capitalOrigin: "",
      projectType: "",
      sector: "",
      certifications: "",
      powerRequirement: "",
      surfaceArea: "",
      fiscalRegime: "",
      investmentRange: "",
      timeline: "",
      role: "",
      linkedInUrl: "",
      email: "",
      name: "",
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof InsertLead)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ["capitalOrigin", "projectType"];
        break;
      case 2:
        fieldsToValidate = ["sector", "powerRequirement", "surfaceArea"];
        break;
      case 3:
        fieldsToValidate = ["fiscalRegime", "investmentRange", "timeline"];
        break;
      case 4:
        // Final submission handles this
        break;
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 4));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = (data: InsertLead) => {
    createLead.mutate(data, {
      onSuccess: () => {
        setIsSuccess(true);
        toast({
          title: "Assessment Received",
          description: "Our team is analyzing your profile. Expect a report shortly.",
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Submission Failed",
          description: error.message,
        });
      },
    });
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-2xl mx-auto p-8 bg-white shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center mb-6">
          <CheckCircle2 className="w-20 h-20 text-emerald-600" />
        </div>
        <h2 className="text-3xl font-display text-slate-900 mb-4">Assessment Sent</h2>
        <p className="text-slate-600 text-lg mb-8">
          Your industrial profile has been securely transmitted to our analytics team.
          We will contact you within 24 hours with a preliminary feasibility report.
        </p>
        <Button 
          variant="outline" 
          onClick={() => {
            setIsSuccess(false);
            setCurrentStep(1);
            form.reset();
          }}
          className="uppercase tracking-widest"
        >
          Start New Assessment
        </Button>
      </div>
    );
  }

  const ProgressIcon = steps[currentStep - 1].icon;

  return (
    <div className="w-full max-w-4xl mx-auto bg-white shadow-2xl border border-slate-100 overflow-hidden relative">
      {/* Progress Header */}
      <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-slate-800 p-2 rounded">
            <ProgressIcon className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Step {currentStep} of 4
            </div>
            <h2 className="text-xl font-display uppercase tracking-wider">
              {steps[currentStep - 1].title}
            </h2>
          </div>
        </div>
        <div className="hidden md:flex gap-2">
          {steps.map((s) => (
            <div 
              key={s.id} 
              className={`h-1.5 w-8 rounded-full transition-colors duration-300 ${
                s.id <= currentStep ? "bg-sky-500" : "bg-slate-700"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="p-8">
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="min-h-[300px]"
            >
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Capital Origin</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("capitalOrigin", val)}
                        defaultValue={form.getValues("capitalOrigin")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                          <SelectValue placeholder="Select region" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="brazil">Brazil</SelectItem>
                          <SelectItem value="argentina">Argentina</SelectItem>
                          <SelectItem value="europe">Europe</SelectItem>
                          <SelectItem value="asia">Asia</SelectItem>
                          <SelectItem value="usa">USA/Canada</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.capitalOrigin && (
                        <p className="text-red-500 text-sm">{form.formState.errors.capitalOrigin.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Project Type</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("projectType", val)}
                        defaultValue={form.getValues("projectType")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="greenfield">Greenfield Plant</SelectItem>
                          <SelectItem value="nearshoring">Nearshoring Hub</SelectItem>
                          <SelectItem value="logistics">Logistics/Distribution</SelectItem>
                          <SelectItem value="expansion">Regional Expansion</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.projectType && (
                        <p className="text-red-500 text-sm">{form.formState.errors.projectType.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Industrial Sector</Label>
                    <Select 
                      onValueChange={(val) => form.setValue("sector", val)}
                      defaultValue={form.getValues("sector")}
                    >
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                        <SelectValue placeholder="Choose sector" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pharma">Pharmaceuticals & Chemicals</SelectItem>
                        <SelectItem value="machinery">Machinery & Metals</SelectItem>
                        <SelectItem value="plastics">Plastics & Manufacturing</SelectItem>
                        <SelectItem value="textiles">Textiles & Apparel</SelectItem>
                        <SelectItem value="food">Food & Beverage</SelectItem>
                        <SelectItem value="tech">Technology & Assembly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Power Requirement</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("powerRequirement", val)}
                        defaultValue={form.getValues("powerRequirement")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                          <SelectValue placeholder="Energy Needs" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="low">Low (&lt; 1 MW)</SelectItem>
                          <SelectItem value="medium">Medium (1-5 MW)</SelectItem>
                          <SelectItem value="high">High (5-20 MW)</SelectItem>
                          <SelectItem value="intensive">Energy Intensive (&gt; 20 MW)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Required Surface Area</Label>
                      <Input 
                        {...form.register("surfaceArea")}
                        placeholder="e.g. 5,000 sqm"
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Certifications Required (Optional)</Label>
                    <Input 
                      {...form.register("certifications")}
                      placeholder="ISO 9001, GMP, LEED, etc."
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Preferred Fiscal Regime</Label>
                    <Select 
                      onValueChange={(val) => form.setValue("fiscalRegime", val)}
                      defaultValue={form.getValues("fiscalRegime")}
                    >
                      <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                        <SelectValue placeholder="Select regime" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="maquila">Maquila (1% Tax on Export)</SelectItem>
                        <SelectItem value="law6090">Law 60/90 (Tax Exemptions)</SelectItem>
                        <SelectItem value="freezone">Free Trade Zone</SelectItem>
                        <SelectItem value="unsure">Unsure / Need Advisory</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Investment Range (USD)</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("investmentRange", val)}
                        defaultValue={form.getValues("investmentRange")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                          <SelectValue placeholder="Select range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="under_1m">&lt; $1M</SelectItem>
                          <SelectItem value="1m_5m">$1M - $5M</SelectItem>
                          <SelectItem value="5m_20m">$5M - $20M</SelectItem>
                          <SelectItem value="20m_plus">&gt; $20M</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label>Project Timeline</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("timeline", val)}
                        defaultValue={form.getValues("timeline")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900">
                          <SelectValue placeholder="Start date" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediate</SelectItem>
                          <SelectItem value="6_months">Next 6 Months</SelectItem>
                          <SelectItem value="1_year">Within 1 Year</SelectItem>
                          <SelectItem value="exploratory">Exploratory Phase</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Full Name</Label>
                      <Input 
                        {...form.register("name")}
                        placeholder="John Doe"
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900"
                      />
                      {form.formState.errors.name && (
                        <p className="text-red-500 text-sm">{form.formState.errors.name.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Business Email</Label>
                      <Input 
                        {...form.register("email")}
                        type="email"
                        placeholder="john@company.com"
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900"
                      />
                      {form.formState.errors.email && (
                        <p className="text-red-500 text-sm">{form.formState.errors.email.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Job Role / Title</Label>
                      <Input 
                        {...form.register("role")}
                        placeholder="CEO, Operations Manager"
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900"
                      />
                      {form.formState.errors.role && (
                        <p className="text-red-500 text-sm">{form.formState.errors.role.message}</p>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>LinkedIn Profile URL</Label>
                      <Input 
                        {...form.register("linkedInUrl")}
                        placeholder="https://linkedin.com/in/..."
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-slate-900"
                      />
                      {form.formState.errors.linkedInUrl && (
                        <p className="text-red-500 text-sm">{form.formState.errors.linkedInUrl.message}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-between pt-6 border-t border-slate-100">
            <Button
              type="button"
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1 || createLead.isPending}
              className="px-6 h-12 uppercase tracking-wide font-medium"
            >
              <ChevronLeft className="w-4 h-4 mr-2" /> Back
            </Button>

            {currentStep < 4 ? (
              <Button
                type="button"
                onClick={nextStep}
                className="px-8 h-12 bg-slate-900 hover:bg-slate-800 text-white uppercase tracking-wide font-medium"
              >
                Next Step <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={createLead.isPending}
                className="px-8 h-12 bg-sky-600 hover:bg-sky-700 text-white uppercase tracking-wide font-medium shadow-lg shadow-sky-900/20"
              >
                {createLead.isPending ? "Submitting..." : "Get Feasibility Report"}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
