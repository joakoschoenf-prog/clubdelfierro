import { ShoppingCart } from "lucide-react";
import { Product } from "@/lib/store-data";
import { useCart } from "@/context/CartContext";
import { toast } from "@/hooks/use-toast";

const ProductCard = ({ product }: { product: Product }) => {
  const { addItem } = useCart();

  const handleAdd = () => {
    addItem(product);
    toast({
      title: "Agregado al carrito 🛒",
      description: `${product.name} se agregó a tu cesta.`,
    });
  };

  return (
    <div className="group bg-card border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-[0_0_20px_hsl(45_90%_50%/0.1)]">
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          width={512}
          height={512}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3 right-3 bg-secondary/80 backdrop-blur text-muted-foreground text-xs px-2 py-1 rounded">
          {product.category}
        </span>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-['Oswald'] text-lg font-semibold text-foreground">{product.name}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-['Oswald'] text-2xl font-bold text-primary">
            ${(product.price / 100).toLocaleString("es-AR")}
          </span>
          <button
            onClick={handleAdd}
            className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-md font-medium text-sm transition-colors"
          >
            <ShoppingCart className="w-4 h-4" />
            Agregar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
