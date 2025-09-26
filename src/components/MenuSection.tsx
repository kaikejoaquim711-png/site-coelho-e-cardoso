import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  isSpicy?: boolean;
  isNew?: boolean;
}

const menuItems: MenuItem[] = [
  // Entradas
  {
    id: "1",
    name: "Bloomin' Onion",
    description: "Nossa famosa cebola empanada e frita, servida com molho especial",
    price: 42.90,
    category: "Entradas",
    isNew: true
  },
  {
    id: "2", 
    name: "Aussie Cheese Fries",
    description: "Batatas fritas com queijo derretido, bacon e cebolinha",
    price: 28.90,
    category: "Entradas"
  },
  {
    id: "3",
    name: "Wings",
    description: "Asinhas de frango crocantes com molho barbecue",
    price: 35.90,
    category: "Entradas",
    isSpicy: true
  },

  // Carnes
  {
    id: "4",
    name: "The Outbacker Burger",
    description: "Hambúrguer de 180g, queijo, bacon, cebola roxa e molho especial",
    price: 48.90,
    category: "Carnes"
  },
  {
    id: "5",
    name: "Baby Back Ribs",
    description: "Costela suína grelhada com molho barbecue e batata rústica",
    price: 65.90,
    category: "Carnes"
  },
  {
    id: "6",
    name: "Grilled Chicken",
    description: "Peito de frango grelhado com legumes e arroz selvagem",
    price: 42.90,
    category: "Carnes"
  },

  // Sobremesas
  {
    id: "7",
    name: "Chocolate Thunder",
    description: "Brownie quente com sorvete de baunilha e calda de chocolate",
    price: 24.90,
    category: "Sobremesas"
  },
  {
    id: "8",
    name: "Carrot Cake",
    description: "Bolo de cenoura caseiro com cobertura de cream cheese",
    price: 18.90,
    category: "Sobremesas"
  }
];

export const MenuSection = () => {
  const categories = ["Entradas", "Carnes", "Sobremesas"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
            Nosso Cardápio
          </h1>
          <p className="text-muted-foreground text-lg">
            Sabores únicos que fazem a diferença em cada refeição
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-12">
            <h2 className="text-2xl font-bold mb-6 text-foreground border-b-2 border-primary pb-2">
              {category}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {menuItems
                .filter(item => item.category === category)
                .map((item) => (
                  <Card key={item.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-105">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {item.name}
                        </CardTitle>
                        <div className="flex gap-1">
                          {item.isNew && (
                            <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs">
                              Novo
                            </Badge>
                          )}
                          {item.isSpicy && (
                            <Badge variant="destructive" className="text-xs">
                              🌶️ Picante
                            </Badge>
                          )}
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-primary">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </span>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          Adicionar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};