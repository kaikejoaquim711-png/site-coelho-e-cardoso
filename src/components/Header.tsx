import { Button } from "@/components/ui/button";
import { Menu, User } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold">
              Bella Vista
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a 
              href="#reservas" 
              className="hover:text-accent-foreground transition-colors font-medium"
            >
              Reservas
            </a>
            <a 
              href="#cardapio" 
              className="hover:text-accent-foreground transition-colors font-medium"
            >
              Cardápio
            </a>
            <a 
              href="#sobre" 
              className="hover:text-accent-foreground transition-colors font-medium"
            >
              Sobre
            </a>
            <a 
              href="#contato" 
              className="hover:text-accent-foreground transition-colors font-medium"
            >
              Contato
            </a>
          </nav>

          {/* Login Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="outline" 
              className="border-white text-white hover:bg-white hover:text-primary"
            >
              <User className="w-4 h-4 mr-2" />
              Entrar
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-white hover:bg-white/20"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <a 
              href="#reservas" 
              className="block px-3 py-2 hover:bg-white/20 rounded transition-colors"
            >
              Reservas
            </a>
            <a 
              href="#cardapio" 
              className="block px-3 py-2 hover:bg-white/20 rounded transition-colors"
            >
              Cardápio
            </a>
            <a 
              href="#sobre" 
              className="block px-3 py-2 hover:bg-white/20 rounded transition-colors"
            >
              Sobre
            </a>
            <a 
              href="#contato" 
              className="block px-3 py-2 hover:bg-white/20 rounded transition-colors"
            >
              Contato
            </a>
            <Button 
              variant="outline" 
              className="w-full mt-2 border-white text-white hover:bg-white hover:text-primary"
            >
              <User className="w-4 h-4 mr-2" />
              Entrar
            </Button>
          </div>
        )}
      </div>
    </header>
  );
};