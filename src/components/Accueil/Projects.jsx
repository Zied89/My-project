import React from "react";
import { FaFolderOpen } from "react-icons/fa";

const Projects = () => {

  const projects = [
    {
      id: 1,
      name: "Steros - Application de Consultation Des médecins",
      description: "Application web ...",
      technologies: ["Visual Studio(C#)", "Flutter", "BD(Postgres)"],
      link: "www.steros.com",
    },
    {
        id: 2,
        name:"Spring Boot",
        description: "Application de gestion des produits",
        technologies: ["Intellij", "Spring Boot", "MySQL"],

    },
    {
        id: 3,
        name: "Game Development",
        description: "Jeu 2D développé en Unity",
        technologies: ["Unity", "C#"],
    }
  ];

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4">Mes Projets</h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div key={project.id} className="bg-white p-6 rounded-xl shadow">
              <FaFolderOpen className="text-blue-600 text-3xl mb-4" />
              <h3 className="text-2xl font-bold mb-2">{project.name}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>

              <h4 className="font-semibold">Technologies:</h4>
              <ul className="list-disc list-inside">
                {project.technologies.map((tech, i) => (
                  <li key={i}>{tech}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
