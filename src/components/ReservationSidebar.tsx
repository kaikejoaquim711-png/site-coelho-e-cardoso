import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { 
  CalendarIcon, 
  Clock, 
  Users, 
  User, 
  Phone, 
  Mail, 
  MessageSquare,
  CheckCircle 
} from "lucide-react";
import { toast } from "sonner";

interface Table {
  id: string;
  number: number;
  capacity: number;
  type: "circle" | "square";
  status: "available" | "occupied" | "reserved";
  position: { x: number; y: number };
}

interface ReservationSidebarProps {
  selectedTable: Table | null;
  onReservationComplete: () => void;
}

const reservationSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(10, "Telefone deve ter pelo menos 10 dígitos"),
  date: z.date({ required_error: "Selecione uma data" }),
  time: z.string().min(1, "Selecione um horário"),
  guests: z.string().min(1, "Selecione o número de pessoas"),
  notes: z.string().optional(),
});

type ReservationForm = z.infer<typeof reservationSchema>;

const timeSlots = [
  "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", 
  "21:00", "21:30", "22:00", "22:30"
];

export const ReservationSidebar = ({ selectedTable, onReservationComplete }: ReservationSidebarProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ReservationForm>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      time: "",
      guests: selectedTable ? selectedTable.capacity.toString() : "",
      notes: "",
    },
  });

  const onSubmit = async (data: ReservationForm) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    toast.success("Reserva confirmada!", {
      description: `Mesa ${selectedTable?.number} reservada para ${format(data.date, "dd/MM/yyyy", { locale: ptBR })} às ${data.time}`,
    });
    
    setIsSubmitting(false);
    onReservationComplete();
  };

  if (!selectedTable) {
    return (
      <div className="hidden md:block w-96 bg-card border-l border-border p-6">
        <div className="flex flex-col items-center justify-center h-full text-center">
          <Users size={48} className="text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">Selecione uma Mesa</h3>
          <p className="text-muted-foreground text-sm">
            Escolha uma mesa disponível no mapa para começar sua reserva
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="hidden md:block w-96 bg-card border-l border-border overflow-y-auto">
      <div className="p-6">
        {/* Selected Table Info */}
        <Card className="p-4 mb-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-bold">Mesa {selectedTable.number}</h3>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              <Users size={12} className="mr-1" />
              Até {selectedTable.capacity} pessoas
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Mesa {selectedTable.type === "circle" ? "redonda" : "retangular"} • Área principal do restaurante
          </p>
        </Card>

        {/* Reservation Form */}
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {/* Personal Information */}
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <User size={16} />
                Dados Pessoais
              </h4>
              
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nome Completo</FormLabel>
                    <FormControl>
                      <Input placeholder="Seu nome completo" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="seu@email.com" type="email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Telefone</FormLabel>
                    <FormControl>
                      <Input placeholder="(11) 99999-9999" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            {/* Reservation Details */}
            <div className="space-y-4">
              <h4 className="font-semibold flex items-center gap-2">
                <CalendarIcon size={16} />
                Detalhes da Reserva
              </h4>

              <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Data</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {field.value ? (
                              format(field.value, "dd/MM/yyyy", { locale: ptBR })
                            ) : (
                              "Selecione uma data"
                            )}
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          disabled={(date) => date < new Date()}
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="time"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Horário</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <Clock className="mr-2 h-4 w-4" />
                          <SelectValue placeholder="Selecione o horário" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="guests"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Número de Pessoas</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <Users className="mr-2 h-4 w-4" />
                          <SelectValue placeholder="Quantas pessoas?" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Array.from({ length: selectedTable.capacity }, (_, i) => i + 1).map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "pessoa" : "pessoas"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Observações (Opcional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Aniversário, alergia alimentar, etc..."
                        className="resize-none"
                        rows={3}
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-foreground border-t-transparent mr-2" />
                  Confirmando...
                </>
              ) : (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  Confirmar Reserva
                </>
              )}
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};