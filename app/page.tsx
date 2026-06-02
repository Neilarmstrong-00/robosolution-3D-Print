import Hero from "@/components/Hero";
import ProductCatalogue from "@/components/ProductCatalogue";
import HowItWorks from "@/components/HowItWorks";
import FAQ from "@/components/FAQ";
import { getProductImageVariations } from "@/lib/getImageVariations";

const rawProducts = [
  {
    id: "desk-name-plate",
    name: "Desk Name Plate",
    description: "Personalized single color or multi-color desk plates.",
    baseImageId: "2",
  },
  {
    id: "keychains",
    name: "3D Printed Keychains",
    description: "Custom keychains with your name, logo, or design.",
    baseImageId: "3",
  },
  {
    id: "geometric-planter",
    name: "Geometric Planter",
    description: "Modern, low-poly and geometric planters for your desk or home.",
    baseImageId: "4",
  },
  {
    id: "cable-clip",
    name: "Under-Desk Cable Clip",
    description: "Keep your workspace tidy with custom cable management solutions.",
    baseImageId: "5",
  },
  {
    id: "fidget-toys",
    name: "Articulated Desk Toys / Fidgets",
    description: "Print-in-place articulated dragons, animals, and fidget toys.",
    baseImageId: "6",
  },
  {
    id: "custom-enclosures",
    name: "Custom Enclosures",
    description: "Fitted cases and enclosures for IoT projects and electronics.",
    baseImageId: "7",
  },
  {
    id: "custom-designs",
    name: "Custom Designs & Ideas",
    description: "Have a unique idea? We can model and print it for you.",
    baseImageId: "8",
  },
  {
    id: "custom-logos",
    name: "Custom Logos",
    description: "Turn your company or brand logo into a physical 3D printed sign.",
    baseImageId: "10",
  }
];

export default function Home() {
  // Server-side: Hydrate the products with all detected image variations
  const enrichedProducts = rawProducts.map(product => {
    return {
      ...product,
      images: getProductImageVariations(product.baseImageId)
    };
  });

  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <HowItWorks />
      <ProductCatalogue products={enrichedProducts} />
      <FAQ />
    </main>
  );
}
