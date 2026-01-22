import WelcomeAnimation from "@/components/WelcomeAnimation";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
//import ProjectsShowcase from "@/components/ProjectsShowcase";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-zinc-100">
      <WelcomeAnimation />
      <main className="relative z-10">
        <Hero />
        <AboutSection />
        {/* <ProjectsShowcase /> */}
        <ContactSection />
      </main>
      <div className="fixed inset-0 z-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-purple-900/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-blue-900/10 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/4 h-60 w-60 rounded-full bg-rose-900/5 blur-3xl"></div>
      </div>
    </div>
  );
}