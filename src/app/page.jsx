import { Header, HeroSection, HeroTitle } from "@/components/header";
import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-[#ECE8E0] w-screen h-screen">
      <Header />
      <HeroTitle />
      <HeroSection />
    </div>
  );
}
