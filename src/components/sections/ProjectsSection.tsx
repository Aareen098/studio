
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
    title: "Pehchaan - Voter ID Verification System",
    description: "A MERN-based Voter Verification System, integrating a Machine Learning model for identity validation using attributes such as name, DOB, Aadhaar, and address.",
    image: {
      id: "project-1",
      imageUrl: "/Screenshot (229).png",
      description: "Smart VoterID Verification System",
      imageHint: "pehchaan"
    },
    tags: ["React.js", "Node.js", "Axios", "Express.js", "MongoDB", "Machine Learning"],
    github: "https://github.com/Aareen098/Pehchaan",
    live: "https://pehchaan-two.vercel.app/",
  },
  {
    title: "Vehicle Rental System",
    description: "The Vehicle Rental System is a web-based application developed using PHP, MySQL, React. It allows users to browse available vehicles and enables admins to manage vehicle listings through CRUD operations.",
    image: {
      id: "project-2",
      imageUrl: "/Screenshot (230).png",
      description: "vehicle rental system",
      imageHint: "vehicle rental"
    },
    tags: ["React", "PHP", "MySQL"],
    github: "https://github.com/Aareen098/vehicle-rental",
    live: "https://github.com/Aareen098/vehicle-rental",
  },
  {
    title: "Hospital Management System",
    description: "A desktop-based Hospital Management System built using Core Java, JavaFX, JDBC, and MySQL. This application helps manage patients, doctors, appointments, billing, and prescriptions with role-based access control.",
    image: {
      id: "project-3",
      imageUrl: "/Screenshot (237).png",
      description: "A desktop-based Hospital Management System built using Core Java, JavaFX, JDBC, and MySQL.",
      imageHint: "desktop application"
    },
    tags: ["Java", "JavaFX", "JDBC", "MySQL"],
    github: "https://github.com/Aareen098/Hospital-Management",
    live: "https://github.com/Aareen098/Hospital-Management",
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
            // Robust fallback logic: if imageUrl is missing, look for placeholder by ID, then a hard fallback.
            const imageUrl = project.image?.imageUrl || PlaceHolderImages.find(p => p.id === project.image?.id)?.imageUrl || "https://picsum.photos/seed/default/600/400";

            return (
              <Card key={project.title} className="flex flex-col overflow-hidden group h-full">
                <div className="overflow-hidden aspect-video relative">
                  <Image
                    src={imageUrl}
                    alt={project.image?.description || project.title}
                    data-ai-hint={project.image?.imageHint || "web project"}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="line-clamp-1">{project.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground line-clamp-3">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <Link href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="mr-2 h-4 w-4" /> GitHub
                    </Link>
                  </Button>
                  <Button size="sm" asChild>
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
