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
  TrendingUp, 
  UserCircle 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

const steps = [
  { id: 1, title: "Contact", icon: UserCircle },
  { id: 2, title: "Company", icon: Factory },
  { id: 3, title: "Project", icon: TrendingUp },
];

export function SmartQuiz() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  const createLead = useCreateLead();

  const form = useForm<InsertLead>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      role: "",
      roleDetail: "",
      phone: "",
      email: "",
      companyName: "",
      headquartersCountry: "",
      website: "",
      sector: "",
      sectorDetail: "",
      productDescription: "",
      knowsMaquila: "",
      investmentRange: "",
      timeline: "",
      productionDestination: "",
    },
    mode: "onChange",
  });

  const nextStep = async () => {
    let fieldsToValidate: (keyof InsertLead)[] = [];
    
    switch (currentStep) {
      case 1:
        fieldsToValidate = ["name", "role", "phone", "email"];
        break;
      case 2:
        fieldsToValidate = ["companyName", "headquartersCountry", "sector", "productDescription"];
        break;
      case 3:
        return;
    }

    const isValid = await form.trigger(fieldsToValidate);
    if (isValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: InsertLead) => {
    const isValid = await form.trigger(["knowsMaquila", "investmentRange", "timeline", "productionDestination"]);
    
    if (!isValid) {
      toast({
        variant: "destructive",
        title: "Incomplete fields",
        description: "Please complete all required fields in step 3 before submitting.",
      });
      return;
    }

    createLead.mutate(data, {
      onSuccess: () => {
        setIsSuccess(true);
        toast({
          title: "Form submitted",
          description: "Thank you very much, we will contact you as soon as possible.",
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Submission error",
          description: error.message,
        });
      },
    });
  };

  if (isSuccess) {
    return (
      <div className="w-full max-w-2xl mx-auto p-12 bg-white shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in duration-500">
        <div className="flex justify-center mb-8">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-12 h-12 text-emerald-600" />
          </div>
        </div>
        <h2 className="text-3xl font-display text-slate-900 mb-6 uppercase tracking-tight">Form Submitted</h2>
        <p className="text-slate-600 text-lg mb-10 font-light leading-relaxed">
          Thank you very much, we will contact you as soon as possible.
        </p>
        <Button 
          variant="outline" 
          onClick={() => {
            setIsSuccess(false);
            setCurrentStep(1);
            form.reset();
          }}
          className="uppercase tracking-widest px-8 py-6 h-auto border-slate-200 hover:bg-slate-50 transition-all"
        >
          Back to Start
        </Button>
      </div>
    );
  }

  const ProgressIcon = steps[currentStep - 1].icon;

  return (
    <div className="w-full max-w-4xl mx-auto bg-white shadow-2xl border border-slate-100 overflow-hidden relative">
      <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="bg-slate-800 p-2 rounded">
            <ProgressIcon className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <div className="text-xs text-slate-400 uppercase tracking-widest mb-1">
              Step {currentStep} of 3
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
              className="min-h-[400px]"
            >
              {currentStep === 1 && (
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">First and Last Name</Label>
                      <Input 
                        {...form.register("name")} 
                        placeholder="e.g., John Smith" 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                      {form.formState.errors.name && <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>}
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Role / Relationship with Company</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("role", val)} 
                        defaultValue={form.getValues("role")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Select your role" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="owner">Owner / Partner</SelectItem>
                          <SelectItem value="manager">Manager / Director</SelectItem>
                          <SelectItem value="employee">Employee</SelectItem>
                          <SelectItem value="advisor">Accountant / External Advisor</SelectItem>
                          <SelectItem value="other">Other (specify)</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.watch("role") === "other" && (
                        <Input 
                          {...form.register("roleDetail")} 
                          placeholder="Specify your role" 
                          className="mt-3 h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all" 
                        />
                      )}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Phone / WhatsApp</Label>
                      <Input 
                        {...form.register("phone")} 
                        placeholder="+1 ..." 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Email address</Label>
                      <Input 
                        {...form.register("email")} 
                        type="email" 
                        placeholder="email@company.com" 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Company Name</Label>
                      <Input 
                        {...form.register("companyName")} 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Headquarters Country</Label>
                      <Input 
                        {...form.register("headquartersCountry")} 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Website (if applicable)</Label>
                      <Input 
                        {...form.register("website")} 
                        placeholder="www.company.com" 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Industry / Sector</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("sector", val)} 
                        defaultValue={form.getValues("sector")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Select sector" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                          <SelectItem value="agri">Agriculture & Livestock</SelectItem>
                          <SelectItem value="food">Food & Beverages</SelectItem>
                          <SelectItem value="auto">Automotive & Transport</SelectItem>
                          <SelectItem value="finance">Banking & Finance</SelectItem>
                          <SelectItem value="retail">Retail</SelectItem>
                          <SelectItem value="construction">Construction & Real Estate</SelectItem>
                          <SelectItem value="consulting">Consulting & Professional Services</SelectItem>
                          <SelectItem value="edu">Education</SelectItem>
                          <SelectItem value="energy">Energy & Natural Resources</SelectItem>
                          <SelectItem value="media">Media & Entertainment</SelectItem>
                          <SelectItem value="pharma">Pharma & Healthcare</SelectItem>
                          <SelectItem value="gov">Government & Public Sector</SelectItem>
                          <SelectItem value="tourism">Tourism & Hospitality</SelectItem>
                          <SelectItem value="logistics">Logistics & Supply Chain</SelectItem>
                          <SelectItem value="mfg">Manufacturing & Industrial</SelectItem>
                          <SelectItem value="marketing">Marketing & Advertising</SelectItem>
                          <SelectItem value="chem">Plastics, Rubber & Chemicals</SelectItem>
                          <SelectItem value="insurance">Insurance</SelectItem>
                          <SelectItem value="it">Software & Technology (IT)</SelectItem>
                          <SelectItem value="telco">Telecommunications</SelectItem>
                          <SelectItem value="textile">Textiles & Fashion</SelectItem>
                          <SelectItem value="other">Other (specify)</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.watch("sector") === "other" && (
                        <Input 
                          {...form.register("sectorDetail")} 
                          placeholder="Specify sector" 
                          className="mt-3 h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all" 
                        />
                      )}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-medium">Brief description of the product you manufacture / wish to manufacture</Label>
                    <Input 
                      {...form.register("productDescription")} 
                      placeholder="Short description..." 
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Do you know Paraguay's Maquila Law?</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("knowsMaquila", val)}
                        defaultValue={form.getValues("knowsMaquila")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Select an option" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="yes">Yes</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                          <SelectItem value="basic">I have basic knowledge</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.knowsMaquila && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.knowsMaquila.message}</p>
                      )}
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Estimated investment amount (USD)</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("investmentRange", val)}
                        defaultValue={form.getValues("investmentRange")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Investment range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="<500k">&lt; 500,000</SelectItem>
                          <SelectItem value="500k-1m">500,000 – 1,000,000</SelectItem>
                          <SelectItem value="1m-2.5m">1,000,000 – 2,500,000</SelectItem>
                          <SelectItem value="2.5m-5m">2,500,000 – 5,000,000</SelectItem>
                          <SelectItem value="5m-10m">5,000,000 – 10,000,000</SelectItem>
                          <SelectItem value=">10m">&gt; 10,000,000</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.investmentRange && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.investmentRange.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Estimated date to start operations</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("timeline", val)}
                        defaultValue={form.getValues("timeline")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Estimated date" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6m">Next 6 months</SelectItem>
                          <SelectItem value="6-12m">6 – 12 months</SelectItem>
                          <SelectItem value=">12m">More than 12 months</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.timeline && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.timeline.message}</p>
                      )}
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Production destination (country/ies)</Label>
                      <Input 
                        {...form.register("productionDestination")} 
                        placeholder="e.g., Brazil, Argentina, Europe" 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                      {form.formState.errors.productionDestination && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.productionDestination.message}</p>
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

            {currentStep < 3 ? (
              <Button
                type="button"
                onClick={nextStep}
                className="px-8 h-12 bg-slate-900 hover:bg-slate-800 text-white uppercase tracking-wide font-medium"
              >
                Next <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={createLead.isPending}
                className="px-8 h-12 bg-sky-600 hover:bg-sky-700 text-white uppercase tracking-wide font-medium shadow-lg shadow-sky-900/20"
              >
                {createLead.isPending ? "Sending..." : "Get Feasibility Report"}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
