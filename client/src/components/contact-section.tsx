import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { Mail, Briefcase, Github, Phone, Download } from "lucide-react";
import type { InsertContact } from "@shared/schema";

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: (data: InsertContact) => apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      toast({
        title: "Message sent!",
        description: "Thank you for your message! I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast({
        title: "Error",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactInfo = [
    {
      icon: <Mail className="w-6 h-6 text-blue-400" />,
      title: "Email",
      value: <a href="mailto:aidev.iamdhanushlakshman@gmail.com">aidev.iamdhanushlakshman@gmail.com</a>,
      color: "blue"
    },
    {
      icon: <Briefcase className="w-6 h-6 text-cyan-400" />,
      title: "LinkedIn",
      value: <a href="https://www.linkedin.com/in/dhanush-lakshman-m-8b34ab250" target="_blank" rel="noopener noreferrer">linkedin.com/in/dhanush-lakshman-m-8b34ab250</a>,
      color: "cyan"
    },
    {
      icon: <Github className="w-6 h-6 text-emerald-400" />,
      title: "GitHub",
      value: <a href="https://github.com/Dhanushlakshman?tab=repositories" target="_blank" rel="noopener noreferrer">https://github.com/Dhanushlakshman?tab=repositories</a>,
      color: "emerald"
    },
    {
      icon: <Phone className="w-6 h-6 text-amber-400" />,
      title: "WhatsApp",
      value: "+91 9361503705",
      color: "amber"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-100 mb-4">Let's Connect</h2>
          <div className="w-24 h-1 bg-blue-400 mx-auto"></div>
          <p className="text-xl text-slate-300 mt-6">Ready to discuss your next AI project? Let's build something amazing together.</p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-semibold text-slate-100 mb-6">Get in Touch</h3>
              <p className="text-lg text-slate-300 leading-relaxed mb-8">
                Whether you're looking to automate processes, build AI solutions, or need help with data analytics, I'm here to help bring your vision to life.
              </p>
            </div>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-${info.color}-500/20 rounded-lg flex items-center justify-center`}>
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-slate-100 font-semibold">{info.title}</p>
                    <p className="text-slate-300">{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Resume Download */}
            <div className="mt-8">
              <Button 
                size="lg"
              >
                <a
                  href="/resume.pdf" // Change this to your resume path or URL
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  // className="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25 rounded text-lg"
                  // style={{ minWidth: "220px" }}
                 className="inline-flex items-center "
                >
                  <Download className="w-5 h-5 mr-3" />
                Download Resume
                </a>
              </Button>
            </div>
          </div>
          
          {/* Contact Form */}
          <Card className="bg-slate-900 border-slate-700">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold text-slate-100 mb-6">Send a Message</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-slate-300 mb-2">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your Name"
                    className="bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-400 focus:border-blue-400"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="email" className="text-slate-300 mb-2">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="your@email.com"
                    className="bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-400 focus:border-blue-400"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="subject" className="text-slate-300 mb-2">Subject</Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Project Discussion"
                    className="bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-400 focus:border-blue-400"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="message" className="text-slate-300 mb-2">Message</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={5}
                    placeholder="Tell me about your project..."
                    className="bg-slate-800 border-slate-600 text-slate-100 placeholder-slate-400 focus:border-blue-400 resize-none"
                    required
                  />
                </div>
                
                <Button 
                  type="submit"
                  disabled={contactMutation.isPending}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white py-4 font-semibold transition-all transform hover:scale-105 shadow-lg shadow-blue-500/25"
                >
                  {contactMutation.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
