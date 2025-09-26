import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "./ui/card";
import { Badge } from "./ui/badge";

const coupons = [
  {
    id: 1,
    title: "Happy Hour Especial",
    description: "20% de desconto em todos os pratos principais de segunda a sexta, das 17h às 19h",
    code: "HAPPY20",
    validity: "30/10/2025",
    type: "Desconto",
  },
  {
    id: 2,
    title: "Almoço Executivo",
    description: "Entrada + Prato Principal + Sobremesa por apenas R$ 89,90",
    code: "EXEC90",
    validity: "31/12/2025",
    type: "Combo",
  },
  {
    id: 3,
    title: "Aniversariante do Mês",
    description: "Sobremesa grátis para o aniversariante (com documento)",
    code: "NIVER2025",
    validity: "31/12/2025",
    type: "Brinde",
  }
];

export const Coupons = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h2 className="text-4xl font-bold text-center mb-4">Cupons e Promoções</h2>
      <p className="text-center text-muted-foreground mb-12">
        Aproveite nossas ofertas especiais e descontos exclusivos
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {coupons.map((coupon) => (
          <Card key={coupon.id} className="group hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle>{coupon.title}</CardTitle>
                <Badge variant="outline" className="bg-primary/10">
                  {coupon.type}
                </Badge>
              </div>
              <CardDescription>{coupon.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Código:</span>
                  <code className="bg-muted px-2 py-1 rounded text-sm font-mono">
                    {coupon.code}
                  </code>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Válido até:</span>
                  <span className="text-sm font-medium">{coupon.validity}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};