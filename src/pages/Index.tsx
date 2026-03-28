import Header from "@/components/store/Header";
import HeroBanner from "@/components/store/HeroBanner";
import ProductGrid from "@/components/store/ProductGrid";
import CartDrawer from "@/components/store/CartDrawer";
import Footer from "@/components/store/Footer";
import { CartProvider } from "@/context/CartContext";

const Index = () => (
  <CartProvider>
    <div className="min-h-screen bg-background">
      <Header />
      <HeroBanner />
      <ProductGrid />
      <CartDrawer />
      <Footer />
    </div>
  </CartProvider>
);

export default Index;
