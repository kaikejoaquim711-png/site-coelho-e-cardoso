import { useState } from "react";import { useState } from "react";

import { TableGrid } from "@/components/TableGrid";import { TableGrid } from "@/components/TableGrid";

import { ReservationSidebar } from "@/components/ReservationSidebar";import { ReservationSidebar } from "@/components/ReservationSidebar";

import { Menu } from "@/components/Menu";import { MenuSection } from "@/components/MenuSection";

import { Header } from "@/components/Header";import { Header } from "@/components/Header";

import { About } from "@/components/About";

import { Contact } from "@/components/Contact";interface Table {

import { Coupons } from "@/components/Coupons";  id: string;

  number: number;

interface Table {  capacity: number;

  id: string;  type: "circle" | "square";

  number: number;  status: "available" | "occupied" | "reserved";

  capacity: number;  position: { x: number; y: number };

  type: "circle" | "square";}

  status: "available" | "occupied" | "reserved";

  position: { x: number; y: number };const Index = () => {

}  const [selectedTable, setSelectedTable] = useState<Table | null>(null);

  const [currentSection, setCurrentSection] = useState<'reservas' | 'cardapio'>('reservas');

const Index = () => {

  const [selectedTable, setSelectedTable] = useState<Table | null>(null);  const handleReservationComplete = () => {

  const [currentSection, setCurrentSection] = useState<'reservas' | 'cardapio' | 'cupons' | 'sobre' | 'contato'>('reservas');    setSelectedTable(null);

    // Could add success animation or redirect here

  const handleReservationComplete = () => {  };

    setSelectedTable(null);

  };  return (

    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">

  const renderSection = () => {      <Header />

    switch (currentSection) {

      case 'reservas':      {/* Hero Section */}

        return (      <section className="relative w-full bg-gradient-to-r from-primary/80 to-accent/80 py-16 mb-8 shadow-lg">

          <div className="flex flex-col md:flex-row gap-6">        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center text-center relative z-10">

            <div className="flex-1">          <h2 className="text-4xl md:text-5xl font-extrabold font-sans text-primary-foreground drop-shadow mb-4 tracking-tight">Reserve sua mesa online</h2>

              <TableGrid           <p className="text-lg md:text-xl text-primary-foreground/90 mb-6 max-w-2xl">Garanta seu lugar no <span className="font-bold text-accent-foreground">Bella Vista</span> de forma rápida, fácil e elegante.</p>

                selectedTable={selectedTable}           <a href="#reservas" className="inline-block bg-accent text-accent-foreground font-bold rounded-full px-8 py-3 shadow-lg hover:bg-primary/90 hover:text-primary-foreground transition">Fazer Reserva</a>

                onTableSelect={setSelectedTable}         </div>

              />        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-b-3xl" />

            </div>      </section>

            <div className="w-full md:w-96">

              <ReservationSidebar       {/* Navigation Tabs */}

                selectedTable={selectedTable}       <div className="bg-card border-b mb-4">

                onReservationComplete={handleReservationComplete}         <div className="max-w-7xl mx-auto px-4">

              />          <div className="flex space-x-8">

            </div>            <button

          </div>              onClick={() => setCurrentSection('reservas')}

        );              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${

      case 'cardapio':                currentSection === 'reservas'

        return <Menu />;                  ? 'border-primary text-primary'

      case 'cupons':                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'

        return <Coupons />;              }`}

      case 'sobre':            >

        return <About />;              Reservas de Mesa

      case 'contato':            </button>

        return <Contact />;            <button

      default:              onClick={() => setCurrentSection('cardapio')}

        return null;              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${

    }                currentSection === 'cardapio'

  };                  ? 'border-primary text-primary'

                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'

  return (              }`}

    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">            >

      <Header />              Cardápio

            </button>

      {/* Hero Section */}          </div>

      <section className="relative w-full bg-[url('/restaurant-hero.jpg')] bg-cover bg-center py-24">        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/90 mix-blend-multiply" />      </div>

        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center text-center relative z-10">

          <h2 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow-lg mb-4">      {/* Main Content */}

            Uma Experiência Gastronômica Única      <div id="reservas" className="max-w-7xl mx-auto px-4">

          </h2>        {currentSection === 'reservas' ? (

          <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl">          <div className="flex flex-col md:flex-row gap-6">

            Reserve sua mesa no <span className="font-bold">Bella Vista</span> e desfrute de momentos inesquecíveis com pratos exclusivos e um ambiente sofisticado.            <div className="flex-1">

          </p>              <TableGrid 

          <button                 selectedTable={selectedTable} 

            onClick={() => setCurrentSection('reservas')}                onTableSelect={setSelectedTable} 

            className="bg-white text-primary font-bold rounded-full px-8 py-3 shadow-lg hover:bg-primary-foreground transition"              />

          >            </div>

            Fazer Reserva            <div className="w-full md:w-96">

          </button>              <ReservationSidebar 

        </div>                selectedTable={selectedTable} 

      </section>                onReservationComplete={handleReservationComplete} 

              />

      {/* Navigation */}            </div>

      <div className="bg-card border-b sticky top-16 z-40">          </div>

        <div className="max-w-7xl mx-auto px-4">        ) : (

          <div className="flex space-x-8 overflow-x-auto">          <MenuSection />

            <button        )}

              onClick={() => setCurrentSection('reservas')}      </div>

              className={`py-4 px-2 border-b-2 font-medium whitespace-nowrap transition-colors ${    </div>

                currentSection === 'reservas'  );

                  ? 'border-primary text-primary'};

                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'

              }`}export default Index;

            >
              Reservas
            </button>
            <button
              onClick={() => setCurrentSection('cardapio')}
              className={`py-4 px-2 border-b-2 font-medium whitespace-nowrap transition-colors ${
                currentSection === 'cardapio'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              Cardápio
            </button>
            <button
              onClick={() => setCurrentSection('cupons')}
              className={`py-4 px-2 border-b-2 font-medium whitespace-nowrap transition-colors ${
                currentSection === 'cupons'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              Cupons
            </button>
            <button
              onClick={() => setCurrentSection('sobre')}
              className={`py-4 px-2 border-b-2 font-medium whitespace-nowrap transition-colors ${
                currentSection === 'sobre'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              Sobre
            </button>
            <button
              onClick={() => setCurrentSection('contato')}
              className={`py-4 px-2 border-b-2 font-medium whitespace-nowrap transition-colors ${
                currentSection === 'contato'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              Contato
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="bg-card border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Bella Vista</h3>
              <p className="text-sm text-muted-foreground">
                Uma experiência gastronômica única com o melhor da culinária internacional.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentSection('reservas')} className="text-muted-foreground hover:text-foreground">Reservas</button></li>
                <li><button onClick={() => setCurrentSection('cardapio')} className="text-muted-foreground hover:text-foreground">Cardápio</button></li>
                <li><button onClick={() => setCurrentSection('cupons')} className="text-muted-foreground hover:text-foreground">Cupons</button></li>
                <li><button onClick={() => setCurrentSection('sobre')} className="text-muted-foreground hover:text-foreground">Sobre</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Horário</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Segunda a Sexta: 12h às 23h</li>
                <li>Sábado e Domingo: 12h às 00h</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Tel: (11) 3000-1000</li>
                <li>Email: contato@bellavista.com.br</li>
                <li>Av. Paulista, 1000 - Bela Vista</li>
                <li>São Paulo - SP</li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            © 2025 Bella Vista. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;