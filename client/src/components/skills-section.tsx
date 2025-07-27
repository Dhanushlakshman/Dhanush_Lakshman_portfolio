import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Code, Brain, BarChart3, Settings, Wrench, Users } from "lucide-react";

export function SkillsSection() {
  const skillCategories = [
    {
      title: "Programming",
      icon: <Code className="w-8 h-8 text-blue-400" />,
      skills: ["Python", "JavaScript", "HTML", "CSS", "SQL"],
      frameworks: ["Flask", "Streamlit", "FastAPI", "Bootstrap"],
      color: "blue"
    },
    {
      title: "AI & Machine Learning",
      icon: <Brain className="w-8 h-8 text-cyan-400" />,
      skills: ["LLaMA 3.2 Vision", "Mistral 7B", "Phi-4-mini"],
      frameworks: ["LangChain", "Hugging Face", "ChromaDB", "Pinecone"],
      color: "cyan"
    },
    {
      title: "Data & Analytics",
      icon: <BarChart3 className="w-8 h-8 text-emerald-400" />,
      skills: ["Excel", "Power BI", "MySQL"],
      frameworks: ["Pandas", "NumPy", "Matplotlib"],
      color: "emerald"
    },
    {
      title: "Automation",
      icon: <Settings className="w-8 h-8 text-amber-400" />,
      skills: ["Google Sheets + Gmail API", "Email Bots with SMTP", "Resume Analysis & AI Suggestions", "Contact Forms with Validation"],
      frameworks: [],
      color: "amber"
    },
    {
      title: "DevOps & Tools",
      icon: <Wrench className="w-8 h-8 text-blue-400" />,
      skills: ["Git", "GitHub", "VS Code", "Docker"],
      frameworks: ["Replit", "WSL2", "Nginx"],
      color: "blue"
    },
    {
      title: "Workshop Leadership",
      icon: <Users className="w-8 h-8 text-emerald-400" />,
      skills: [],
      frameworks: [],
      workshops: [
        {
          title: "Excel & Power BI Workshop",
          description: "Led hands-on workshops covering advanced formulas like AVERAGEIFS, IFERROR, and dashboard creation for college departments and students."
        },
        {
          title: "Computer Networks Workshop",
          description: "Conducted comprehensive workshops covering all basic networking topics, including protocols, network architecture, and practical implementations."
        }
      ],
      color: "emerald"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">Technical Skills</h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card 
              key={index}
              className="bg-slate-800 border-slate-700 hover:border-blue-400/50 transition-all duration-300 group"
            >
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  {category.icon}
                  <h3 className="text-2xl font-semibold text-slate-100 ml-3">{category.title}</h3>
                </div>
                
                {category.skills.length > 0 && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {category.skills.map((skill, skillIndex) => (
                        <Badge 
                          key={skillIndex}
                          className={`bg-${category.color}-500/20 text-${category.color}-400 hover:bg-${category.color}-500/30`}
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    
                    {category.frameworks.length > 0 && (
                      <div className="mt-4">
                        <p className="text-slate-400 text-sm mb-2">Frameworks & Tools:</p>
                        <div className="flex flex-wrap gap-2">
                          {category.frameworks.map((framework, frameworkIndex) => (
                            <Badge 
                              key={frameworkIndex}
                              variant="outline"
                              className={`border-${category.color}-400 text-${category.color}-400 hover:bg-${category.color}-400 hover:text-slate-900`}
                            >
                              {framework}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                {category.workshops && (
                  <div className="space-y-3">
                    {category.workshops.map((workshop, workshopIndex) => (
                      <Card key={workshopIndex} className="bg-slate-900 border-slate-600">
                        <CardContent className="p-3">
                          <h4 className={`text-${category.color}-400 font-semibold mb-1`}>{workshop.title}</h4>
                          <p className="text-slate-400 text-sm">{workshop.description}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
