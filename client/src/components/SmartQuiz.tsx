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
  { id: 1, title: "Contacto", icon: UserCircle },
  { id: 2, title: "Empresa", icon: Factory },
  { id: 3, title: "Proyecto", icon: TrendingUp },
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
        // El botón en el paso 3 es de tipo submit, react-hook-form manejará la validación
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
    // Validamos manualmente los campos del paso 3 para asegurar que no se envíe vacío
    const isValid = await form.trigger(["knowsMaquila", "investmentRange", "timeline", "productionDestination"]);
    
    if (!isValid) {
      toast({
        variant: "destructive",
        title: "Campos incompletos",
        description: "Por favor complete todos los campos requeridos en el paso 3 antes de enviar.",
      });
      return;
    }

    createLead.mutate(data, {
      onSuccess: () => {
        setIsSuccess(true);
        toast({
          title: "Formulario enviado",
          description: "Muchas gracias, nos pondremos en contacto con ustedes a la brevedad posible.",
        });
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Error al enviar",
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
        <h2 className="text-3xl font-display text-slate-900 mb-6 uppercase tracking-tight">Formulario enviado</h2>
        <p className="text-slate-600 text-lg mb-10 font-light leading-relaxed">
          Muchas gracias nos podremos en contacto con ustedes en la brevedad posible.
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
          Volver al inicio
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
              Paso {currentStep} de 3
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
                      <Label className="text-slate-700 font-medium">Nombre y Apellido</Label>
                      <Input 
                        {...form.register("name")} 
                        placeholder="Ej. Juan Pérez" 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                      {form.formState.errors.name && <p className="text-red-500 text-xs mt-1">{form.formState.errors.name.message}</p>}
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Cargo / Relación con la Empresa</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("role", val)} 
                        defaultValue={form.getValues("role")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Seleccione su cargo" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="owner">Propietario / Socio</SelectItem>
                          <SelectItem value="manager">Gerente / Director</SelectItem>
                          <SelectItem value="employee">Empleado</SelectItem>
                          <SelectItem value="advisor">Contador / Asesor externo</SelectItem>
                          <SelectItem value="other">Otro (especificar)</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.watch("role") === "other" && (
                        <Input 
                          {...form.register("roleDetail")} 
                          placeholder="Especifique su cargo" 
                          className="mt-3 h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all" 
                        />
                      )}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Teléfono / WhatsApp</Label>
                      <Input 
                        {...form.register("phone")} 
                        placeholder="+595 ..." 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Correo electrónico</Label>
                      <Input 
                        {...form.register("email")} 
                        type="email" 
                        placeholder="email@empresa.com" 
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
                      <Label className="text-slate-700 font-medium">Nombre de la Empresa</Label>
                      <Input 
                        {...form.register("companyName")} 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">País de la Matriz / Casa Central</Label>
                      <Input 
                        {...form.register("headquartersCountry")} 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Sitio Web (si posee)</Label>
                      <Input 
                        {...form.register("website")} 
                        placeholder="www.empresa.com" 
                        className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                      />
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Industria / Sector</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("sector", val)} 
                        defaultValue={form.getValues("sector")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Seleccione sector" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                          <SelectItem value="agri">Agricultura y Ganadería</SelectItem>
                          <SelectItem value="food">Alimentos y Bebidas</SelectItem>
                          <SelectItem value="auto">Automotriz y Transporte</SelectItem>
                          <SelectItem value="finance">Banca y Finanzas</SelectItem>
                          <SelectItem value="retail">Comercio Minorista (Retail)</SelectItem>
                          <SelectItem value="construction">Construcción e Inmobiliaria</SelectItem>
                          <SelectItem value="consulting">Consultoría y Servicios Profesionales</SelectItem>
                          <SelectItem value="edu">Educación</SelectItem>
                          <SelectItem value="energy">Energía y Recursos Naturales</SelectItem>
                          <SelectItem value="media">Entretenimiento y Medios</SelectItem>
                          <SelectItem value="pharma">Farmacéutica y Salud</SelectItem>
                          <SelectItem value="gov">Gobierno y Sector Público</SelectItem>
                          <SelectItem value="tourism">Hostelería y Turismo</SelectItem>
                          <SelectItem value="logistics">Logística y Cadena de Suministro</SelectItem>
                          <SelectItem value="mfg">Manufactura e Industrial</SelectItem>
                          <SelectItem value="marketing">Marketing y Publicidad</SelectItem>
                          <SelectItem value="chem">Plásticos, Caucho y Químicos</SelectItem>
                          <SelectItem value="insurance">Seguros</SelectItem>
                          <SelectItem value="it">Software y Tecnología (IT)</SelectItem>
                          <SelectItem value="telco">Telecomunicaciones</SelectItem>
                          <SelectItem value="textile">Textil y Moda</SelectItem>
                          <SelectItem value="other">Otros (especificar)</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.watch("sector") === "other" && (
                        <Input 
                          {...form.register("sectorDetail")} 
                          placeholder="Especifique sector" 
                          className="mt-3 h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all" 
                        />
                      )}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <Label className="text-slate-700 font-medium">Descripción breve del producto que fabrican / desean fabricar</Label>
                    <Input 
                      {...form.register("productDescription")} 
                      placeholder="Breve descripción..." 
                      className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all"
                    />
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">¿Conoce la Ley de Maquila de Paraguay?</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("knowsMaquila", val)}
                        defaultValue={form.getValues("knowsMaquila")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Seleccione una opción" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="yes">Sí</SelectItem>
                          <SelectItem value="no">No</SelectItem>
                          <SelectItem value="basic">Tengo nociones básicas</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.knowsMaquila && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.knowsMaquila.message}</p>
                      )}
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Monto estimado de inversión (USD)</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("investmentRange", val)}
                        defaultValue={form.getValues("investmentRange")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Rango de inversión" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="<500k">&lt; 500.000</SelectItem>
                          <SelectItem value="500k-1m">500.000 – 1.000.000</SelectItem>
                          <SelectItem value="1m-2.5m">1.000.000 – 2.500.000</SelectItem>
                          <SelectItem value="2.5m-5m">2.500.000 – 5.000.000</SelectItem>
                          <SelectItem value="5m-10m">5.000.000 – 10.000.000</SelectItem>
                          <SelectItem value=">10m">&gt; 10.000.000</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.investmentRange && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.investmentRange.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Fecha estimada para iniciar operaciones</Label>
                      <Select 
                        onValueChange={(val) => form.setValue("timeline", val)}
                        defaultValue={form.getValues("timeline")}
                      >
                        <SelectTrigger className="h-12 bg-slate-50 border-slate-200 focus:ring-2 focus:ring-sky-500/20 transition-all">
                          <SelectValue placeholder="Fecha estimada" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="6m">Próximos 6 meses</SelectItem>
                          <SelectItem value="6-12m">6 – 12 meses</SelectItem>
                          <SelectItem value=">12m">Más de 12 meses</SelectItem>
                        </SelectContent>
                      </Select>
                      {form.formState.errors.timeline && (
                        <p className="text-red-500 text-xs mt-1">{form.formState.errors.timeline.message}</p>
                      )}
                    </div>
                    <div className="space-y-3">
                      <Label className="text-slate-700 font-medium">Destino de la producción (país/es)</Label>
                      <Input 
                        {...form.register("productionDestination")} 
                        placeholder="Ej. Brasil, Argentina, Europa" 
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
              <ChevronLeft className="w-4 h-4 mr-2" /> Atrás
            </Button>

            {currentStep < 3 ? (
              <Button
                type="button"
                onClick={nextStep}
                className="px-8 h-12 bg-slate-900 hover:bg-slate-800 text-white uppercase tracking-wide font-medium"
              >
                Siguiente <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                type="submit"
                disabled={createLead.isPending}
                className="px-8 h-12 bg-sky-600 hover:bg-sky-700 text-white uppercase tracking-wide font-medium shadow-lg shadow-sky-900/20"
              >
                {createLead.isPending ? "Enviando..." : "Obtener Reporte de Factibilidad"}
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
