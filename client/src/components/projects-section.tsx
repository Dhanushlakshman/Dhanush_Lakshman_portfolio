import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Code, Briefcase, BarChart3, Terminal } from "lucide-react";

export function ProjectsSection() {
  const projects = [
    {
      title: "CareerMate AI Agent",
      icon: <Briefcase className="w-8 h-8 text-blue-400" />,
      description: "An AI-powered career guidance platform for students and alumni. Features include job matching, resume upload, group-based chats, and autonomous agent responses.",
      technologies: ["LangChain", "Streamlit", "MySQL", "AI Agents"],
      colors: ["blue", "cyan", "emerald", "amber"]
    },
    {
      title: "College Event Cost Analysis",
      icon: <BarChart3 className="w-8 h-8 text-cyan-400" />,
      description: "A Streamlit-based tool that analyzes and visualizes department-wise event costs using synthetic data. Includes budgeting insights, category-wise spending charts, and predictive cost estimation using machine learning.",
      technologies: ["Power BI", "MySQL", "Python", "Flask", "Machine Learning"],
      colors: ["cyan", "emerald", "blue", "amber", "cyan"]
    },
    {
      title: "Community Sentiment Analysis",
      icon: <BarChart3 className="w-8 h-8 text-emerald-400" />,
      description: "Power BI dashboard analyzing community sentiment using MySQL, Python, and Flask to predict and categorize the types of comments users post in online communities.",
      technologies: ["Power BI", "MySQL", "Python", "Flask", "Sentiment Analysis"],
      colors: ["emerald", "blue", "cyan", "amber"]
    },
    {
      title: "CodeX AI Dev Assistant",
      icon: <Terminal className="w-8 h-8 text-amber-400" />,
      description: "Flask-based app with code generation, debugging, and explanation for 5+ programming languages using phi-4-mini via Ollama API.",
      technologies: ["Flask", "Phi-4-mini", "Ollama API", "Code Generation"],
      colors: ["amber", "blue", "cyan", "emerald"]
    }
  ];

  return (
    <section id="projects" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">Featured Projects</h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card 
              key={index}
              className="bg-slate-900 border-slate-700 hover:border-blue-400/50 transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  {project.icon}
                  <h3 className="text-2xl font-semibold text-slate-100 ml-3">{project.title}</h3>
                </div>
                
                <p className="text-slate-300 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex}
                      className={`bg-${project.colors[techIndex % project.colors.length]}-500/20 text-${project.colors[techIndex % project.colors.length]}-400 hover:bg-${project.colors[techIndex % project.colors.length]}-500/30`}
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex space-x-4">
                  <Button 
                    variant="outline"
                    size="sm"
                    className="border-blue-400 text-blue-400 hover:bg-blue-400 hover:text-white transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                   <a href="https://github.com/Dhanushlakshman?tab=repositories" className="text-blue-400 hover:underline">Live Demo</a>
                  </Button>
                  {/* <Button 
                    variant="ghost"
                    size="sm"
                    className="text-slate-300 hover:text-slate-100 transition-colors"
                  >
                    <Code className="w-4 h-4 mr-2" />
                    View Code
                  </Button> */}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
