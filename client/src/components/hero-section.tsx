import { Button } from "@/components/ui/button";
import { Typewriter } from "./typewriter";

export function HeroSection() {
  const typewriterTexts = [
    "AI Developer • Real Estate Automator • Full Stack Builder",
    "Building intelligent systems that scale",
    "LangChain • LLMs • RAG Pipelines",
    "From Excel to AI Agents"
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-slate-900">
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1920&h=1080')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex flex-col lg:flex-row items-center justify-center space-y-8 lg:space-y-0 lg:space-x-16">
          
      
{/* Profile Image */}
{/* <div className="flex-shrink-0 float-animation">
  <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-4 border-blue-400 shadow-2xl shadow-blue-400/20 flex items-center justify-center overflow-hidden">
    <img
      src="/profile.jpg" // Change this to your image path or URL
      alt="Dhanush Lakshman Profile"
      className="w-full h-full object-cover rounded-full"
    />
  </div>
</div> */}
    <div className="flex-shrink-0 float-animation">
    <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 border-4 border-blue-400 shadow-2xl shadow-blue-400/20 flex items-center justify-center overflow-hidden">
    <img
      src="/profile.jpg"
      alt="Dhanush Lakshman Profile"
      className="w-full h-full object-cover rounded-full"
      loading="lazy"
    />
    </div>
    </div>

          
          {/* Hero Content */}
          <div className="flex-1 max-w-3xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
              <span className="text-slate-100"> Hi, I'm</span><br />
              <span className="text-blue-400">Dhanush Lakshman</span>
            </h1>
            
            <div className="text-xl md:text-2xl lg:text-3xl text-slate-300 mb-6 h-16 flex items-center justify-center lg:justify-start">
              <Typewriter texts={typewriterTexts} />
            </div>
            
            <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto lg:mx-0">
              I design and build intelligent systems that automate, solve, and scale — from real estate to career guidance platforms.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              {/* <Button 
                size="lg"
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 text-lg font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25"
              >
                Let's explore how AI can work for you
              </Button> */}
              <Button 
                variant="outline"
                size="lg"
                onClick={() => scrollToSection("#projects")}
                className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white px-8 py-4 text-lg font-semibold transition-all"
              >
                View My Work
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



