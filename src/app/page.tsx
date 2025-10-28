import CommonObstacles from "@/components/CommonObstacles";
import ConsultationForm from "@/components/ConsultationForm";
import FAQ from "@/components/FAQ";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F9F9F9]">
      <Hero />
      <CommonObstacles />
      <ConsultationForm />
      <FAQ />
    </main>
  );
}
