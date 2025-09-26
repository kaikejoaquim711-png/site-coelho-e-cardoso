import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Clock } from "lucide-react";

interface Table {
  id: string;
  number: number;
  capacity: number;
  type: "circle" | "square";
  status: "available" | "occupied" | "reserved";
  position: { x: number; y: number };
}

interface TableGridProps {
  selectedTable: Table | null;
  onTableSelect: (table: Table | null) => void;
}

const tables: Table[] = [
  // Área da entrada - mesas pequenas
  { id: "1", number: 1, capacity: 2, type: "circle", status: "available", position: { x: 2, y: 1 } },
  { id: "2", number: 2, capacity: 2, type: "circle", status: "occupied", position: { x: 4, y: 1 } },
  { id: "3", number: 3, capacity: 2, type: "circle", status: "available", position: { x: 6, y: 1 } },
  { id: "4", number: 4, capacity: 2, type: "circle", status: "available", position: { x: 8, y: 1 } },
  
  // Primeira fileira central
  { id: "5", number: 5, capacity: 4, type: "square", status: "available", position: { x: 1, y: 2 } },
  { id: "6", number: 6, capacity: 4, type: "square", status: "reserved", position: { x: 3, y: 2 } },
  { id: "7", number: 7, capacity: 4, type: "square", status: "available", position: { x: 5, y: 2 } },
  { id: "8", number: 8, capacity: 2, type: "circle", status: "available", position: { x: 7, y: 2 } },
  { id: "9", number: 9, capacity: 2, type: "circle", status: "available", position: { x: 9, y: 2 } },
  
  // Segunda fileira central
  { id: "10", number: 10, capacity: 6, type: "square", status: "available", position: { x: 2, y: 3 } },
  { id: "11", number: 11, capacity: 6, type: "square", status: "available", position: { x: 4, y: 3 } },
  { id: "12", number: 12, capacity: 4, type: "square", status: "occupied", position: { x: 6, y: 3 } },
  { id: "13", number: 13, capacity: 4, type: "square", status: "available", position: { x: 8, y: 3 } },
  
  // Terceira fileira central
  { id: "14", number: 14, capacity: 2, type: "circle", status: "available", position: { x: 1, y: 4 } },
  { id: "15", number: 15, capacity: 4, type: "square", status: "available", position: { x: 3, y: 4 } },
  { id: "16", number: 16, capacity: 8, type: "square", status: "available", position: { x: 5, y: 4 } },
  { id: "17", number: 17, capacity: 4, type: "square", status: "reserved", position: { x: 7, y: 4 } },
  { id: "18", number: 18, capacity: 2, type: "circle", status: "available", position: { x: 9, y: 4 } },
  
  // Quarta fileira central
  { id: "19", number: 19, capacity: 6, type: "square", status: "available", position: { x: 2, y: 5 } },
  { id: "20", number: 20, capacity: 6, type: "square", status: "available", position: { x: 4, y: 5 } },
  { id: "21", number: 21, capacity: 4, type: "square", status: "available", position: { x: 6, y: 5 } },
  { id: "22", number: 22, capacity: 4, type: "square", status: "available", position: { x: 8, y: 5 } },
  
  // Área VIP - mesas maiores
  { id: "23", number: 23, capacity: 8, type: "square", status: "available", position: { x: 1, y: 6 } },
  { id: "24", number: 24, capacity: 8, type: "square", status: "available", position: { x: 3, y: 6 } },
  { id: "25", number: 25, capacity: 10, type: "square", status: "available", position: { x: 5, y: 6 } },
  { id: "26", number: 26, capacity: 6, type: "square", status: "occupied", position: { x: 7, y: 6 } },
  { id: "27", number: 27, capacity: 4, type: "circle", status: "available", position: { x: 9, y: 6 } },
  
  // Área privativa
  { id: "28", number: 28, capacity: 4, type: "circle", status: "available", position: { x: 2, y: 7 } },
  { id: "29", number: 29, capacity: 6, type: "square", status: "available", position: { x: 4, y: 7 } },
  { id: "30", number: 30, capacity: 12, type: "square", status: "available", position: { x: 6, y: 7 } },
];

