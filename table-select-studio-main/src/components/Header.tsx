import { Button } from "./ui/button";
import { Menu, User, ShoppingBag, Search } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-2xl font-bold" onClick={() => navigate('/')}>
              Bella Vista
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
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
              href="#cupons" 
              className="hover:text-accent-foreground transition-colors font-medium"
            >
              Cupons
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

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="icon"
              className="text-primary-foreground hover:bg-white/20"
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon"
              className="text-primary-foreground hover:bg-white/20"
            >
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button 
              variant="secondary"
              onClick={() => navigate('/minha-conta')}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <User className="w-4 h-4 mr-2" />
              Minha Conta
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
          <div className="md:hidden pb-6 space-y-2">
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
              href="#cupons" 
              className="block px-3 py-2 hover:bg-white/20 rounded transition-colors"
            >
              Cupons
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
            <div className="pt-4 space-y-2">
              <Button 
                variant="ghost" 
                className="w-full justify-start text-white hover:bg-white/20"
              >
                <Search className="h-5 w-5 mr-2" />
                Buscar
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start text-white hover:bg-white/20"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Pedidos
              </Button>
              <Button 
                variant="secondary"
                onClick={() => navigate('/minha-conta')}
                className="w-full justify-start bg-white/20 hover:bg-white/30 text-white border-0"
              >
                <User className="w-4 h-4 mr-2" />
                Minha Conta
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};