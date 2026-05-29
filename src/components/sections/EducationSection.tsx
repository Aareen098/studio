
'use client';

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { School, GraduationCap, Building, Award } from "lucide-react";

const educationData = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Lovely Professional University",
    period: "2025 - Present",
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    details: "Currently pursuing my post-graduation with a focus on advanced software development, data structures, and algorithms.",
    grade: "CGPA: 7.7",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Global Group of Institutes",
    period: "2022 - 2025",
    icon: <GraduationCap className="h-8 w-8 text-primary" />,
    details: "Graduated with a strong foundation in computer science, programming languages, and web development.",
    grade: "CGPA: 6.6",
  },
  {
    degree: "Senior Secondary (XII)",
    institution: "SSSS Khlasa Sr. Sec. School",
    period: "2021 - 2022",
    icon: <School className="h-8 w-8 text-primary" />,
    details: "Completed my higher secondary education in commerce, which gave me an early insight into business structures and sparked my interest in technology-driven solutions.",
    grade: "Percentage: 88%",
  },
];

export function EducationSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="education" ref={ref} className={cn("py-16 sm:py-24 overflow-hidden", inView ? "opacity-100 animate-fade-in-up" : "opacity-0")}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            My Education
          </h2>
          <p className="mt-4 text-lg text-primary">A timeline of my academic journey.</p>
        </div>
        
        <div className="relative">
          {/* Central Vertical Line */}
          <div className="absolute left-4 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" aria-hidden="true" />
          
          <div className="space-y-12">
            {educationData.map((item, index) => (
              <div
                key={item.degree}
                className={cn(
                  "relative flex flex-col md:flex-row items-center",
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                {/* Timeline Point */}
                <div className="absolute left-4 top-0 -translate-x-1/2 md:left-1/2 bg-background p-2 rounded-full border-2 border-primary z-10">
                  <div className="bg-primary/10 rounded-full p-1">
                    {item.icon}
                  </div>
                </div>

                {/* Content Container */}
                <div className="w-full pl-12 md:w-1/2 md:pl-0">
                  <div 
                    className={cn(
                      "transition-all duration-300",
                      index % 2 === 0 ? "md:pr-10" : "md:pl-10"
                    )}
                  >
                    <div className="p-6 bg-card rounded-xl border border-border/50 shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all">
                      <span className="text-xs font-bold text-primary tracking-widest uppercase">{item.period}</span>
                      <h3 className="text-xl font-bold text-foreground mt-2">{item.degree}</h3>
                      <div className="flex items-center gap-2 mt-2 text-muted-foreground">
                        <Building className="h-4 w-4 shrink-0" />
                        <span className="text-sm font-medium">{item.institution}</span>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{item.details}</p>
                      {item.grade && (
                        <div className="mt-4 pt-4 border-t border-border/50 flex items-center gap-2">
                          <Award className="h-4 w-4 text-primary" />
                          <span className="text-sm font-bold text-foreground">{item.grade}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Spacer for the other side on desktop */}
                <div className="hidden md:block md:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
