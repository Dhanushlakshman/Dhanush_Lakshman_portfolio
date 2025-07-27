import { Card, CardContent } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">About Me</h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-300 leading-relaxed">
              I'm a passionate AI and full-stack developer, working at{" "}
              <span className="text-blue-400 font-semibold">DigiDARA Technologies</span>, where I focus on bringing automation and intelligence into real-world applications.
            </p>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              With hands-on experience in LLM tools, agentic AI, RAG pipelines, and full-stack web development, I build systems that aren't just smart — they're self-driven.
            </p>
            
            <p className="text-lg text-slate-300 leading-relaxed">
              My journey started with Excel dashboards and ended up building AI agents using LangChain and MySQL. Whether it's building a career assistant for students or automating real estate lead flows, I believe in creating practical, impactful, and scalable AI tools.
            </p>
            
            {/* Experience Highlights */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              <Card className="bg-slate-900 border-slate-700">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-blue-400 mb-2">DigiDARA Technologies</h3>
                  <p className="text-slate-400 text-sm mb-1">AI Engineer Intern</p>
                  <p className="text-slate-500 text-sm">3 months</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-900 border-slate-700">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-cyan-400 mb-2">IDM Tech Park</h3>
                  <p className="text-slate-400 text-sm mb-1">Data Analytics Intern</p>
                  <p className="text-slate-500 text-sm">1 month</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div className="space-y-6">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
              alt="Data analytics and AI visualization" 
              className="rounded-xl shadow-lg w-full h-auto"
            />
            
            {/* Soft Skills */}
            <Card className="bg-slate-900 border-slate-700">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-slate-100 mb-4">Beyond Technical Skills</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-slate-300">AI Educator for non-tech students</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-slate-300">Community Builder & Project Presenter</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-emerald-400 rounded-full"></div>
                    <span className="text-slate-300">LinkedIn Content Creator</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
