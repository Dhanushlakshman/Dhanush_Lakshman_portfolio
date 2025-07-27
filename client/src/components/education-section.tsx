import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

export function EducationSection() {
  const certifications = [
    {
      title: "Generative AI",
      issuer: "LinkedIn Learning",
      color: "cyan"
    },
    {
      title: "Excel & Power BI Analytics",
      issuer: "Professional Certification",
      color: "emerald"
    },
    {
      title: "AI Toolkits for Medical and Business Use",
      issuer: "Industry Certification",
      color: "amber"
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Education */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-slate-100 mb-6">Education</h3>
            
            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="p-8">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <GraduationCap className="w-6 h-6 text-blue-400" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-slate-100 mb-2">Bachelor of Technology</h4>
                    <p className="text-blue-400 font-semibold mb-1">Artificial Intelligence and Data Science</p>
                    <p className="text-slate-300 mb-2">Sengunthar Engineering College</p>
                    <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 space-y-1 sm:space-y-0">
                      <span className="text-slate-400 text-sm">CGPA: 7.87</span>
                      <span className="text-slate-400 text-sm">Passed out: 2025</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Certifications */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold text-slate-100 mb-6">Certifications</h3>
            
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <Card key={index} className="bg-slate-800 border-slate-700">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 bg-${cert.color}-500/20 rounded-lg flex items-center justify-center`}>
                        <Award className={`w-4 h-4 text-${cert.color}-400`} />
                      </div>
                      <div>
                        <h4 className="text-lg font-semibold text-slate-100">{cert.title}</h4>
                        <p className="text-slate-400 text-sm">{cert.issuer}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