export const TableGrid = ({ selectedTable, onTableSelect }: TableGridProps) => {
  const handleTableClick = (table: Table) => {
    if (table.status === "occupied" || table.status === "reserved") return;
    
    if (selectedTable?.id === table.id) {
      onTableSelect(null);
    } else {
      onTableSelect(table);
    }
  };

  const getTableClass = (table: Table) => {
    const baseClass = table.type === "circle" ? "table-circle" : "table-square";
    const isSelected = selectedTable?.id === table.id;
    
    if (isSelected) return `${baseClass} table-selected`;
    
    switch (table.status) {
      case "available":
        return `${baseClass} table-available`;
      case "occupied":
        return `${baseClass} table-occupied`;
      case "reserved":
        return `${baseClass} table-reserved`;
      default:
        return baseClass;
    }
  };

  return (
    <div className="flex-1 p-4 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Bella Vista Restaurante
        </h1>
        <p className="text-muted-foreground">Selecione uma mesa disponível para sua reserva</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-2 md:gap-4 mb-6 p-3 bg-card rounded-lg border">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-green-500 bg-green-50"></div>
          <span className="text-sm">Disponível</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-primary bg-primary/20"></div>
          <span className="text-sm">Selecionada</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-red-500 bg-red-50 opacity-60"></div>
          <span className="text-sm">Ocupada</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded-full border-2 border-muted-foreground bg-muted opacity-60"></div>
          <span className="text-sm">Reservada</span>
        </div>
      </div>

      {/* Restaurant Layout */}
      <div className="relative bg-gradient-to-b from-card to-background rounded-xl border p-4 md:p-8 min-h-[400px] md:min-h-[600px] overflow-hidden">
        {/* Entrance */}
        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-xs md:text-sm text-muted-foreground font-medium">
          🚪 ENTRADA
        </div>
        
        {/* Kitchen Area */}
        <div className="absolute bottom-2 right-2 text-xs md:text-sm text-muted-foreground font-medium bg-muted/50 px-2 py-1 rounded">
          👨‍🍳 COZINHA
        </div>
        
        {/* Bar Area */}
        <div className="absolute top-2 right-2 text-xs md:text-sm text-muted-foreground font-medium bg-muted/50 px-2 py-1 rounded">
          🍸 BAR
        </div>

        {/* Table Grid */}
        <div className="grid grid-cols-10 gap-1 md:gap-3 h-full pt-8 pb-12">
          {Array.from({ length: 10 * 8 }, (_, index) => {
            const x = (index % 10) + 1;
            const y = Math.floor(index / 10) + 1;
            const table = tables.find(t => t.position.x === x && t.position.y === y);
            
            if (!table) {
              return <div key={index} className=""></div>;
            }

            return (
              <div
                key={table.id}
                className={`${getTableClass(table)} fade-in`}
                style={{ animationDelay: `${index * 0.02}s` }}
                onClick={() => handleTableClick(table)}
              >
                <div className="flex flex-col items-center">
                  <span className="font-bold">{table.number}</span>
                  <div className="flex items-center gap-1 opacity-75">
                    <Users size={10} />
                    <span className="text-xs">{table.capacity}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Table Info - Mobile */}
      {selectedTable && (
        <div className="md:hidden mt-4 p-4 bg-card rounded-lg border slide-in">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold">Mesa {selectedTable.number}</h3>
            <Badge variant="secondary">
              <Users size={12} className="mr-1" />
              {selectedTable.capacity} pessoas
            </Badge>
          </div>
          <Button 
            className="w-full"
            onClick={() => {/* Navigate to booking form */}}
          >
            Continuar Reserva
          </Button>
        </div>
      )}
    </div>
  );
};