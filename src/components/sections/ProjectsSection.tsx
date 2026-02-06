
"use client";

import Image from "next/image";
import Link from "next/link";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "Disaster-Relief-Management-System",
    description: "A full-stack web application designed to efficiently manage disaster relief efforts, streamline coordination, and enhance real-time response capabilities.",
    image: {
      id: "project-1",
      imageUrl: null,
      description: "Screenshot disaster-relief-resource-management",
      imageHint: "disaster-relief-resource-management"
    },
    tags: ["React.js", "Node.js", "Axios", "Express.js", "MSSQL"],
    github: "https://github.com/Aareen098/Disaster-Relief-Management-System-main",
    live: "https://github.com/Aareen098/Disaster-Relief-Management-System-main",
  },
  {
    title: "PhishAware",
    description: "PhishAware is an interactive, web-based learning app that helps users recognize and defend against phishing, fake websites, and social engineering.",
    image: {
      id: "project-2",
      imageUrl: "/Screenshot (154).png",
      description: "Screenshot of PhishAware, a phishing awareness simulator.",
      imageHint: "web application security"
    },
    tags: ["Next.js", "TypeScript", "Firebase"],
    github: "https://github.com/Aareen098/Phishaware",
    live: "https://phishaware-hazel.vercel.app/",
  },
  
];

export function ProjectsSection() {
  const { ref, inView } = useInView({ threshold: 0.1 });

  return (
    <section id="projects" ref={ref} className={cn("py-16 sm:py-24 bg-card", inView ? "opacity-100 animate-fade-in-up" : "opacity-0")}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Selected Projects
          </h2>
          <p className="mt-4 text-lg text-primary">A glimpse into what I can do.</p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const imageUrl = project.image?.imageUrl ?? PlaceHolderImages.find(p => p.id === project.image?.id)?.imageUrl;

            return (
              <Card key={project.title} className="flex flex-col overflow-hidden group h-full">
                {project.image && imageUrl && (
                  <div className="overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={project.image.description}
                      data-ai-hint={project.image.imageHint}
                      width={600}
                      height={400}
                      className="object-cover w-full h-auto transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" asChild>
                    <Link href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" /> GitHub
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link href={project.live} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
