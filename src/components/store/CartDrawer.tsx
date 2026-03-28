import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useCart } from "@/context/CartContext";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useState } from "react";
import CheckoutDialog from "./CheckoutDialog";

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, totalPrice } = useCart();
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent className="bg-card border-border w-full sm:max-w-md flex flex-col">
          <SheetHeader>
            <SheetTitle className="font-['Oswald'] text-xl text-foreground flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Tu Cesta
            </SheetTitle>
          </SheetHeader>

          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <p>Tu cesta está vacía</p>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-4 mt-4 pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3 bg-secondary/50 rounded-lg p-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-['Oswald'] text-sm font-semibold text-foreground truncate">
                        {product.name}
                      </h4>
                      <p className="text-primary font-bold text-sm">${(product.price / 100).toLocaleString("es-AR")}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => updateQuantity(product.id, quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center bg-muted rounded text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-sm font-medium w-6 text-center">{quantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center bg-muted rounded text-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-muted-foreground hover:text-destructive transition-colors self-start"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 mt-4 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="font-['Oswald'] text-lg text-foreground">Total</span>
                  <span className="font-['Oswald'] text-2xl font-bold text-primary">
                    ${(totalPrice / 100).toLocaleString("es-AR")}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setCheckoutOpen(true);
                  }}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-['Oswald'] text-lg uppercase tracking-wider py-3 rounded-md transition-colors"
                >
                  Finalizar Compra
                </button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
};

export default CartDrawer;
