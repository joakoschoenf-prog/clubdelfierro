import { products } from "@/lib/store-data";
import ProductCard from "./ProductCard";

const ProductGrid = () => (
  <section id="tienda" className="max-w-7xl mx-auto px-4 py-16">
    <h2 className="font-['Oswald'] text-3xl md:text-4xl font-bold text-center text-foreground mb-2 uppercase tracking-wider">
      Tienda CDF
    </h2>
    <p className="text-center text-muted-foreground mb-10">
      Conseguí los mejores items para dominar las pistas
    </p>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  </section>
);

export default ProductGrid;
