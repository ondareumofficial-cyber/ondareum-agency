import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { Footer } from "@/components/sections/Footer";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { InquiryForm } from "@/components/sections/InquiryForm";
import { LiveDemo } from "@/components/sections/LiveDemo";
import { Promises } from "@/components/sections/Promises";
import { SampleLead } from "@/components/sections/SampleLead";
import { ServiceIntro } from "@/components/sections/ServiceIntro";

export default function Home() {
  return (
    <>
      <a
        href="#content"
        className="absolute top-3 left-3 z-[60] -translate-y-24 rounded-full bg-white px-4 py-2 font-bold text-forest focus:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
      >
        본문으로 이동
      </a>
      <Header />
      <main id="content">
        <Hero />
        <ServiceIntro />
        <BeforeAfter />
        <Promises />
        <LiveDemo />
        <SampleLead />
        <InquiryForm />
      </main>
      <Footer />
    </>
  );
}
