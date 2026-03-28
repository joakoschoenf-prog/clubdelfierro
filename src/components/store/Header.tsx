import { ShoppingCart, Facebook, Instagram, MessageCircle } from "lucide-react";
import { useCart } from "@/context/CartContext";
import logoCdf from "@/assets/logo-cdf.png";

const Header = () => {
  const { totalItems, setIsOpen } = useCart();

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-background/95 backdrop-blur border-b border-border px-4 py-2 flex items-center justify-between text-sm text-muted-foreground">
        <div className="flex items-center gap-3">
          <Facebook className="w-4 h-4 hover:text-primary cursor-pointer transition-colors" />
          <Instagram className="w-4 h-4 hover:text-primary cursor-pointer transition-colors" />
          <MessageCircle className="w-4 h-4 hover:text-primary cursor-pointer transition-colors" />
        </div>
        <div className="flex items-center gap-4">
          <span>Lunes a Sábados / 09:00 am - 18:00 pm</span>
          <span className="hidden sm:inline">✉ clubdelfierro.play@gmail.com</span>
        </div>
      </div>

      {/* Main nav */}
      <nav className="bg-secondary/80 backdrop-blur-md border-b border-border px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={logoCdf} alt="Club del Fierro" className="w-10 h-10" />
          <span className="font-['Oswald'] text-xl font-bold text-foreground tracking-wide">
            Club del Fierro
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a href="#home" className="font-['Oswald'] text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors">
            Home
          </a>
          <a href="#tienda" className="font-['Oswald'] text-sm uppercase tracking-wider text-foreground hover:text-primary transition-colors">
            Tienda
          </a>
          <button
            onClick={() => setIsOpen(true)}
            className="relative flex items-center gap-2 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-md px-4 py-2 transition-colors"
          >
            <span className="font-['Oswald'] text-sm uppercase tracking-wider text-primary">Cesta</span>
            <ShoppingCart className="w-4 h-4 text-primary" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
