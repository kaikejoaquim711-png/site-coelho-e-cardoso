import { Card, CardContent } from "./ui/card";

export const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-center mb-12">Sobre o Bella Vista</h2>
      
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
          <p className="text-lg text-muted-foreground">
            Bem-vindo ao Bella Vista, onde a excelência culinária encontra o ambiente perfeito. Nossa história começou com uma paixão pela gastronomia de qualidade e o desejo de criar experiências memoráveis.
          </p>
          <p className="text-lg text-muted-foreground">
            Com mais de 15 anos de tradição, nosso restaurante se destaca pela combinação única de pratos excepcionais, ambiente acolhedor e serviço impecável.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-3xl font-bold text-primary mb-2">15+</h3>
                <p className="text-sm text-muted-foreground">Anos de Tradição</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-3xl font-bold text-primary mb-2">50+</h3>
                <p className="text-sm text-muted-foreground">Pratos Especiais</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <h3 className="text-3xl font-bold text-primary mb-2">100k+</h3>
                <p className="text-sm text-muted-foreground">Clientes Felizes</p>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <div className="relative">
          <img
            src="/about-chef.jpg"
            alt="Chef do Bella Vista"
            className="rounded-lg shadow-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-lg"></div>
        </div>
      </div>
    </div>
  );
};