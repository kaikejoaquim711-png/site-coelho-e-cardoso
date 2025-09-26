import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Contact = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-center mb-4">Contato</h2>
      <p className="text-center text-muted-foreground mb-12">
        Entre em contato conosco ou visite nosso restaurante
      </p>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Formulário de Contato */}
        <div>
          <h3 className="text-2xl font-bold mb-6">Envie sua Mensagem</h3>
          <form className="space-y-6">
            <div>
              <Input placeholder="Seu nome" />
            </div>
            <div>
              <Input type="email" placeholder="Seu e-mail" />
            </div>
            <div>
              <Input placeholder="Assunto" />
            </div>
            <div>
              <Textarea 
                placeholder="Sua mensagem" 
                className="min-h-[150px]" 
              />
            </div>
            <Button className="w-full">Enviar Mensagem</Button>
          </form>
        </div>

        {/* Informações de Contato */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold mb-6">Informações</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <MapPin className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-medium">Endereço</h4>
                  <p className="text-muted-foreground">
                    Av. Paulista, 1000 - Bela Vista
                    <br />
                    São Paulo - SP, 01310-100
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Phone className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-medium">Telefone</h4>
                  <p className="text-muted-foreground">(11) 3000-1000</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-medium">E-mail</h4>
                  <p className="text-muted-foreground">contato@bellavista.com.br</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Clock className="w-6 h-6 text-primary mt-1" />
                <div>
                  <h4 className="font-medium">Horário de Funcionamento</h4>
                  <p className="text-muted-foreground">
                    Segunda a Sexta: 12h às 23h
                    <br />
                    Sábado e Domingo: 12h às 00h
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mapa */}
          <div className="aspect-video rounded-lg overflow-hidden border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.0991311905257!2d-46.65259332375092!3d-23.564617378559093!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0x63b9d5d52c4aaab3!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2001310-100!5e0!3m2!1spt-BR!2sbr!4v1695689854793!5m2!1spt-BR!2sbr"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );
};