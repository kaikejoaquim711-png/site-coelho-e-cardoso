import { useState } from "react";
import { TableGrid } from "@/components/TableGrid";
import { ReservationSidebar } from "@/components/ReservationSidebar";
import { MenuSection } from "@/components/MenuSection";
import { Header } from "@/components/Header";

interface Table {
  id: string;
  number: number;
  capacity: number;
  type: "circle" | "square";
  status: "available" | "occupied" | "reserved";
  position: { x: number; y: number };
}

const Index = () => {
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [currentSection, setCurrentSection] = useState<'reservas' | 'cardapio'>('reservas');

  const handleReservationComplete = () => {
    setSelectedTable(null);
    // Could add success animation or redirect here
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/20">
      <Header />

      {/* Hero Section */}
      <section className="relative w-full bg-gradient-to-r from-primary/80 to-accent/80 py-16 mb-8 shadow-lg">
        <div className="max-w-4xl mx-auto px-4 flex flex-col items-center text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold font-sans text-primary-foreground drop-shadow mb-4 tracking-tight">Reserve sua mesa online</h2>
          <p className="text-lg md:text-xl text-primary-foreground/90 mb-6 max-w-2xl">Garanta seu lugar no <span className="font-bold text-accent-foreground">Bella Vista</span> de forma rápida, fácil e elegante.</p>
          <a href="#reservas" className="inline-block bg-accent text-accent-foreground font-bold rounded-full px-8 py-3 shadow-lg hover:bg-primary/90 hover:text-primary-foreground transition">Fazer Reserva</a>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none rounded-b-3xl" />
      </section>

      {/* Navigation Tabs */}
      <div className="bg-card border-b mb-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-8">
            <button
              onClick={() => setCurrentSection('reservas')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentSection === 'reservas'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              Reservas de Mesa
            </button>
            <button
              onClick={() => setCurrentSection('cardapio')}
              className={`py-4 px-2 border-b-2 font-medium text-sm transition-colors ${
                currentSection === 'cardapio'
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
              }`}
            >
              Cardápio
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div id="reservas" className="max-w-7xl mx-auto px-4">
        {currentSection === 'reservas' ? (
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-1">
              <TableGrid 
                selectedTable={selectedTable} 
                onTableSelect={setSelectedTable} 
              />
            </div>
            <div className="w-full md:w-96">
              <ReservationSidebar 
                selectedTable={selectedTable} 
                onReservationComplete={handleReservationComplete} 
              />
            </div>
          </div>
        ) : (
          <MenuSection />
        )}
      </div>
    </div>
  );
};

export default Index;
