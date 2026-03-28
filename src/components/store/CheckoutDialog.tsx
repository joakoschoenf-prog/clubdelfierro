import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { Gamepad2, CreditCard, CheckCircle2 } from "lucide-react";
import { z } from "zod";

const checkoutSchema = z.object({
  nick: z.string().trim().min(3, "El nick debe tener al menos 3 caracteres").max(30, "Máximo 30 caracteres"),
  email: z.string().trim().email("Email inválido"),
  cardName: z.string().trim().min(2, "Nombre requerido"),
  cardNumber: z.string().regex(/^\d{16}$/, "Número de tarjeta inválido (16 dígitos)"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Formato MM/YY"),
  cvv: z.string().regex(/^\d{3,4}$/, "CVV inválido"),
});

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CheckoutDialog = ({ open, onOpenChange }: Props) => {
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<"form" | "success">("form");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState({
    nick: "",
    email: "",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = () => {
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((e) => {
        if (e.path[0]) fieldErrors[e.path[0] as string] = e.message;
      });
      setErrors(fieldErrors);
      return;
    }

    setStep("success");
    clearCart();
    toast({
      title: "¡Compra exitosa! 🎉",
      description: `Los items se acreditarán en tu cuenta "${form.nick}".`,
    });
  };

  const handleClose = (open: boolean) => {
    if (!open) {
      setStep("form");
      setForm({ nick: "", email: "", cardName: "", cardNumber: "", expiry: "", cvv: "" });
      setErrors({});
    }
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="bg-card border-border max-w-lg max-h-[90vh] overflow-y-auto">
        {step === "success" ? (
          <div className="flex flex-col items-center py-8 gap-4">
            <CheckCircle2 className="w-16 h-16 text-primary" />
            <h2 className="font-['Oswald'] text-2xl font-bold text-foreground">¡Compra Realizada!</h2>
            <p className="text-muted-foreground text-center">
              Los items se acreditarán en tu cuenta en los próximos minutos. ¡A correr! 🏁
            </p>
            <button
              onClick={() => handleClose(false)}
              className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-md font-['Oswald'] uppercase tracking-wider transition-colors"
            >
              Volver a la tienda
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-['Oswald'] text-xl text-foreground">Finalizar Compra</DialogTitle>
              <DialogDescription>Completá tus datos para recibir los items en el juego.</DialogDescription>
            </DialogHeader>

            {/* Order summary */}
            <div className="bg-secondary/50 rounded-lg p-3 space-y-2">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="text-foreground">
                    {product.name} x{quantity}
                  </span>
                  <span className="text-primary font-semibold">
                    ${((product.price * quantity) / 100).toLocaleString("es-AR")}
                  </span>
                </div>
              ))}
              <div className="border-t border-border pt-2 flex justify-between">
                <span className="font-['Oswald'] text-foreground font-semibold">Total</span>
                <span className="font-['Oswald'] text-xl font-bold text-primary">
                  ${(totalPrice / 100).toLocaleString("es-AR")}
                </span>
              </div>
            </div>

            {/* Game nick */}
            <div className="space-y-4">
              <div className="space-y-2">
                <Label className="text-foreground flex items-center gap-2">
                  <Gamepad2 className="w-4 h-4 text-primary" />
                  Nick del Juego
                </Label>
                <Input
                  placeholder="Tu nombre de usuario en CDF"
                  value={form.nick}
                  onChange={(e) => handleChange("nick", e.target.value)}
                  className="bg-secondary border-border text-foreground"
                />
                {errors.nick && <p className="text-destructive text-xs">{errors.nick}</p>}
              </div>

              <div className="space-y-2">
                <Label className="text-foreground">Email</Label>
                <Input
                  type="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  className="bg-secondary border-border text-foreground"
                />
                {errors.email && <p className="text-destructive text-xs">{errors.email}</p>}
              </div>

              {/* Payment */}
              <div className="border-t border-border pt-4">
                <h3 className="font-['Oswald'] text-foreground flex items-center gap-2 mb-3">
                  <CreditCard className="w-4 h-4 text-primary" />
                  Datos de Pago
                </h3>

                <div className="space-y-3">
                  <div className="space-y-1">
                    <Label className="text-foreground text-xs">Nombre en la tarjeta</Label>
                    <Input
                      placeholder="Juan Pérez"
                      value={form.cardName}
                      onChange={(e) => handleChange("cardName", e.target.value)}
                      className="bg-secondary border-border text-foreground"
                    />
                    {errors.cardName && <p className="text-destructive text-xs">{errors.cardName}</p>}
                  </div>

                  <div className="space-y-1">
                    <Label className="text-foreground text-xs">Número de tarjeta</Label>
                    <Input
                      placeholder="1234567890123456"
                      maxLength={16}
                      value={form.cardNumber}
                      onChange={(e) => handleChange("cardNumber", e.target.value.replace(/\D/g, ""))}
                      className="bg-secondary border-border text-foreground"
                    />
                    {errors.cardNumber && <p className="text-destructive text-xs">{errors.cardNumber}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-foreground text-xs">Vencimiento</Label>
                      <Input
                        placeholder="MM/YY"
                        maxLength={5}
                        value={form.expiry}
                        onChange={(e) => handleChange("expiry", e.target.value)}
                        className="bg-secondary border-border text-foreground"
                      />
                      {errors.expiry && <p className="text-destructive text-xs">{errors.expiry}</p>}
                    </div>
                    <div className="space-y-1">
                      <Label className="text-foreground text-xs">CVV</Label>
                      <Input
                        placeholder="123"
                        maxLength={4}
                        value={form.cvv}
                        onChange={(e) => handleChange("cvv", e.target.value.replace(/\D/g, ""))}
                        className="bg-secondary border-border text-foreground"
                      />
                      {errors.cvv && <p className="text-destructive text-xs">{errors.cvv}</p>}
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={handleSubmit}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-['Oswald'] text-lg uppercase tracking-wider py-3 rounded-md transition-colors"
              >
                Pagar ${(totalPrice / 100).toLocaleString("es-AR")}
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default CheckoutDialog;
