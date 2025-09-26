import { Button } from "./ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ScrollArea } from "./ui/scroll-area";
import { User, History, Heart, Settings, CreditCard } from "lucide-react";

const mockReservations = [
  {
    id: 1,
    date: "24/09/2025",
    time: "19:30",
    table: 12,
    guests: 4,
    status: "confirmada"
  },
  {
    id: 2,
    date: "30/09/2025",
    time: "20:00",
    table: 8,
    guests: 2,
    status: "pendente"
  }
];

const mockFavorites = [
  {
    id: 1,
    name: "Ribeye ao Ponto",
    price: "R$ 89,90",
    image: "/ribeye.jpg"
  },
  {
    id: 2,
    name: "Bloom Onion",
    price: "R$ 49,90",
    image: "/onion.jpg"
  }
];

export const MyAccount = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Perfil do Usuário */}
        <div className="md:w-1/3">
          <Card>
            <CardHeader className="text-center">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarImage src="/user-avatar.jpg" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <CardTitle>João da Silva</CardTitle>
              <p className="text-sm text-muted-foreground">joao.silva@email.com</p>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Button variant="outline" className="w-full justify-start">
                  <User className="mr-2 h-4 w-4" /> Perfil
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <History className="mr-2 h-4 w-4" /> Histórico
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Heart className="mr-2 h-4 w-4" /> Favoritos
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <CreditCard className="mr-2 h-4 w-4" /> Pagamento
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" /> Configurações
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Conteúdo Principal */}
        <div className="md:w-2/3">
          <Tabs defaultValue="reservas">
            <TabsList className="w-full">
              <TabsTrigger value="reservas" className="flex-1">Minhas Reservas</TabsTrigger>
              <TabsTrigger value="favoritos" className="flex-1">Favoritos</TabsTrigger>
              <TabsTrigger value="dados" className="flex-1">Meus Dados</TabsTrigger>
            </TabsList>

            {/* Aba de Reservas */}
            <TabsContent value="reservas">
              <Card>
                <CardHeader>
                  <CardTitle>Minhas Reservas</CardTitle>
                </CardHeader>
                <CardContent>
                  <ScrollArea className="h-[400px] pr-4">
                    <div className="space-y-4">
                      {mockReservations.map((reservation) => (
                        <Card key={reservation.id}>
                          <CardContent className="p-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <p className="font-medium">Mesa {reservation.table}</p>
                                <p className="text-sm text-muted-foreground">
                                  {reservation.date} às {reservation.time}
                                </p>
                                <p className="text-sm">{reservation.guests} pessoas</p>
                              </div>
                              <Button variant={reservation.status === "confirmada" ? "default" : "outline"}>
                                {reservation.status === "confirmada" ? "Confirmada" : "Pendente"}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Aba de Favoritos */}
            <TabsContent value="favoritos">
              <Card>
                <CardHeader>
                  <CardTitle>Pratos Favoritos</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {mockFavorites.map((favorite) => (
                      <Card key={favorite.id}>
                        <CardContent className="p-4">
                          <div className="flex gap-4">
                            <img
                              src={favorite.image}
                              alt={favorite.name}
                              className="w-20 h-20 object-cover rounded-lg"
                            />
                            <div>
                              <h4 className="font-medium">{favorite.name}</h4>
                              <p className="text-sm text-muted-foreground">{favorite.price}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Aba de Dados Pessoais */}
            <TabsContent value="dados">
              <Card>
                <CardHeader>
                  <CardTitle>Dados Pessoais</CardTitle>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Nome</label>
                        <Input defaultValue="João da Silva" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">E-mail</label>
                        <Input defaultValue="joao.silva@email.com" type="email" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Telefone</label>
                        <Input defaultValue="(11) 98765-4321" />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Data de Nascimento</label>
                        <Input defaultValue="15/03/1985" type="date" />
                      </div>
                    </div>
                  </form>
                </CardContent>
                <CardFooter>
                  <Button className="ml-auto">Salvar Alterações</Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};