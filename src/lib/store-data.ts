import vipPass from "@/assets/products/vip-pass.jpg";
import coinsPack from "@/assets/products/coins-pack.jpg";
import coinsSmall from "@/assets/products/coins-small.jpg";
import carSkin from "@/assets/products/car-skin.jpg";
import turboBoost from "@/assets/products/turbo-boost.jpg";
import nitroSmall from "@/assets/products/nitro-small.jpg";
import garageUnlock from "@/assets/products/garage-unlock.jpg";
import helmet from "@/assets/products/helmet.jpg";
import banderaArg from "@/assets/products/bandera-arg.jpg";
import escape from "@/assets/products/escape.jpg";
import llantas from "@/assets/products/llantas.jpg";
import stickers from "@/assets/products/stickers.jpg";
import bocina from "@/assets/products/bocina.jpg";
import paseBatalla from "@/assets/products/pase-batalla.jpg";
import suspension from "@/assets/products/suspension.jpg";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "vip-pass",
    name: "Pase VIP Premium",
    description: "Acceso exclusivo a servidores VIP, autos únicos y eventos especiales por 30 días.",
    price: 299900,
    image: vipPass,
    category: "Membresías",
    badge: "⭐ Popular",
  },
  {
    id: "coins-5000",
    name: "5.000 Monedas CDF",
    description: "Pack de monedas in-game para comprar mejoras, autos y personalización.",
    price: 149900,
    image: coinsPack,
    category: "Monedas",
  },
  {
    id: "coins-1000",
    name: "1.000 Monedas CDF",
    description: "Pack chico de monedas para empezar a tunear tu fierro.",
    price: 49900,
    image: coinsSmall,
    category: "Monedas",
  },
  {
    id: "car-skin-flames",
    name: "Skin Llamas Infernales",
    description: "Pintura exclusiva con llamas para tu auto favorito. Diseño único e irrepetible.",
    price: 179900,
    image: carSkin,
    category: "Skins",
    badge: "🔥 Nuevo",
  },
  {
    id: "turbo-nitro",
    name: "Pack Turbo Nitro x10",
    description: "10 usos de nitro turbo para acelerar al máximo en las carreras.",
    price: 79900,
    image: turboBoost,
    category: "Power-ups",
  },
  {
    id: "turbo-nitro-3",
    name: "Nitro Turbo x3",
    description: "3 usos de nitro para esas carreras que no podés perder.",
    price: 29900,
    image: nitroSmall,
    category: "Power-ups",
  },
  {
    id: "garage-premium",
    name: "Garaje Premium",
    description: "Desbloquea el garaje de lujo con capacidad para 20 autos y taller de tuning.",
    price: 249900,
    image: garageUnlock,
    category: "Desbloqueos",
    badge: "🏆 Exclusivo",
  },
  {
    id: "helmet-pro",
    name: "Casco Pro Racing",
    description: "Casco personalizado para tu avatar con diseño de competición profesional.",
    price: 99900,
    image: helmet,
    category: "Accesorios",
  },
  {
    id: "bandera-arg",
    name: "Bandera Argentina p/ Auto",
    description: "Llevá la celeste y blanca en tu fierro. Banderita en el capó o techo.",
    price: 19900,
    image: banderaArg,
    category: "Accesorios",
    badge: "🇦🇷",
  },
  {
    id: "escape-deportivo",
    name: "Escape Deportivo",
    description: "Sonido de escape turbo para tu auto. Se escucha en toda la pista, pa.",
    price: 59900,
    image: escape,
    category: "Tuning",
  },
  {
    id: "llantas-cromadas",
    name: "Llantas Cromadas R17",
    description: "Llantas de aleación cromadas que le dan onda a cualquier fierrito.",
    price: 89900,
    image: llantas,
    category: "Tuning",
    badge: "✨ Onda",
  },
  {
    id: "sticker-pack",
    name: "Pack de Calcomanías",
    description: "15 stickers de marcas, sponsors y diseños copados para tu auto.",
    price: 34900,
    image: stickers,
    category: "Skins",
  },
  {
    id: "bocina-custom",
    name: "Bocina Personalizada",
    description: "Elegí entre 10 sonidos distintos de bocina. Ideal para bardear en pista.",
    price: 24900,
    image: bocina,
    category: "Accesorios",
  },
  {
    id: "pase-batalla",
    name: "Pase de Batalla Mensual",
    description: "Desbloquea 30 niveles de recompensas exclusivas durante todo el mes.",
    price: 199900,
    image: paseBatalla,
    category: "Membresías",
    badge: "🔥 Oferta",
  },
  {
    id: "suspension-baja",
    name: "Suspensión Baja",
    description: "Tirá tu auto al piso con esta suspensión deportiva. Puro estilo fierrero.",
    price: 69900,
    image: suspension,
    category: "Tuning",
  },
];
