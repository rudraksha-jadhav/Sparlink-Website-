import { Navbar } from "@/components/navigation/Navbar";
import { Hero } from "@/components/hero/Hero";
import { Footer } from "@/components/footer/Footer";

export default function Home() {
  return (
    <div className="relative min-h-svh w-full overflow-x-hidden bg-[#080909]">
      <Navbar />
      <Hero />
      <Footer />
    </div>
  );
}
