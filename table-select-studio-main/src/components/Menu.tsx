import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";

const menuCategories = [
  {
    id: "entradas",
    title: "Entradas",
    description: "Para começar bem",
    items: [
      {
        name: "Cebola Bloom",
        description: "Nossa famosa cebola empanada e frita, acompanha molho special",
        price: "R$ 49,90",
        image: "/bloom-onion.jpg",
        tags: ["Vegetariano", "Popular"],
      },
      {
        name: "Wings BBQ",
        description: "Asinhas de frango grelhadas com molho barbecue da casa",
        price: "R$ 54,90",
        image: "/wings.jpg",
        tags: ["Picante"],
      },
    ],
  },
  {
    id: "carnes",
    title: "Carnes",
    description: "Nossos cortes especiais",
    items: [
      {
        name: "Outback Special",
        description: "Nosso corte mais popular. Contra filé grelhado, acompanha duas guarnições",
        price: "R$ 89,90",
        image: "/steak.jpg",
        tags: ["Bestseller", "Grelhados"],
      },
      {
        name: "Costela Premium",
        description: "Costela assada lentamente por 8 horas, molho barbecue e duas guarnições",
        price: "R$ 99,90",
        image: "/ribs.jpg",
        tags: ["Chef's Choice"],
      },
    ],
  },
  {
    id: "sobremesas",
    title: "Sobremesas",
    description: "O final perfeito",
    items: [
      {
        name: "Thunder Chocolate",
        description: "Brownie com sorvete de baunilha, calda quente de chocolate e chantilly",
        price: "R$ 39,90",
        image: "/thunder.jpg",
        tags: ["Popular", "Chocolate"],
      },
    ],
  },
];

export const Menu = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Cardápio</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Descubra nossa seleção de pratos exclusivos, preparados com ingredientes selecionados 
          e técnicas especiais que fazem parte da nossa tradição
        </p>
      </div>

      <div className="space-y-12">
        {menuCategories.map((category) => (
          <section key={category.id} id={category.id}>
            <CardHeader className="px-0">
              <CardTitle className="text-3xl">{category.title}</CardTitle>
              <CardDescription>{category.description}</CardDescription>
            </CardHeader>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              {category.items.map((item) => (
                <Card key={item.name} className="group overflow-hidden">
                  <div className="flex h-full">
                    <div className="relative w-1/3">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="absolute inset-0 h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    </div>
                    <div className="w-2/3">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="font-bold">{item.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {item.description}
                            </p>
                          </div>
                          <span className="font-bold text-primary">
                            {item.price}
                          </span>
                        </div>
                        <div className="flex gap-2 mt-4">
                          {item.tags.map((tag) => (
                            <Badge
                              key={tag}
                              variant="secondary"
                              className="bg-secondary/50"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
            <Separator className="mt-12" />
          </section>
        ))}
      </div>
    </div>
  );
};